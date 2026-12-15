import { defineObject, FieldType } from 'twenty-sdk/define';

import { TEMPLATE_CHANNEL_OPTIONS } from 'src/constants/select-options';
import {
  TEMPLATE_BODY_FIELD_ID,
  TEMPLATE_CHANNEL_FIELD_ID,
  TEMPLATE_IS_SHARED_FIELD_ID,
  TEMPLATE_LAST_USED_AT_FIELD_ID,
  TEMPLATE_NAME_FIELD_ID,
  TEMPLATE_OBJECT_ID,
  TEMPLATE_SUBJECT_FIELD_ID,
} from 'src/constants/universal-identifiers';

// Email and text templates the phone app offers when composing. The body holds placeholders such as
// `{{person.firstName}}` and `[[blank]]`; the phone fills them in. API names match what the phone reads.
export default defineObject({
  universalIdentifier: TEMPLATE_OBJECT_ID,
  nameSingular: 'messageTemplate',
  namePlural: 'messageTemplates',
  labelSingular: 'Message template',
  labelPlural: 'Message templates',
  description: 'An email or text template used by the Nodpack mobile app.',
  icon: 'IconTemplate',
  labelIdentifierFieldMetadataUniversalIdentifier: TEMPLATE_NAME_FIELD_ID,
  fields: [
    {
      universalIdentifier: TEMPLATE_NAME_FIELD_ID,
      type: FieldType.TEXT,
      name: 'name',
      label: 'Name',
      icon: 'IconAbc',
    },
    {
      universalIdentifier: TEMPLATE_CHANNEL_FIELD_ID,
      type: FieldType.SELECT,
      name: 'channel',
      label: 'Channel',
      icon: 'IconMessages',
      defaultValue: "'EMAIL'",
      options: TEMPLATE_CHANNEL_OPTIONS,
    },
    {
      universalIdentifier: TEMPLATE_SUBJECT_FIELD_ID,
      type: FieldType.TEXT,
      name: 'subject',
      label: 'Subject',
      description: 'Email only; empty for texts.',
      icon: 'IconLetterCase',
    },
    {
      universalIdentifier: TEMPLATE_BODY_FIELD_ID,
      type: FieldType.TEXT,
      name: 'body',
      label: 'Body',
      description: 'Placeholders: {{person.firstName}} and the like, and [[blank]] for text to fill in.',
      icon: 'IconAlignLeft',
    },
    {
      universalIdentifier: TEMPLATE_IS_SHARED_FIELD_ID,
      type: FieldType.BOOLEAN,
      name: 'isShared',
      label: 'Shared',
      description: 'Shown to everyone in the workspace, not only its owner.',
      icon: 'IconUsers',
      defaultValue: true,
    },
    {
      universalIdentifier: TEMPLATE_LAST_USED_AT_FIELD_ID,
      type: FieldType.DATE_TIME,
      name: 'lastUsedAt',
      label: 'Last used at',
      icon: 'IconHistory',
      isNullable: true,
    },
  ],
});
