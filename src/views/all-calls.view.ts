import { defineView, ViewType } from 'twenty-sdk/define';

import {
  ALL_CALLS_VIEW_ID,
  CALL_DURATION_FIELD_ID,
  CALL_DIRECTION_FIELD_ID,
  CALL_NAME_FIELD_ID,
  CALL_OBJECT_ID,
  CALL_OUTCOME_FIELD_ID,
  CALL_PERSON_FIELD_ID,
  CALL_REP_FIELD_ID,
  CALL_STARTED_AT_FIELD_ID,
} from 'src/constants/universal-identifiers';

const column = (universalIdentifier: string, fieldMetadataUniversalIdentifier: string, position: number, size: number) => ({
  universalIdentifier,
  fieldMetadataUniversalIdentifier,
  position,
  isVisible: true,
  size,
});

export default defineView({
  universalIdentifier: ALL_CALLS_VIEW_ID,
  name: 'All calls',
  objectUniversalIdentifier: CALL_OBJECT_ID,
  type: ViewType.TABLE,
  icon: 'IconPhone',
  position: 0,
  fields: [
    column('98f2bd68-65a3-4545-afe8-7ffa397ac378', CALL_NAME_FIELD_ID, 0, 220),
    column('ed29accf-368f-42d3-8481-c1170b16cf7d', CALL_PERSON_FIELD_ID, 1, 180),
    column('70d4fb28-45f7-42f1-860e-cb058af06d7f', CALL_OUTCOME_FIELD_ID, 2, 160),
    column('54f34299-e061-4be1-8190-6955f88a1fce', CALL_STARTED_AT_FIELD_ID, 3, 170),
    column('c64180bd-e173-4c7e-a54d-8610d3083233', CALL_DURATION_FIELD_ID, 4, 140),
    column('25d0ce0e-bbfe-4817-a55b-22a488f1d6de', CALL_DIRECTION_FIELD_ID, 5, 120),
    column('a0f78a30-ead1-46e2-a670-0dc8530971a4', CALL_REP_FIELD_ID, 6, 160),
  ],
});
