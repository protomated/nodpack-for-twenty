import { defineField, FieldType, STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS } from 'twenty-sdk/define';

import { PERSON_CALLBACK_DUE_AT_FIELD_ID } from 'src/constants/universal-identifiers';

// The latest-call rollup on Person: the phone app updates it after each logged call.
export default defineField({
  universalIdentifier: PERSON_CALLBACK_DUE_AT_FIELD_ID,
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  type: FieldType.DATE_TIME,
  name: 'callbackDueAt',
  label: 'Callback due at',
  icon: 'IconCalendarDue',
  isNullable: true,
});
