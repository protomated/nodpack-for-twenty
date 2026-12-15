// Every universal identifier the app declares. Never change or reuse one: Twenty matches entities across versions by
// these IDs, so a changed ID is a delete plus a create, and the delete drops the entity's data.

export const APP_DISPLAY_NAME = 'Nodpack for Twenty';
export const APP_DESCRIPTION =
  'Adds the Call and Message template objects, call fields on People, and views that the Nodpack mobile app uses in your Twenty workspace.';
export const APPLICATION_UNIVERSAL_IDENTIFIER = '51583e7b-80b4-4df9-a166-7e1af5bcc70e';
export const DEFAULT_ROLE_UNIVERSAL_IDENTIFIER = '17f69cc0-8816-4916-a9c1-100cd7e5a67a';

// Removed in 0.2.0 (scaffold leftovers). Listed so the IDs are never reused:
// health check 729c8970-309d-4694-bc20-81154a8c5329, front component e9178c9b-b6ea-4cf9-a1df-5411e3717983,
// page layout 984c2456-1b2f-4f2b-9870-da5ce117cb07, layout tab c0aa2106-9b53-437f-b6d9-157cb6e5830d,
// widget d292db24-3977-43d5-86f6-9486c2326c24, navigation item 4adaf178-f587-4d9f-aec0-d1b881e71fdd.

// Call object
export const CALL_OBJECT_ID = 'e1a3cfb7-c582-4016-bb42-b02e2200eff7';
export const CALL_NAME_FIELD_ID = '6541167c-f8f0-4fe4-85f3-a30b8eacd51b';
export const CALL_OUTCOME_FIELD_ID = '0660e3ec-960b-477b-b33e-76e88213820c';
export const CALL_DIRECTION_FIELD_ID = 'f505ebb5-0271-4f38-bd14-224fe27c5ad6';
export const CALL_PROVIDER_FIELD_ID = 'baa19014-aab7-41db-a01f-318643e4e883';
export const CALL_STARTED_AT_FIELD_ID = '282fdb6a-f469-4ba2-94a6-423aba8a05c3';
export const CALL_DURATION_FIELD_ID = '492951b0-c933-4eb4-b5ea-54b2a75fe71f';
export const CALL_FROM_NUMBER_FIELD_ID = '66972b98-c5e6-4dda-8a35-d26914658ab7';
export const CALL_TO_NUMBER_FIELD_ID = 'a08b9578-3d5e-4496-9535-c35d88e90ace';
export const CALL_NOTES_FIELD_ID = 'c1c3f04d-a07a-42fa-a75c-b160610edf97';
export const CALL_RECORDING_FIELD_ID = '3a4d535a-ee9d-4deb-8e5b-1c46243f191f';
export const CALL_PROVIDER_CALL_ID_FIELD_ID = '7169b248-3e7b-40a0-a3f0-85b54e4d0033';
export const CALL_CALLBACK_DUE_AT_FIELD_ID = 'd5f26dc8-971d-4c91-8bae-76ef916fcaa8';
export const CALL_PERSON_FIELD_ID = '5c1f2d13-9369-4e29-b35e-11ea8f63315f';
export const PERSON_CALLS_FIELD_ID = '675f5cd0-898a-41db-9a2c-fe79745a33ec';
export const CALL_OPPORTUNITY_FIELD_ID = '219b8e36-4912-448a-b3cf-ca6e14853ac0';
export const OPPORTUNITY_CALLS_FIELD_ID = 'e027ac7b-87b3-4e58-a435-12ea5c4d7532';
export const CALL_REP_FIELD_ID = '2525c6e2-9cdd-423b-8392-0a483cad26d3';
export const MEMBER_CALLS_MADE_FIELD_ID = '2933c4f3-34a5-4107-83be-385a642628dd';

// Fields on Person
export const PERSON_CALL_DISPOSITION_FIELD_ID = '2e976db6-01c9-43bd-bb41-76e6753af8b3';
export const PERSON_CALL_ATTEMPTS_FIELD_ID = 'ef4c7af9-9dad-4453-bc8b-908d7b8bffbb';
export const PERSON_CALLBACK_DUE_AT_FIELD_ID = 'f694a6fe-27a1-433d-8e27-149ed6dde40e';
export const PERSON_DO_NOT_CALL_FIELD_ID = 'aa0af517-4ed8-4474-a5e8-2b71eab82ec6';
export const PERSON_WHERE_WE_MET_FIELD_ID = 'bf8f3a7d-4c0e-4eb8-b01a-63ae0989bf7c';

// Message template object
export const TEMPLATE_OBJECT_ID = '5249a006-cad9-4cc8-8e6a-894f315f7cdb';
export const TEMPLATE_NAME_FIELD_ID = '759e602e-8456-46a3-ac5d-d2098f560ce8';
export const TEMPLATE_CHANNEL_FIELD_ID = '4c6613f1-dfa6-4fa3-9175-03b40eb36744';
export const TEMPLATE_SUBJECT_FIELD_ID = '2004e0ba-ef5c-49a7-bcf1-b73f45e86d36';
export const TEMPLATE_BODY_FIELD_ID = 'd6a15c97-8fbb-4631-8522-59d32ad6074e';
export const TEMPLATE_IS_SHARED_FIELD_ID = '0b0a6268-90ea-4a3f-965b-9b210a444219';
export const TEMPLATE_LAST_USED_AT_FIELD_ID = '706e92f4-8f43-4ffa-a126-cc27df0ba4b5';
export const TEMPLATE_OWNER_FIELD_ID = '4bcbac7b-1e0d-4ae0-82c6-d40354a5ec03';
export const MEMBER_TEMPLATES_FIELD_ID = '604d3b95-4585-4945-ba3f-fedf0bda9583';

// Views and navigation
export const ALL_CALLS_VIEW_ID = '8cf5476a-9409-4e50-aa8b-cd0d20c5d40a';
export const ALL_TEMPLATES_VIEW_ID = 'e8390398-49ba-4dd1-869f-91d8e16be0e2';
export const CALLS_NAVIGATION_ITEM_ID = '3b83a958-41fc-4198-9d6f-6ab33391bd0b';
export const TEMPLATES_NAVIGATION_ITEM_ID = '04bdffaf-b495-4021-bb1c-f7b437aadda3';
