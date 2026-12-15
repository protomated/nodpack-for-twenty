# Changelog

All notable changes to this application are documented in this file.

## 0.2.1

- Adds **Where we met** (`whereWeMet`, text) on Person. The Nodpack phone app fills it when capturing or scanning a contact and uses it in templates as `{{person.whereWeMet}}`. No entity removed. Installing or upgrading fails on a workspace that already has a People field named `whereWeMet`.

## 0.2.0

- **Data loss on upgrade from 0.1.x:** removes the scaffold's health-check function, main page front component, page layout and its navigation item. They held no data.
- Adds the Call object (outcome, direction, provider, start time, duration, numbers, notes, recording link, unique provider call id, callback date; relations to Person, Opportunity and the rep), the Message template object (name, channel, subject, body, shared, last used, owner), and call fields on Person (call disposition, call attempts, callback due at, do not call). Names and select values match the Nodpack phone app.
- Adds the "All calls" and "All message templates" views with sidebar items.
- The default role now grants no record access.
- Requires Twenty 2.58.0 (`engines.twenty`). Built with twenty-sdk 2.58.0 and the standalone `twenty` CLI.
- Uninstalling deletes the Call and Message template records and the Person call field values.
- Marketplace details: author, category, website, terms, support email and issue link. The README is now the marketplace About text.
- Installing on a workspace that already has a custom `call` object fails; see the README.

## 0.1.2

- Documentation only: README and agent guide now describe the schema-only pack as planned, pending the setup-path decision. No change to the app's entities.

## 0.1.1

- Package is `nodpack-for-twenty`; display name and description set; logo added.
- First release from GitHub Actions with npm provenance (claimable in Twenty).

## 0.1.0

- Initial application scaffolded with [`create-twenty-app`](https://www.npmjs.com/package/create-twenty-app)
