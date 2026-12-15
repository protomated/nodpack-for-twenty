import {
  defineField,
  FieldType,
  RelationType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
} from 'twenty-sdk/define';

import { CALL_OBJECT_ID, CALL_REP_FIELD_ID, MEMBER_CALLS_MADE_FIELD_ID } from 'src/constants/universal-identifiers';

export default defineField({
  universalIdentifier: MEMBER_CALLS_MADE_FIELD_ID,
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.workspaceMember.universalIdentifier,
  type: FieldType.RELATION,
  name: 'callsMade',
  label: 'Calls made',
  icon: 'IconPhoneOutgoing',
  relationTargetObjectMetadataUniversalIdentifier: CALL_OBJECT_ID,
  relationTargetFieldMetadataUniversalIdentifier: CALL_REP_FIELD_ID,
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
