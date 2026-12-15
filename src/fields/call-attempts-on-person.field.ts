import { defineField, FieldType, STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS } from 'twenty-sdk/define';

import { PERSON_CALL_ATTEMPTS_FIELD_ID } from 'src/constants/universal-identifiers';

// The latest-call rollup on Person: the phone app updates it after each logged call.
export default defineField({
  universalIdentifier: PERSON_CALL_ATTEMPTS_FIELD_ID,
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  type: FieldType.NUMBER,
  name: 'callAttempts',
  label: 'Call attempts',
  icon: 'IconRepeat',
  isNullable: true,
});
