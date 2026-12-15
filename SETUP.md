# Setup

Use Node.js from `.nvmrc` and Yarn 4 (`corepack enable`). Install the standalone Twenty CLI globally, at the version in `package.json`:

```bash
npm install -g twenty@2.58.0
yarn install
```

Start a local Twenty in Docker and sign in to it:

```bash
twenty local start 2.58.0          # http://localhost:2020, login tim@apple.dev / tim@apple.dev
twenty auth login --url http://localhost:2020 --name local --use
twenty app apply --create          # build the app and install it
twenty app dev                     # watch the source and sync changes
```

## Validation

- `yarn lint`: lint the project.
- `yarn typecheck`: check source and test types.
- `yarn test:unit`: unit tests, no server needed.
- `yarn test`: integration tests. They uninstall and reinstall the app, so point them at a disposable server: `twenty local start 2.58.0 --test` (port 2021), then set `TWENTY_API_URL=http://localhost:2021` and `TWENTY_API_KEY` to the seeded admin token (the `api-key` output of Twenty's `spawn-twenty-app-dev-test` action). Install the CLI globally or set `TWENTY_CLI` to its path.

## Troubleshooting

See the [troubleshooting guide](https://docs.twenty.com/developers/extend/apps/getting-started/troubleshooting) or ask on [Discord](https://discord.gg/cx5n4Jzs57).
