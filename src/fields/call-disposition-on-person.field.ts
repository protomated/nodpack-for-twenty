import { defineField, FieldType, STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS } from 'twenty-sdk/define';

import { PERSON_DISPOSITION_OPTIONS } from 'src/constants/select-options';
import { PERSON_CALL_DISPOSITION_FIELD_ID } from 'src/constants/universal-identifiers';

// The latest-call rollup on Person: the phone app updates it after each logged call.
export default defineField({
  universalIdentifier: PERSON_CALL_DISPOSITION_FIELD_ID,
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  type: FieldType.SELECT,
  name: 'callDisposition',
  label: 'Call disposition',
  description: 'The outcome of the latest call.',
  icon: 'IconFlag',
  isNullable: true,
  options: PERSON_DISPOSITION_OPTIONS,
});
