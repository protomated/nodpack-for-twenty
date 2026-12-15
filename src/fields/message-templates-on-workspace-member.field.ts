import {
  defineField,
  FieldType,
  RelationType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
} from 'twenty-sdk/define';

import { MEMBER_TEMPLATES_FIELD_ID, TEMPLATE_OBJECT_ID, TEMPLATE_OWNER_FIELD_ID } from 'src/constants/universal-identifiers';

export default defineField({
  universalIdentifier: MEMBER_TEMPLATES_FIELD_ID,
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.workspaceMember.universalIdentifier,
  type: FieldType.RELATION,
  name: 'messageTemplates',
  label: 'Message templates',
  icon: 'IconTemplate',
  relationTargetObjectMetadataUniversalIdentifier: TEMPLATE_OBJECT_ID,
  relationTargetFieldMetadataUniversalIdentifier: TEMPLATE_OWNER_FIELD_ID,
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
