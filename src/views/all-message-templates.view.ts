import { defineView, ViewType } from 'twenty-sdk/define';

import {
  ALL_TEMPLATES_VIEW_ID,
  TEMPLATE_CHANNEL_FIELD_ID,
  TEMPLATE_IS_SHARED_FIELD_ID,
  TEMPLATE_LAST_USED_AT_FIELD_ID,
  TEMPLATE_NAME_FIELD_ID,
  TEMPLATE_OBJECT_ID,
  TEMPLATE_OWNER_FIELD_ID,
  TEMPLATE_SUBJECT_FIELD_ID,
} from 'src/constants/universal-identifiers';

const column = (universalIdentifier: string, fieldMetadataUniversalIdentifier: string, position: number, size: number) => ({
  universalIdentifier,
  fieldMetadataUniversalIdentifier,
  position,
  isVisible: true,
  size,
});

export default defineView({
  universalIdentifier: ALL_TEMPLATES_VIEW_ID,
  name: 'All message templates',
  objectUniversalIdentifier: TEMPLATE_OBJECT_ID,
  type: ViewType.TABLE,
  icon: 'IconTemplate',
  position: 0,
  fields: [
    column('6ea56afd-ac16-4afc-945f-8565e828a880', TEMPLATE_NAME_FIELD_ID, 0, 220),
    column('049e3649-512a-440a-a6b0-0b9fc225a3b1', TEMPLATE_CHANNEL_FIELD_ID, 1, 110),
    column('fb2e1bcf-932c-46e5-a234-f978332b8edc', TEMPLATE_SUBJECT_FIELD_ID, 2, 260),
    column('9351c6c1-b4c4-4eed-ad86-c1c49a196d07', TEMPLATE_IS_SHARED_FIELD_ID, 3, 100),
    column('ff6bc0d0-6dcc-4be7-a9d9-d8554db8a561', TEMPLATE_OWNER_FIELD_ID, 4, 160),
    column('e503c3c6-d4df-4f82-8585-b28f23ebee1e', TEMPLATE_LAST_USED_AT_FIELD_ID, 5, 160),
  ],
});
