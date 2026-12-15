// Select options shared by the Call object and the Person fields. Values, labels and colours match what the Nodpack
// phone app creates (app-nodpack `call_object_setup.dart`), so a workspace set up either way reads the same.
// Option IDs are stable: never change one.

const COLORS = ['blue', 'green', 'orange', 'purple', 'red', 'sky'] as const;

type Option = { id: string; value: string; label: string; position: number; color: (typeof COLORS)[number] };

const options = (rows: [string, string, string][]): Option[] =>
  rows.map(([id, label, value], position) => ({
    id,
    value,
    label,
    position,
    color: COLORS[position % COLORS.length],
  }));

const OUTCOMES: [string, string][] = [
  ['Connected', 'CONNECTED'],
  ['Reached gatekeeper', 'REACHED_GATEKEEPER'],
  ['Left voicemail', 'LEFT_VOICEMAIL'],
  ['No answer', 'NO_ANSWER'],
  ['Did not connect', 'DID_NOT_CONNECT'],
  ['Forwarded', 'FORWARDED'],
  ['Unknown', 'UNKNOWN'],
  ['Callback requested', 'CALLBACK_REQUESTED'],
  ['Booked', 'BOOKED'],
  ['Not interested', 'NOT_INTERESTED'],
  ['Wrong number', 'WRONG_NUMBER'],
  ['Do not call', 'DO_NOT_CALL'],
];

const CALL_OUTCOME_OPTION_IDS = [
  '784c33c7-f868-4acd-afe4-de940ce54fba', '2a2806ad-c9fa-49e7-93a0-ea9ecac65102', '48f87d1f-d13e-4e39-86c7-6b4117de6b35', '935e8e20-726b-4eff-815a-1639f0738a1e', '90d46f78-04c5-4956-8723-9273863fa98c', '87d19b6b-139e-4193-ba2f-6d34448df8b3', '540b9e2c-4f04-4d22-ac71-2c1d6a62a8bd', '2a1639f5-2dcf-47c3-afed-a80ac67bbd81', 'b8b883b8-7b15-4952-b9df-f5f97d3d8ab1', '5a9d04d7-5d34-4277-a6bd-786aeff5c2f4', '4b62f95e-74e9-4ada-9e0e-feee22f839af', '01083c99-2b33-41c4-bd5d-e0c93f8ac585',
];
const PERSON_DISPOSITION_OPTION_IDS = [
  '14538319-6dfd-434c-b7df-94e91791dfc6', '7ba6e673-30bc-4168-8f8d-3d98b483e451', 'e355ea50-a885-4794-b4b3-0a9a611625b2', '798d7c9b-0f57-4be0-bc4f-7eadc594246b', '6a469edd-4680-448c-a6b6-f79be8eca4bc', 'ebd5a81d-c86a-4d9a-9758-054a48d77762', '981c6ad2-b341-40e7-b1a2-64824ea9200b', '6e758cb6-da26-43bd-824b-b954d0a5c28a', 'bdbef48f-25ef-4bf6-a491-5a5972fcf2fb', 'c43f183e-bcac-480d-9c35-bf3100b45674', 'ed4184a0-b067-42ca-b23d-6b02312d3adf', 'c683ed19-2fde-4a61-a9c2-68d1520c7325',
];

export const CALL_OUTCOME_OPTIONS = options(
  OUTCOMES.map(([label, value], i) => [CALL_OUTCOME_OPTION_IDS[i], label, value]),
);

export const PERSON_DISPOSITION_OPTIONS = options(
  OUTCOMES.map(([label, value], i) => [PERSON_DISPOSITION_OPTION_IDS[i], label, value]),
);

export const CALL_DIRECTION_OPTIONS = options([
  ['3008a4dc-6f21-4226-9354-a302d8a549c7', 'Outgoing', 'OUTGOING'],
  ['6ac84b30-de67-483c-90bf-c558d64b3c85', 'Incoming', 'INCOMING'],
]);

export const CALL_PROVIDER_OPTIONS = options([
  ['ed47025b-4276-40d4-8c3d-5f34cc0ccab9', 'Telnyx', 'TELNYX'],
  ['3e308ef2-d96e-4bf5-8353-6dfe61bfb082', 'Quo', 'QUO'],
  ['245d21a7-a1e1-46cc-99ec-a0eae47a25e4', 'Phone dialer', 'PHONE_DIALER'],
  ['f7fabae4-607d-4003-917c-eb8db6c81e75', "Africa's Talking", 'AFRICAS_TALKING'],
]);

export const TEMPLATE_CHANNEL_OPTIONS = options([
  ['e79f5fc2-06b1-47b5-bb2a-3beffb34a04d', 'Email', 'EMAIL'],
  ['79a38f32-891b-4dd6-9352-5d0d220f9539', 'Text', 'TEXT'],
]);
