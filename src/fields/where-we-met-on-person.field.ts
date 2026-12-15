import { defineField, FieldType, STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS } from 'twenty-sdk/define';

import { PERSON_WHERE_WE_MET_FIELD_ID } from 'src/constants/universal-identifiers';

// Where the rep met the person (an event, an intro). The phone app fills it when it captures or scans a contact,
// uses it in templates as {{person.whereWeMet}}, and suggests a template when it is set.
export default defineField({
  universalIdentifier: PERSON_WHERE_WE_MET_FIELD_ID,
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  type: FieldType.TEXT,
  name: 'whereWeMet',
  label: 'Where we met',
  icon: 'IconMapPin',
});
