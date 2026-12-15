import { defineField, FieldType, STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS } from 'twenty-sdk/define';

import { PERSON_DO_NOT_CALL_FIELD_ID } from 'src/constants/universal-identifiers';

// The latest-call rollup on Person: the phone app updates it after each logged call.
export default defineField({
  universalIdentifier: PERSON_DO_NOT_CALL_FIELD_ID,
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  type: FieldType.BOOLEAN,
  name: 'doNotCall',
  label: 'Do not call',
  description: 'The phone app never dials this person.',
  icon: 'IconPhoneOff',
  defaultValue: false,
});
