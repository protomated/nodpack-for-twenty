# 02 - Spike checks (TWE-99)

Status: **partial results, Dec 15, 2026** (local Twenty 2.58.0 only; details in [03](03-schema-0-2.md)). Fill in the Result column as each check is run and link the evidence; correct this note rather than adding a competing one.

Environment: a stock self-hosted Twenty in Docker (default settings, logic functions left disabled) and a Twenty Cloud workspace (TWE-97).

| # | Check | Pass when | Result |
|---|---|---|---|
| F1 | Strip the scaffold to schema-only, declare the entities in [01](01-companion-app-scope.md), `yarn twenty dev` syncs, `dev:build --tarball` works | Every entity syncs and renders (kanban groups, filters, file field) | **Partial pass** (Dec 15): 0.2.0 has no functions, front components or page layouts and applies cleanly with the standalone CLI (`twenty app apply`; the `yarn twenty dev` commands are gone in 2.58). Not checked in the browser; no kanban or file field declared. |
| F2 | On stock self-hosted with functions disabled: install, upgrade twice (add a field, then remove it), uninstall | No step needs `LOGIC_FUNCTION_TYPE` | **Partly run** (Dec 15), on the `twenty-app-dev` image, not stock self-hosted: install, upgrade from 0.1.2 (scaffold entities removed) and uninstall all pass. The two-step field add/remove upgrade not run. |
| F3 | Minimum server version, starting at the SDK's own floor (2.40.0) | A floor is found; set `engines.twenty` to it | Only 2.58.0 tested; `engines.twenty` is `>=2.58.0` because the 2.58 CLI and SDK are what the app builds with. Older servers not tried. |
| F4 | Publish from this repo with provenance, wait for catalog sync, claim on Cloud, install from a second workspace as admin | An admin installs from a link in a few minutes | not run |
| F5 | Uninstall with data present, on both servers | Behaviour matches [01](01-companion-app-scope.md); warning wording captured | not run |
| F6 | Name collision with an existing object or field | Clean failure with a clear message, or clean coexistence | **Fails unclearly** (Dec 15, local 2.58.0): with a hand-made `call` object present, install stops on `type "_call_createdBySource_enum" already exists`. Nothing is created and the existing object is untouched; the app registration remains. |
| F7 | A Member's token creates and reads the app's objects and writes its Person fields | All succeed | Run with the seeded admin token only (the integration test creates a call linked to a person and updates the Person fields). A Member token not tried. |
| F8 | A Member tries to install | A clear permission error | not run |

Optional, v1.5 only: F9 (an unauthenticated HTTP-route function verifying an HMAC, on Cloud) and F10 (signing in with the packaged app's own OAuth client).

## Decision these feed (TWE-100)

| Result | Decision |
|---|---|
| F2 passes | The pack is the setup path on Cloud and self-hosted; remove schema creation from the phone. |
| F2 fails | The pack is Cloud-only at best; the phone creates objects through the Metadata API, under names the pack will never claim. |
| F1 partial | Ship what works; the phone creates the rest. Acceptable only if the split is small. |
| F6 clean failure | Prefix all API names with `nodpack`. **Correction, Dec 15:** prefixing would hide the objects from the phone, which looks them up as `call` and `messageTemplate`; 0.2.0 keeps the phone's names (note 03). |
| F5 deletes data | State it in the listing and in the phone's settings; offer export first. |
