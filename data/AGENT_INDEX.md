# market-watch: assistant index

Source commit: `51c1a73` · generated 2026-12-14T10:28:18Z

Fetch any link below to read the file as plain text. Pinned links (@sha) never go stale;
`main` links always point at the newest version (may lag ~5 min due to CDN caching).

## Latest run

- Status JSON: https://raw.githubusercontent.com/Lukestaz/market-watch/main/data/run-status.json
- Full log (redacted): https://raw.githubusercontent.com/Lukestaz/market-watch/main/data/latest-run.log
- Last 100 lines: https://raw.githubusercontent.com/Lukestaz/market-watch/main/data/latest-run-summary.txt
- Watch state (all listings): https://raw.githubusercontent.com/Lukestaz/market-watch/main/data/state.json

```json
{
  "status": "success",
  "failedSteps": [],
  "steps": {
    "setup": "success",
    "install": "success",
    "typecheck": "success",
    "pipeline": "success",
    "pagesOutput": "success"
  },
  "commit": "51c1a7321b48ff3afdd11b593f9de912f05b9cfe",
  "runUrl": "https://github.com/Lukestaz/market-watch/actions/runs/49264670365",
  "finishedAt": "2026-12-14T10:28:17.984Z"
}
```

## Source files

| File | Lines | Pinned | Latest |
|---|---|---|---|
| `.env.example` | 5 | [@51c1a73](https://raw.githubusercontent.com/Lukestaz/market-watch/51c1a7321b48ff3afdd11b593f9de912f05b9cfe/.env.example) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/.env.example) |
| `.github/workflows/daily-watch.yml` | 171 | [@51c1a73](https://raw.githubusercontent.com/Lukestaz/market-watch/51c1a7321b48ff3afdd11b593f9de912f05b9cfe/.github/workflows/daily-watch.yml) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/.github/workflows/daily-watch.yml) |
| `.github/workflows/sync-backend-tests.yml` | 49 | [@51c1a73](https://raw.githubusercontent.com/Lukestaz/market-watch/51c1a7321b48ff3afdd11b593f9de912f05b9cfe/.github/workflows/sync-backend-tests.yml) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/.github/workflows/sync-backend-tests.yml) |
| `.gitignore` | 11 | [@51c1a73](https://raw.githubusercontent.com/Lukestaz/market-watch/51c1a7321b48ff3afdd11b593f9de912f05b9cfe/.gitignore) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/.gitignore) |
| `README.md` | 149 | [@51c1a73](https://raw.githubusercontent.com/Lukestaz/market-watch/51c1a7321b48ff3afdd11b593f9de912f05b9cfe/README.md) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/README.md) |
| `config/searches.drones.json` | 44 | [@51c1a73](https://raw.githubusercontent.com/Lukestaz/market-watch/51c1a7321b48ff3afdd11b593f9de912f05b9cfe/config/searches.drones.json) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/config/searches.drones.json) |
| `config/searches.json` | 1484 | [@51c1a73](https://raw.githubusercontent.com/Lukestaz/market-watch/51c1a7321b48ff3afdd11b593f9de912f05b9cfe/config/searches.json) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/config/searches.json) |
| `config/searches.smarthome.json` | 26 | [@51c1a73](https://raw.githubusercontent.com/Lukestaz/market-watch/51c1a7321b48ff3afdd11b593f9de912f05b9cfe/config/searches.smarthome.json) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/config/searches.smarthome.json) |
| `config/sites.yaml` | 15 | [@51c1a73](https://raw.githubusercontent.com/Lukestaz/market-watch/51c1a7321b48ff3afdd11b593f9de912f05b9cfe/config/sites.yaml) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/config/sites.yaml) |
| `package.json` | 23 | [@51c1a73](https://raw.githubusercontent.com/Lukestaz/market-watch/51c1a7321b48ff3afdd11b593f9de912f05b9cfe/package.json) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/package.json) |
| `scripts/agent-index.sh` | 41 | [@51c1a73](https://raw.githubusercontent.com/Lukestaz/market-watch/51c1a7321b48ff3afdd11b593f9de912f05b9cfe/scripts/agent-index.sh) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/scripts/agent-index.sh) |
| `src/ai.ts` | 418 | [@51c1a73](https://raw.githubusercontent.com/Lukestaz/market-watch/51c1a7321b48ff3afdd11b593f9de912f05b9cfe/src/ai.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/ai.ts) |
| `src/alerts.ts` | 155 | [@51c1a73](https://raw.githubusercontent.com/Lukestaz/market-watch/51c1a7321b48ff3afdd11b593f9de912f05b9cfe/src/alerts.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/alerts.ts) |
| `src/auction.ts` | 90 | [@51c1a73](https://raw.githubusercontent.com/Lukestaz/market-watch/51c1a7321b48ff3afdd11b593f9de912f05b9cfe/src/auction.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/auction.ts) |
| `src/config.ts` | 42 | [@51c1a73](https://raw.githubusercontent.com/Lukestaz/market-watch/51c1a7321b48ff3afdd11b593f9de912f05b9cfe/src/config.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/config.ts) |
| `src/index.ts` | 97 | [@51c1a73](https://raw.githubusercontent.com/Lukestaz/market-watch/51c1a7321b48ff3afdd11b593f9de912f05b9cfe/src/index.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/index.ts) |
| `src/matching.ts` | 180 | [@51c1a73](https://raw.githubusercontent.com/Lukestaz/market-watch/51c1a7321b48ff3afdd11b593f9de912f05b9cfe/src/matching.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/matching.ts) |
| `src/models.ts` | 87 | [@51c1a73](https://raw.githubusercontent.com/Lukestaz/market-watch/51c1a7321b48ff3afdd11b593f9de912f05b9cfe/src/models.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/models.ts) |
| `src/normalise.ts` | 56 | [@51c1a73](https://raw.githubusercontent.com/Lukestaz/market-watch/51c1a7321b48ff3afdd11b593f9de912f05b9cfe/src/normalise.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/normalise.ts) |
| `src/sites/base.ts` | 10 | [@51c1a73](https://raw.githubusercontent.com/Lukestaz/market-watch/51c1a7321b48ff3afdd11b593f9de912f05b9cfe/src/sites/base.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/sites/base.ts) |
| `src/sites/cashconverters.ts` | 186 | [@51c1a73](https://raw.githubusercontent.com/Lukestaz/market-watch/51c1a7321b48ff3afdd11b593f9de912f05b9cfe/src/sites/cashconverters.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/sites/cashconverters.ts) |
| `src/sites/dollardealers.ts` | 140 | [@51c1a73](https://raw.githubusercontent.com/Lukestaz/market-watch/51c1a7321b48ff3afdd11b593f9de912f05b9cfe/src/sites/dollardealers.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/sites/dollardealers.ts) |
| `src/state.ts` | 106 | [@51c1a73](https://raw.githubusercontent.com/Lukestaz/market-watch/51c1a7321b48ff3afdd11b593f9de912f05b9cfe/src/state.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/state.ts) |
| `src/ui.ts` | 590 | [@51c1a73](https://raw.githubusercontent.com/Lukestaz/market-watch/51c1a7321b48ff3afdd11b593f9de912f05b9cfe/src/ui.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/ui.ts) |
| `sync-backend/DEPLOYMENT.md` | 29 | [@51c1a73](https://raw.githubusercontent.com/Lukestaz/market-watch/51c1a7321b48ff3afdd11b593f9de912f05b9cfe/sync-backend/DEPLOYMENT.md) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/DEPLOYMENT.md) |
| `sync-backend/README.md` | 16 | [@51c1a73](https://raw.githubusercontent.com/Lukestaz/market-watch/51c1a7321b48ff3afdd11b593f9de912f05b9cfe/sync-backend/README.md) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/README.md) |
| `sync-backend/migrations/0001.sql` | 6 | [@51c1a73](https://raw.githubusercontent.com/Lukestaz/market-watch/51c1a7321b48ff3afdd11b593f9de912f05b9cfe/sync-backend/migrations/0001.sql) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/migrations/0001.sql) |
| `sync-backend/package-lock.json` | 1 | [@51c1a73](https://raw.githubusercontent.com/Lukestaz/market-watch/51c1a7321b48ff3afdd11b593f9de912f05b9cfe/sync-backend/package-lock.json) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/package-lock.json) |
| `sync-backend/package.json` | 11 | [@51c1a73](https://raw.githubusercontent.com/Lukestaz/market-watch/51c1a7321b48ff3afdd11b593f9de912f05b9cfe/sync-backend/package.json) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/package.json) |
| `sync-backend/public/index.html` | 164 | [@51c1a73](https://raw.githubusercontent.com/Lukestaz/market-watch/51c1a7321b48ff3afdd11b593f9de912f05b9cfe/sync-backend/public/index.html) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/public/index.html) |
| `sync-backend/scripts/validate-config.mjs` | 38 | [@51c1a73](https://raw.githubusercontent.com/Lukestaz/market-watch/51c1a7321b48ff3afdd11b593f9de912f05b9cfe/sync-backend/scripts/validate-config.mjs) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/scripts/validate-config.mjs) |
| `sync-backend/src/worker.js` | 78 | [@51c1a73](https://raw.githubusercontent.com/Lukestaz/market-watch/51c1a7321b48ff3afdd11b593f9de912f05b9cfe/sync-backend/src/worker.js) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/src/worker.js) |
| `sync-backend/test/config.test.mjs` | 41 | [@51c1a73](https://raw.githubusercontent.com/Lukestaz/market-watch/51c1a7321b48ff3afdd11b593f9de912f05b9cfe/sync-backend/test/config.test.mjs) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/test/config.test.mjs) |
| `sync-backend/test/worker-writes.test.mjs` | 212 | [@51c1a73](https://raw.githubusercontent.com/Lukestaz/market-watch/51c1a7321b48ff3afdd11b593f9de912f05b9cfe/sync-backend/test/worker-writes.test.mjs) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/test/worker-writes.test.mjs) |
| `sync-backend/test/worker.test.mjs` | 55 | [@51c1a73](https://raw.githubusercontent.com/Lukestaz/market-watch/51c1a7321b48ff3afdd11b593f9de912f05b9cfe/sync-backend/test/worker.test.mjs) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/test/worker.test.mjs) |
| `sync-backend/wrangler.jsonc` | 1 | [@51c1a73](https://raw.githubusercontent.com/Lukestaz/market-watch/51c1a7321b48ff3afdd11b593f9de912f05b9cfe/sync-backend/wrangler.jsonc) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/wrangler.jsonc) |
| `tsconfig.json` | 14 | [@51c1a73](https://raw.githubusercontent.com/Lukestaz/market-watch/51c1a7321b48ff3afdd11b593f9de912f05b9cfe/tsconfig.json) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/tsconfig.json) |
