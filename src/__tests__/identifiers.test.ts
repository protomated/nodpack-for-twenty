import * as ids from 'src/constants/universal-identifiers';
import {
  CALL_DIRECTION_OPTIONS,
  CALL_OUTCOME_OPTIONS,
  CALL_PROVIDER_OPTIONS,
  PERSON_DISPOSITION_OPTIONS,
  TEMPLATE_CHANNEL_OPTIONS,
} from 'src/constants/select-options';
import { describe, expect, it } from 'vitest';

const UUID_V4 = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;

const optionSets = [
  CALL_OUTCOME_OPTIONS,
  PERSON_DISPOSITION_OPTIONS,
  CALL_DIRECTION_OPTIONS,
  CALL_PROVIDER_OPTIONS,
  TEMPLATE_CHANNEL_OPTIONS,
];

describe('universal identifiers', () => {
  const all = [
    ...Object.entries(ids)
      .filter(([name]) => name.endsWith('_ID') || name.endsWith('_IDENTIFIER'))
      .map(([, value]) => value),
    ...optionSets.flat().map((o) => o.id),
  ];

  it('are all UUID v4', () => {
    for (const id of all) expect(id).toMatch(UUID_V4);
  });

  it('are all unique', () => {
    expect(new Set(all).size).toBe(all.length);
  });

  it('keep the application identifier published since 0.1.0', () => {
    expect(ids.APPLICATION_UNIVERSAL_IDENTIFIER).toBe('51583e7b-80b4-4df9-a166-7e1af5bcc70e');
  });
});

describe('select options', () => {
  it('use the same outcomes on Call and Person, in the same order', () => {
    expect(PERSON_DISPOSITION_OPTIONS.map((o) => o.value)).toEqual(CALL_OUTCOME_OPTIONS.map((o) => o.value));
    expect(CALL_OUTCOME_OPTIONS).toHaveLength(12);
  });

  it('number positions from zero', () => {
    for (const set of optionSets) expect(set.map((o) => o.position)).toEqual(set.map((_, i) => i));
  });
});
