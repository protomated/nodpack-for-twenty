# AGENTS.md

Instructions for coding agents (and a quick orientation for developers) working in this repo. Read `README.md` first for what this app is and where things live.

## Commands

```sh
npm install -g twenty@2.58.0 # the standalone Twenty CLI (twenty-sdk no longer ships it)
yarn install                 # the committed yarn.lock pins exact versions
twenty local start 2.58.0    # local Twenty on http://localhost:2020 (login tim@apple.dev / tim@apple.dev)
twenty app apply --create    # build, install and sync the app (after `twenty auth login`)
twenty app dev               # sync the app and watch for changes
twenty app plan              # show what a sync would create, change or delete
yarn lint                    # oxlint
yarn typecheck               # tsgo --noEmit -p tsconfig.spec.json
yarn test:unit               # unit tests (no server needed)
yarn test                    # integration tests: uninstall and reinstall the app (use `twenty local start 2.58.0 --test`; see SETUP.md)
```

Run `yarn lint`, `yarn typecheck` and `yarn test:unit` before saying a change is done. Run `yarn test` too when the schema changed, and say so if the server was not available.

Node and Yarn versions: `.nvmrc` and `package.json` (`engines`, `packageManager`). `npm` is blocked on purpose; use Yarn.

## What this repo is

"Nodpack for Twenty" is a companion Twenty app built as a **schema-only pack**: since 0.2.0 it declares the Call and Message template objects, call fields on Person, views and a role that the Nodpack mobile app uses (note 03), and ships no logic functions, so it can install on a stock self-hosted server where logic functions are disabled by default. That is a working assumption, not a decision: whether the pack is the setup path at all is decided in TWE-100, after the TWE-99 spike. Until then, treat "schema-only" as the default to keep, not a rule to defend. It is also unsettled whether this repo is the TWE-99 throwaway spike app or the real app that follows; TWE-99 calls its app "throwaway", TWE-122 creates this repo as the app's home. Background: [docs/design/research/01-companion-app-scope.md](docs/design/research/01-companion-app-scope.md).

This repo is **public**, because Twenty only lets a workspace claim an app that was published from a public GitHub repo with npm trusted publishing and provenance. The licence is Apache-2.0 (`LICENSE`). The Nodpack mobile app lives in a separate private repo, protomated/app-nodpack.

## Layout and boundaries

- `src/application-config.ts`, `src/default-role.ts`: the application (with its marketplace details) and its default role. `src/constants/universal-identifiers.ts` holds every universal identifier and `src/constants/select-options.ts` every select option ID; add new IDs there, as fresh UUID v4s, and never change one.
- `src/objects/`, `src/fields/`, `src/views/`, `src/navigation-menu-items/`: the schema pack. `twenty app add <entity>` scaffolds objects and fields; views and navigation items follow the existing files.
- `src/__tests__/`: unit tests (`*.test.ts`) and integration tests (`*.integration-test.ts`).
- `public/`: public assets; `logo.png` is Protomated's mark, referenced from `src/application-config.ts`.
- `locales/`: translations.
- `docs/design/research/NN-*.md`: numbered notes. Add a new number rather than rewriting an old note; update an old note only to correct it, and say so.
- `docs/dev/`: developer guides (publishing). `docs/gtm/`: naming rules for the app's public name.
- `README.md` is the marketplace About tab (copied into `aboutDescription` at build): markdown only, written for admins. Developer material goes in `docs/dev/development.md`.
- `.github/workflows/`: `ci.yml` (spawns an ephemeral Twenty 2.58.0 and runs the tests on every push and PR; the action is pinned to a commit because Twenty's repo has no 2.58 tag), `publish.yml` (npm with provenance, on a `v*` tag or a manual run). The scaffold's `cd.yml` was removed in 0.2.0: it deployed to localhost and always failed.
- Never hand-edit `generated/` or `*.d.ts` files; they are git-ignored.

The scaffold's health-check function, front component, page layout and its navigation item were removed in 0.2.0; their IDs are listed in `universal-identifiers.ts` so they are never reused.

## Twenty app rules

- Names: the objects and fields the phone app already reads keep the phone's names (`call`, `messageTemplate`, `callDisposition`, ...), or the phone cannot find them (note 03). Prefix anything new that the phone does not look up by name with `nodpack`. Do not name an object `callRecording`; Twenty has a standard object by that name. Installing fails on a workspace that already has an object with one of these names (check F6).
- Uninstalling an app **deletes its data** (destroyed objects drop their rows and the values of app-owned fields). Anything user-facing must say so; do not add a feature that stores irreplaceable data here without an export path.
- `package.json` `version` must strictly increase per release. A sync deletes every entity the app owns that the new manifest no longer declares, so removing an entity is a data-loss change: call it out in the changelog.
- Set `engines.twenty` to the oldest server version that has been tested, not the newest.
- Avoid adding logic functions, front components or install hooks until TWE-100 has decided the setup path; they would break the "installs on stock self-hosted with functions disabled" property that check F2 is testing. If you add one, record why in `docs/design/research/`.
- Never claim the app is "Vetted" or "official". Use our own logo, never Twenty's. See [docs/gtm/01-naming-rules.md](docs/gtm/01-naming-rules.md).
- All generated UUIDs must be valid UUID v4.

### Common pitfalls

- Creating a view without a navigation menu item for it, so it never shows in the left sidebar.
- Building a front component that scrolls instead of fitting its widget's fixed width and height (unless it is meant for a canvas tab).

### Creating entities

In Twenty 2.58 the scaffolder is `twenty app add <entity>` (objects, fields, logic functions, front components, validation rules).

For a schema-only pack, only objects, fields, roles, views and navigation menu items apply.

## Twenty documentation

- Getting started: [quick start](https://docs.twenty.com/developers/extend/apps/getting-started/quick-start.md), [concepts](https://docs.twenty.com/developers/extend/apps/getting-started/concepts.md), [project structure](https://docs.twenty.com/developers/extend/apps/getting-started/project-structure.md), [local server](https://docs.twenty.com/developers/extend/apps/getting-started/local-server.md), [scaffolding](https://docs.twenty.com/developers/extend/apps/getting-started/scaffolding.md), [troubleshooting](https://docs.twenty.com/developers/extend/apps/getting-started/troubleshooting.md)
- Config: [overview](https://docs.twenty.com/developers/extend/apps/config/overview.md), [application](https://docs.twenty.com/developers/extend/apps/config/application.md), [roles](https://docs.twenty.com/developers/extend/apps/config/roles.md), [install hooks](https://docs.twenty.com/developers/extend/apps/config/install-hooks.md), [public assets](https://docs.twenty.com/developers/extend/apps/config/public-assets.md)
- Data: [overview](https://docs.twenty.com/developers/extend/apps/data/overview.md), [objects](https://docs.twenty.com/developers/extend/apps/data/objects.md), [extending objects](https://docs.twenty.com/developers/extend/apps/data/extending-objects.md), [relations](https://docs.twenty.com/developers/extend/apps/data/relations.md)
- Logic: [overview](https://docs.twenty.com/developers/extend/apps/logic/overview.md), [logic functions](https://docs.twenty.com/developers/extend/apps/logic/logic-functions.md), [skills and agents](https://docs.twenty.com/developers/extend/apps/logic/skills-and-agents.md), [connections](https://docs.twenty.com/developers/extend/apps/logic/connections.md)
- Layout: [overview](https://docs.twenty.com/developers/extend/apps/layout/overview.md), [views](https://docs.twenty.com/developers/extend/apps/layout/views.md), [navigation menu items](https://docs.twenty.com/developers/extend/apps/layout/navigation-menu-items.md), [page layouts](https://docs.twenty.com/developers/extend/apps/layout/page-layouts.md), [front components](https://docs.twenty.com/developers/extend/apps/layout/front-components.md), [command menu items](https://docs.twenty.com/developers/extend/apps/layout/command-menu-items.md)
- Operations: [overview](https://docs.twenty.com/developers/extend/apps/operations/overview.md), [CLI](https://docs.twenty.com/developers/extend/apps/operations/cli.md), [testing](https://docs.twenty.com/developers/extend/apps/operations/testing.md), [publishing](https://docs.twenty.com/developers/extend/apps/operations/publishing.md)
- Rich example: [postcard](https://github.com/twentyhq/twenty/tree/main/packages/twenty-apps/examples/postcard)

## Public repo: secrets, privacy and evidence

Everything committed here is world-readable.

- Secrets live only in git-ignored files (`.env*`, `.mcp.json`). Read them by key name; never print, log, commit or paste their values anywhere, Nifty included.
- No real customer or prospect names, emails, phone numbers, message text or signed URLs in code, tests, fixtures, docs or screenshots. Use sample data.
- Do not copy internal material from the private app repo (market research, pricing, competitor notes, launch plans, legal reasoning). Link to a Nifty task by number if a reader needs the history.
- Anything against Twenty Cloud or someone else's workspace is read-only unless the person running the task approves the specific write. The local server (`twenty local start`) is the only default write target.

## Ask before acting outside the repo

Confirm with the person you are working for before: pushing or opening pull requests, writing to Nifty (task edits, comments, status changes), publishing to npm, pushing a version tag (it triggers `publish.yml`), and registering or removing a trusted publisher, OAuth client or remote on a shared service.

## What "done" looks like

`yarn lint`, `yarn typecheck` and `yarn test:unit` pass (and `yarn test` when the schema changed); the affected docs and research notes are updated in the same change; the report says what was verified and what was not. A person reviews the change before it merges; an agent does not approve its own work.

## Commits and branches

- Branch per task: `twe-<n>/<short-name>`; merge into `main` with a merge commit.
- Message: `TWE-<n>: <what changed, in plain words>`, then a body explaining why and what was verified.
- **No AI attribution lines** in commit messages or pull requests (no "Co-Authored-By" or "Generated with" footers).

## Nifty (task tracking)

Project **TWE** ("Nodpack (for Twenty CRM · works with Quo)"). Use the Nifty MCP tools. Before writing code, fetch the whole task: description, comments (scope changes often live there), subtasks and checklists, linked tasks. Treat **Done when** as the definition of done; before saying you're finished, state which items are met, which are deliberately out of scope and which are unmet or unclear, and ask rather than guess. If the task can't be fetched, say so instead of working from the title.

Task descriptions follow **Context / What to do / Dependencies / Done when**, then dated **Update, <date>** paragraphs, then the **Ref** line. Add findings as a new dated Update before the Ref line; do not rewrite the original sections. A task closes only when its "Done when" is met; tasks blocked on someone outside the team go to the **Waiting for** status with a comment saying what is awaited.

Tasks that touch this repo: TWE-97 (spike environment), TWE-122 (this repo), TWE-123 (npm package name and trusted publishing), TWE-99 (the schema-pack spike), TWE-100 (decision review), TWE-102 (workspace setup build).

## Writing

Docs, notes and task text: plain, specific and short. Lead with the answer, then the evidence. Prefer tables for comparisons and numbers with units. Say what was verified and what was not.
