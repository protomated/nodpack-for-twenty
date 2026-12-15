# Nodpack for Twenty

Nodpack for Twenty adds what the [Nodpack](https://nodpack.com) mobile app needs to your Twenty workspace: a **Calls** object for logged phone calls, a **Message templates** object for email and text templates, call fields on **People**, and a view and sidebar entry for each new object. Install it once as an admin, and everyone using Nodpack on their phone logs calls and uses templates in the same place.

Nodpack is an independent product of Protomated. It is not affiliated with or endorsed by Twenty.

## What it adds

| Where | What |
|---|---|
| New object **Calls** | One record per phone call: outcome, direction, provider, start time, duration, from and to numbers, notes, a recording link and a callback date. Linked to a person, an opportunity and the rep who made the call. |
| New object **Message templates** | Name, channel (email or text), subject, body, shared or private, owner and when it was last used. |
| **People** | Call disposition (the latest call's outcome), call attempts, callback due date, a Do not call switch and Where we met. A Calls tab lists the person's calls. |
| **Opportunities** | A Calls tab. |
| **Workspace members** | Calls made and their message templates. |
| Sidebar | **Calls** and **Message templates**, each with an "All" table view. |

Call outcomes: Connected, Reached gatekeeper, Left voicemail, No answer, Did not connect, Forwarded, Unknown, Callback requested, Booked, Not interested, Wrong number, Do not call.

## Before you install

- **Uninstalling deletes data.** Removing the app deletes the Calls and Message templates objects with all their records, and the values of the call fields on People. Export them first if you want to keep them.
- **Existing objects or fields with the same names block the install.** If your workspace already has a custom object named `call` or `messageTemplate`, or a People field named `whereWeMet` (for example ones created by the Nodpack phone app's "Create" button), the install or upgrade fails and changes nothing. Ask Nodpack support before removing them, since removing them deletes their data.
- Requires Twenty 2.58.0 or later. Only a workspace admin can install apps.

## Privacy

The app contains no code that runs on your server: no functions, no background jobs and no outside connections. It only adds objects, fields and views. It sends nothing anywhere, and its role has no access to your records.

The data in these objects is written by the people using it: by hand in Twenty, or by the Nodpack mobile app signed in with their own Twenty login. How the Nodpack app handles data is described in the [Nodpack privacy policy](https://nodpack.com/privacy).

## Pricing

The app is free. The Nodpack mobile app has its own plans; see [nodpack.com](https://nodpack.com).

## Support

- Email: support@nodpack.com
- Bugs and requests: [GitHub issues](https://github.com/protomated/nodpack-for-twenty/issues)
- Changes in each version: [CHANGELOG.md](https://github.com/protomated/nodpack-for-twenty/blob/main/CHANGELOG.md)
- Terms: [nodpack.com/terms](https://nodpack.com/terms)

Source code: [github.com/protomated/nodpack-for-twenty](https://github.com/protomated/nodpack-for-twenty) (Apache-2.0). Developers: see [docs/dev/development.md](https://github.com/protomated/nodpack-for-twenty/blob/main/docs/dev/development.md).
