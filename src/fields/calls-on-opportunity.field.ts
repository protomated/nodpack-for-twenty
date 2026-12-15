import {
  defineField,
  FieldType,
  RelationType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
} from 'twenty-sdk/define';

import { CALL_OBJECT_ID, CALL_OPPORTUNITY_FIELD_ID, OPPORTUNITY_CALLS_FIELD_ID } from 'src/constants/universal-identifiers';

export default defineField({
  universalIdentifier: OPPORTUNITY_CALLS_FIELD_ID,
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.opportunity.universalIdentifier,
  type: FieldType.RELATION,
  name: 'calls',
  label: 'Calls',
  icon: 'IconPhone',
  relationTargetObjectMetadataUniversalIdentifier: CALL_OBJECT_ID,
  relationTargetFieldMetadataUniversalIdentifier: CALL_OPPORTUNITY_FIELD_ID,
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
