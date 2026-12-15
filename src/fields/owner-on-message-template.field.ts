import {
  defineField,
  FieldType,
  OnDeleteAction,
  RelationType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
} from 'twenty-sdk/define';

import { MEMBER_TEMPLATES_FIELD_ID, TEMPLATE_OBJECT_ID, TEMPLATE_OWNER_FIELD_ID } from 'src/constants/universal-identifiers';

export default defineField({
  universalIdentifier: TEMPLATE_OWNER_FIELD_ID,
  objectUniversalIdentifier: TEMPLATE_OBJECT_ID,
  type: FieldType.RELATION,
  name: 'owner',
  label: 'Owner',
  icon: 'IconUserCircle',
  relationTargetObjectMetadataUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.workspaceMember.universalIdentifier,
  relationTargetFieldMetadataUniversalIdentifier: MEMBER_TEMPLATES_FIELD_ID,
  universalSettings: {
    relationType: RelationType.MANY_TO_ONE,
    onDelete: OnDeleteAction.SET_NULL,
    joinColumnName: 'ownerId',
  },
});
