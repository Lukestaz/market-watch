# market-watch: assistant index

Source commit: `7d79ff0` · generated 2026-12-07T10:24:28Z

Fetch any link below to read the file as plain text. Pinned links (@sha) never go stale;
`main` links always point at the newest version (may lag ~5 min due to CDN caching).

## Latest run

- Status JSON: https://raw.githubusercontent.com/Lukestaz/market-watch/main/data/run-status.json
- Full log (redacted): https://raw.githubusercontent.com/Lukestaz/market-watch/main/data/latest-run.log
- Last 100 lines: https://raw.githubusercontent.com/Lukestaz/market-watch/main/data/latest-run-summary.txt
- Watch state (all listings): https://raw.githubusercontent.com/Lukestaz/market-watch/main/data/state.json

```json
{
  "status": "failed",
  "failedSteps": [
    "pipeline",
    "pagesOutput"
  ],
  "steps": {
    "setup": "success",
    "install": "success",
    "typecheck": "success",
    "pipeline": "cancelled",
    "pagesOutput": "skipped"
  },
  "commit": "7d79ff03b185c279f9be978a39b1c6cf07c77d1f",
  "runUrl": "https://github.com/Lukestaz/market-watch/actions/runs/47799137865",
  "finishedAt": "2026-12-07T10:24:28.958Z"
}
```

## Source files

| File | Lines | Pinned | Latest |
|---|---|---|---|
| `.env.example` | 5 | [@7d79ff0](https://raw.githubusercontent.com/Lukestaz/market-watch/7d79ff03b185c279f9be978a39b1c6cf07c77d1f/.env.example) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/.env.example) |
| `.github/workflows/daily-watch.yml` | 171 | [@7d79ff0](https://raw.githubusercontent.com/Lukestaz/market-watch/7d79ff03b185c279f9be978a39b1c6cf07c77d1f/.github/workflows/daily-watch.yml) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/.github/workflows/daily-watch.yml) |
| `.github/workflows/sync-backend-tests.yml` | 49 | [@7d79ff0](https://raw.githubusercontent.com/Lukestaz/market-watch/7d79ff03b185c279f9be978a39b1c6cf07c77d1f/.github/workflows/sync-backend-tests.yml) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/.github/workflows/sync-backend-tests.yml) |
| `.gitignore` | 11 | [@7d79ff0](https://raw.githubusercontent.com/Lukestaz/market-watch/7d79ff03b185c279f9be978a39b1c6cf07c77d1f/.gitignore) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/.gitignore) |
| `README.md` | 149 | [@7d79ff0](https://raw.githubusercontent.com/Lukestaz/market-watch/7d79ff03b185c279f9be978a39b1c6cf07c77d1f/README.md) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/README.md) |
| `config/searches.drones.json` | 44 | [@7d79ff0](https://raw.githubusercontent.com/Lukestaz/market-watch/7d79ff03b185c279f9be978a39b1c6cf07c77d1f/config/searches.drones.json) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/config/searches.drones.json) |
| `config/searches.json` | 1484 | [@7d79ff0](https://raw.githubusercontent.com/Lukestaz/market-watch/7d79ff03b185c279f9be978a39b1c6cf07c77d1f/config/searches.json) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/config/searches.json) |
| `config/searches.smarthome.json` | 26 | [@7d79ff0](https://raw.githubusercontent.com/Lukestaz/market-watch/7d79ff03b185c279f9be978a39b1c6cf07c77d1f/config/searches.smarthome.json) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/config/searches.smarthome.json) |
| `config/sites.yaml` | 15 | [@7d79ff0](https://raw.githubusercontent.com/Lukestaz/market-watch/7d79ff03b185c279f9be978a39b1c6cf07c77d1f/config/sites.yaml) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/config/sites.yaml) |
| `package.json` | 23 | [@7d79ff0](https://raw.githubusercontent.com/Lukestaz/market-watch/7d79ff03b185c279f9be978a39b1c6cf07c77d1f/package.json) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/package.json) |
| `scripts/agent-index.sh` | 41 | [@7d79ff0](https://raw.githubusercontent.com/Lukestaz/market-watch/7d79ff03b185c279f9be978a39b1c6cf07c77d1f/scripts/agent-index.sh) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/scripts/agent-index.sh) |
| `src/ai.ts` | 418 | [@7d79ff0](https://raw.githubusercontent.com/Lukestaz/market-watch/7d79ff03b185c279f9be978a39b1c6cf07c77d1f/src/ai.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/ai.ts) |
| `src/alerts.ts` | 155 | [@7d79ff0](https://raw.githubusercontent.com/Lukestaz/market-watch/7d79ff03b185c279f9be978a39b1c6cf07c77d1f/src/alerts.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/alerts.ts) |
| `src/auction.ts` | 90 | [@7d79ff0](https://raw.githubusercontent.com/Lukestaz/market-watch/7d79ff03b185c279f9be978a39b1c6cf07c77d1f/src/auction.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/auction.ts) |
| `src/config.ts` | 42 | [@7d79ff0](https://raw.githubusercontent.com/Lukestaz/market-watch/7d79ff03b185c279f9be978a39b1c6cf07c77d1f/src/config.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/config.ts) |
| `src/index.ts` | 97 | [@7d79ff0](https://raw.githubusercontent.com/Lukestaz/market-watch/7d79ff03b185c279f9be978a39b1c6cf07c77d1f/src/index.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/index.ts) |
| `src/matching.ts` | 180 | [@7d79ff0](https://raw.githubusercontent.com/Lukestaz/market-watch/7d79ff03b185c279f9be978a39b1c6cf07c77d1f/src/matching.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/matching.ts) |
| `src/models.ts` | 87 | [@7d79ff0](https://raw.githubusercontent.com/Lukestaz/market-watch/7d79ff03b185c279f9be978a39b1c6cf07c77d1f/src/models.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/models.ts) |
| `src/normalise.ts` | 56 | [@7d79ff0](https://raw.githubusercontent.com/Lukestaz/market-watch/7d79ff03b185c279f9be978a39b1c6cf07c77d1f/src/normalise.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/normalise.ts) |
| `src/sites/base.ts` | 10 | [@7d79ff0](https://raw.githubusercontent.com/Lukestaz/market-watch/7d79ff03b185c279f9be978a39b1c6cf07c77d1f/src/sites/base.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/sites/base.ts) |
| `src/sites/cashconverters.ts` | 186 | [@7d79ff0](https://raw.githubusercontent.com/Lukestaz/market-watch/7d79ff03b185c279f9be978a39b1c6cf07c77d1f/src/sites/cashconverters.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/sites/cashconverters.ts) |
| `src/sites/dollardealers.ts` | 140 | [@7d79ff0](https://raw.githubusercontent.com/Lukestaz/market-watch/7d79ff03b185c279f9be978a39b1c6cf07c77d1f/src/sites/dollardealers.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/sites/dollardealers.ts) |
| `src/state.ts` | 106 | [@7d79ff0](https://raw.githubusercontent.com/Lukestaz/market-watch/7d79ff03b185c279f9be978a39b1c6cf07c77d1f/src/state.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/state.ts) |
| `src/ui.ts` | 590 | [@7d79ff0](https://raw.githubusercontent.com/Lukestaz/market-watch/7d79ff03b185c279f9be978a39b1c6cf07c77d1f/src/ui.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/ui.ts) |
| `sync-backend/DEPLOYMENT.md` | 29 | [@7d79ff0](https://raw.githubusercontent.com/Lukestaz/market-watch/7d79ff03b185c279f9be978a39b1c6cf07c77d1f/sync-backend/DEPLOYMENT.md) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/DEPLOYMENT.md) |
| `sync-backend/README.md` | 16 | [@7d79ff0](https://raw.githubusercontent.com/Lukestaz/market-watch/7d79ff03b185c279f9be978a39b1c6cf07c77d1f/sync-backend/README.md) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/README.md) |
| `sync-backend/migrations/0001.sql` | 6 | [@7d79ff0](https://raw.githubusercontent.com/Lukestaz/market-watch/7d79ff03b185c279f9be978a39b1c6cf07c77d1f/sync-backend/migrations/0001.sql) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/migrations/0001.sql) |
| `sync-backend/package-lock.json` | 1 | [@7d79ff0](https://raw.githubusercontent.com/Lukestaz/market-watch/7d79ff03b185c279f9be978a39b1c6cf07c77d1f/sync-backend/package-lock.json) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/package-lock.json) |
| `sync-backend/package.json` | 11 | [@7d79ff0](https://raw.githubusercontent.com/Lukestaz/market-watch/7d79ff03b185c279f9be978a39b1c6cf07c77d1f/sync-backend/package.json) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/package.json) |
| `sync-backend/public/index.html` | 164 | [@7d79ff0](https://raw.githubusercontent.com/Lukestaz/market-watch/7d79ff03b185c279f9be978a39b1c6cf07c77d1f/sync-backend/public/index.html) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/public/index.html) |
| `sync-backend/scripts/validate-config.mjs` | 38 | [@7d79ff0](https://raw.githubusercontent.com/Lukestaz/market-watch/7d79ff03b185c279f9be978a39b1c6cf07c77d1f/sync-backend/scripts/validate-config.mjs) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/scripts/validate-config.mjs) |
| `sync-backend/src/worker.js` | 78 | [@7d79ff0](https://raw.githubusercontent.com/Lukestaz/market-watch/7d79ff03b185c279f9be978a39b1c6cf07c77d1f/sync-backend/src/worker.js) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/src/worker.js) |
| `sync-backend/test/config.test.mjs` | 41 | [@7d79ff0](https://raw.githubusercontent.com/Lukestaz/market-watch/7d79ff03b185c279f9be978a39b1c6cf07c77d1f/sync-backend/test/config.test.mjs) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/test/config.test.mjs) |
| `sync-backend/test/worker-writes.test.mjs` | 212 | [@7d79ff0](https://raw.githubusercontent.com/Lukestaz/market-watch/7d79ff03b185c279f9be978a39b1c6cf07c77d1f/sync-backend/test/worker-writes.test.mjs) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/test/worker-writes.test.mjs) |
| `sync-backend/test/worker.test.mjs` | 55 | [@7d79ff0](https://raw.githubusercontent.com/Lukestaz/market-watch/7d79ff03b185c279f9be978a39b1c6cf07c77d1f/sync-backend/test/worker.test.mjs) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/test/worker.test.mjs) |
| `sync-backend/wrangler.jsonc` | 1 | [@7d79ff0](https://raw.githubusercontent.com/Lukestaz/market-watch/7d79ff03b185c279f9be978a39b1c6cf07c77d1f/sync-backend/wrangler.jsonc) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/wrangler.jsonc) |
| `tsconfig.json` | 14 | [@7d79ff0](https://raw.githubusercontent.com/Lukestaz/market-watch/7d79ff03b185c279f9be978a39b1c6cf07c77d1f/tsconfig.json) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/tsconfig.json) |
