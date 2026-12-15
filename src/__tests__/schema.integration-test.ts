import { MetadataApiClient } from 'twenty-client-sdk/metadata';
import { APPLICATION_UNIVERSAL_IDENTIFIER } from 'src/constants/universal-identifiers';
import { describe, expect, it } from 'vitest';

// The installed schema must match what the Nodpack phone app reads (app-nodpack `call_object_setup.dart` and
// `template_service.dart`): same object names, field names, select values and join columns.

type FieldNode = { name: string; type: string; options?: { value: string }[] | null };
type ObjectNode = { nameSingular: string; fields: { edges: { node: FieldNode }[] } };

const OUTCOMES = [
  'CONNECTED',
  'REACHED_GATEKEEPER',
  'LEFT_VOICEMAIL',
  'NO_ANSWER',
  'DID_NOT_CONNECT',
  'FORWARDED',
  'UNKNOWN',
  'CALLBACK_REQUESTED',
  'BOOKED',
  'NOT_INTERESTED',
  'WRONG_NUMBER',
  'DO_NOT_CALL',
];

const loadObjects = async (): Promise<ObjectNode[]> => {
  const client = new MetadataApiClient();
  const { objects } = await client.query({
    objects: {
      __args: { paging: { first: 200 }, filter: {} },
      edges: {
        node: {
          nameSingular: true,
          fields: {
            __args: { paging: { first: 500 }, filter: {} },
            edges: { node: { name: true, type: true, options: true } },
          },
        },
      },
    },
  });

  // `options` is typed as a loose record by the client; it is an array of options for SELECT fields.
  return objects.edges.map((e) => e.node as unknown as ObjectNode);
};

const fieldsOf = (objects: ObjectNode[], nameSingular: string) => {
  const object = objects.find((o) => o.nameSingular === nameSingular);

  expect(object, `object ${nameSingular}`).toBeDefined();

  return new Map(object!.fields.edges.map((e) => [e.node.name, e.node]));
};

const optionValues = (field: FieldNode | undefined) => (field?.options ?? []).map((o) => o.value);

const graphql = async (query: string, variables: Record<string, unknown>) => {
  const response = await fetch(`${process.env.TWENTY_API_URL}/graphql`, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      authorization: `Bearer ${process.env.TWENTY_API_KEY}`,
    },
    body: JSON.stringify({ query, variables }),
  });
  const body = await response.json();

  expect(body.errors, JSON.stringify(body.errors)).toBeUndefined();

  return body.data;
};

describe('App installation', () => {
  it('is in the applications list', async () => {
    const client = new MetadataApiClient();
    const result = await client.query({
      findManyApplications: { id: true, name: true, universalIdentifier: true },
    });

    expect(
      result.findManyApplications.find(
        (a: { universalIdentifier: string }) => a.universalIdentifier === APPLICATION_UNIVERSAL_IDENTIFIER,
      ),
    ).toBeDefined();
  });
});

describe('Schema', () => {
  it('has the call object with the fields the phone writes', async () => {
    const call = fieldsOf(await loadObjects(), 'call');

    for (const name of [
      'name',
      'outcome',
      'direction',
      'provider',
      'startedAt',
      'durationSeconds',
      'fromNumber',
      'toNumber',
      'notes',
      'recording',
      'providerCallId',
      'callbackDueAt',
      'person',
      'opportunity',
      'rep',
    ]) {
      expect(call.has(name), `call.${name}`).toBe(true);
    }
    expect(optionValues(call.get('outcome'))).toEqual(OUTCOMES);
    expect(optionValues(call.get('direction'))).toEqual(['OUTGOING', 'INCOMING']);
    expect(optionValues(call.get('provider'))).toEqual(['TELNYX', 'QUO', 'PHONE_DIALER', 'AFRICAS_TALKING']);
  });

  it('adds the call fields to Person, Opportunity and workspace members', async () => {
    const objects = await loadObjects();
    const person = fieldsOf(objects, 'person');

    for (const name of ['callDisposition', 'callAttempts', 'callbackDueAt', 'doNotCall', 'whereWeMet', 'calls']) {
      expect(person.has(name), `person.${name}`).toBe(true);
    }
    expect(optionValues(person.get('callDisposition'))).toEqual(OUTCOMES);
    expect(person.get('whereWeMet')?.type).toBe('TEXT');
    expect(fieldsOf(objects, 'opportunity').has('calls')).toBe(true);

    const member = fieldsOf(objects, 'workspaceMember');

    expect(member.has('callsMade')).toBe(true);
    expect(member.has('messageTemplates')).toBe(true);
  });

  it('has the messageTemplate object with the fields the phone reads', async () => {
    const template = fieldsOf(await loadObjects(), 'messageTemplate');

    for (const name of ['name', 'channel', 'subject', 'body', 'isShared', 'lastUsedAt', 'owner']) {
      expect(template.has(name), `messageTemplate.${name}`).toBe(true);
    }
    expect(optionValues(template.get('channel'))).toEqual(['EMAIL', 'TEXT']);
  });
});

describe('Records', () => {
  it('logs a call against a person and updates the Person rollup', async () => {
    const { createPerson } = await graphql(
      'mutation($data: PersonCreateInput!) { createPerson(data: $data) { id } }',
      { data: { name: { firstName: 'Sam', lastName: 'Sample' }, whereWeMet: 'Sample Expo 2026' } },
    );

    try {
      const { createCall } = await graphql(
        'mutation($data: CallCreateInput!) { createCall(data: $data) { id outcome person { id } } }',
        {
          data: {
            name: 'Call with Sam Sample',
            outcome: 'CALLBACK_REQUESTED',
            direction: 'OUTGOING',
            provider: 'PHONE_DIALER',
            durationSeconds: 42,
            providerCallId: `test:${Date.now()}`,
            personId: createPerson.id,
          },
        },
      );

      expect(createCall.outcome).toBe('CALLBACK_REQUESTED');
      expect(createCall.person.id).toBe(createPerson.id);

      const { updatePerson } = await graphql(
        'mutation($id: UUID!, $data: PersonUpdateInput!) { updatePerson(id: $id, data: $data) { callDisposition callAttempts doNotCall } }',
        { id: createPerson.id, data: { callDisposition: 'CALLBACK_REQUESTED', callAttempts: 1 } },
      );

      expect(updatePerson).toEqual({ callDisposition: 'CALLBACK_REQUESTED', callAttempts: 1, doNotCall: false });

      await graphql('mutation($id: UUID!) { destroyCall(id: $id) { id } }', { id: createCall.id });
    } finally {
      await graphql('mutation($id: UUID!) { destroyPerson(id: $id) { id } }', { id: createPerson.id });
    }
  });

  it('saves a template with the shared default and an owner join column', async () => {
    const { createMessageTemplate } = await graphql(
      'mutation($data: MessageTemplateCreateInput!) { createMessageTemplate(data: $data) { id channel isShared ownerId } }',
      { data: { name: 'Follow-up', body: 'Hi {{person.firstName}}, [[blank]]' } },
    );

    expect(createMessageTemplate).toMatchObject({ channel: 'EMAIL', isShared: true, ownerId: null });
    await graphql('mutation($id: UUID!) { destroyMessageTemplate(id: $id) { id } }', {
      id: createMessageTemplate.id,
    });
  });
});
