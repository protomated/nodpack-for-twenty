# 03 - The 0.2 schema: names shared with the phone app

Status: Dec 15, 2026. Built and tested on a local Twenty 2.58.0 (`twentycrm/twenty-app-dev:v2.58.0`). Not yet tested on Twenty Cloud or on a stock self-hosted image.

## Answer

Version 0.2.0 declares the objects and fields the Nodpack phone app already reads and writes, under the **same API names, select values and join columns**. It does not use the `nodpack` prefix that note [01](01-companion-app-scope.md) and AGENTS.md asked for. A prefixed pack would be invisible to the phone, which finds these objects by name.

## What it declares

| Entity | API name | Matches in the phone app |
|---|---|---|
| Object | `call` / `calls` | `call_object_setup.dart`; the relay's `callrecords.ts` |
| Call fields | `name`, `outcome`, `direction`, `provider`, `startedAt`, `durationSeconds`, `fromNumber`, `toNumber`, `notes` (rich text), `recording` (links), `providerCallId` (unique), `callbackDueAt` | Same names and types |
| Call relations | `person` → Person, `opportunity` → Opportunity, `rep` → workspace member; join columns `personId`, `opportunityId`, `repId` | Same |
| Inverse fields | `calls` on Person and Opportunity, `callsMade` and `messageTemplates` on workspace members | Phone does not read these by name |
| Person fields | `callDisposition`, `callAttempts`, `callbackDueAt`, `doNotCall` (default false) | `call_object_setup.dart`, `touch_log.dart` |
| Person field (0.2.1) | `whereWeMet` (text, "Where we met") | Capture and card scan fill it (`capture_service.dart`, `scan_saver.dart`); templates use it as `{{person.whereWeMet}}` and for the Suggested template |
| Object | `messageTemplate` / `messageTemplates` | `template_service.dart` |
| Template fields | `name`, `channel` (EMAIL default, TEXT), `subject`, `body`, `isShared` (default true), `lastUsedAt`, `owner` → workspace member (join column `ownerId`) | Same |
| Views | "All calls", "All message templates", one sidebar item each | — |
| Role | Default role with no record access | — |

Select values and labels (12 outcomes, 2 directions, 4 providers, 2 channels) are the phone's, in its order and colour cycle. The integration test checks them.

## Left out on purpose

| Item | Why |
|---|---|
| A logged-text object | Not used by the phone app or its server today. Added when texting needs it. |
| `sdrOwner` on Person and the "My call queue" view | Specific to one workspace (TWE-142). The phone reads the owner field from a per-workspace mapping. |
| Gallery images | Need real screenshots of the installed app. |
| Company fields | Nothing reads them yet. |

## Verified on Twenty 2.58.0 (local)

| Check | Result |
|---|---|
| Fresh install, then the 6 integration tests (schema, select values, a call linked to a person, the Person rollup, a template with defaults) | Pass |
| Upgrade from 0.1.2 | Pass: 214 entities added, the 6 scaffold entities removed |
| Uninstall | Pass |
| Install 0.2.1 on a workspace that already has a hand-made Person `whereWeMet` text field | **Fails** the same way: `duplicate key value violates unique constraint "IDX_FIELD_METADATA_NAME_OBJECT_METADATA_ID_WORKSPACE_ID_UNIQUE"`. Nothing created. An upgrade from 0.2.0 would stop on the same error. |
| Upgrade 0.2.0 → 0.2.1 | Pass: 4 entities added, nothing deleted |
| Install on a workspace that already has a custom `call` object (F6) | **Fails**, with a raw database error: `type "_call_createdBySource_enum" already exists`. Nothing of the app's schema is created and the existing object is untouched, but the app registration remains. |

## Consequence of F6

A workspace where the phone's "Create" button made `call` (including Protomated's own) cannot install 0.2.0 without first deleting that object and its records. Options for TWE-100 and TWE-102: the phone stops creating objects and points admins to the pack, or the pack is offered only to workspaces with no setup, or a migration path is documented (export, delete the object, install, re-import). Not decided here.
