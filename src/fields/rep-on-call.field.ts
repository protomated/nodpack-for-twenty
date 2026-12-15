import {
  defineField,
  FieldType,
  OnDeleteAction,
  RelationType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
} from 'twenty-sdk/define';

import { CALL_OBJECT_ID, MEMBER_CALLS_MADE_FIELD_ID, CALL_REP_FIELD_ID } from 'src/constants/universal-identifiers';

export default defineField({
  universalIdentifier: CALL_REP_FIELD_ID,
  objectUniversalIdentifier: CALL_OBJECT_ID,
  type: FieldType.RELATION,
  name: 'rep',
  label: 'Rep',
  icon: 'IconUserCircle',
  relationTargetObjectMetadataUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.workspaceMember.universalIdentifier,
  relationTargetFieldMetadataUniversalIdentifier: MEMBER_CALLS_MADE_FIELD_ID,
  universalSettings: {
    relationType: RelationType.MANY_TO_ONE,
    onDelete: OnDeleteAction.SET_NULL,
    joinColumnName: 'repId',
  },
});
