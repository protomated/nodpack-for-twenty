# Development

The README is the marketplace's About tab (the build copies it into `aboutDescription`), so it is written for workspace admins. Developer material lives here.

## What is here

| Path | What |
|---|---|
| `src/application-config.ts`, `src/default-role.ts` | The application, its marketplace details, and a default role that grants nothing. |
| `src/constants/` | Every universal identifier (`universal-identifiers.ts`) and the select options (`select-options.ts`). |
| `src/objects/`, `src/fields/` | The Call and Message template objects; relations and the fields added to Person, Opportunity and workspace members. |
| `src/views/`, `src/navigation-menu-items/` | One table view and one sidebar item per object. |
| `src/__tests__/` | Unit tests and integration tests (the latter install the app on a disposable Twenty). |
| `public/`, `locales/` | App logo (`logo.png`, Protomated's mark) and translations. |
| `docs/design/research/` | Numbered notes: scope, spike checks, the 0.2 schema. |
| `docs/dev/publishing.md` | Publishing to npm with provenance, claiming, marketplace tiers. |
| `docs/gtm/` | [Naming rules](../gtm/01-naming-rules.md) for the app's public name. |
| `.github/workflows/` | `ci.yml` (lint, typecheck, unit and integration tests against Twenty 2.58.0) and `publish.yml` (npm with provenance on a `v*` tag). |

Setup and commands: [SETUP.md](../../SETUP.md). Rules for coding agents: [AGENTS.md](../../AGENTS.md).

## Working on it

- Branches: `twe-<n>/<short-name>` for the Nifty task, merged into `main` with a merge commit.
- Commit messages: `TWE-<n>: <what changed, in plain words>`, with a body that says why and what was verified.
- This repo is public. Do not commit secrets, real customer data or internal planning material.
- Never change a universal identifier or an option ID: Twenty matches entities across versions by them, and a changed one deletes the old entity and its data.
