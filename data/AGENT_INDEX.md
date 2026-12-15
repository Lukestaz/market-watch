# market-watch: assistant index

Source commit: `8ef2016` · generated 2026-12-15T15:19:55Z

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
  "commit": "8ef20166e8d89fc7f43fb77008d7a66f21f62baa",
  "runUrl": "https://github.com/Lukestaz/market-watch/actions/runs/49573357739",
  "finishedAt": "2026-12-15T15:19:55.073Z"
}
```

## Source files

| File | Lines | Pinned | Latest |
|---|---|---|---|
| `.env.example` | 5 | [@8ef2016](https://raw.githubusercontent.com/Lukestaz/market-watch/8ef20166e8d89fc7f43fb77008d7a66f21f62baa/.env.example) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/.env.example) |
| `.github/workflows/daily-watch.yml` | 171 | [@8ef2016](https://raw.githubusercontent.com/Lukestaz/market-watch/8ef20166e8d89fc7f43fb77008d7a66f21f62baa/.github/workflows/daily-watch.yml) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/.github/workflows/daily-watch.yml) |
| `.github/workflows/sync-backend-tests.yml` | 49 | [@8ef2016](https://raw.githubusercontent.com/Lukestaz/market-watch/8ef20166e8d89fc7f43fb77008d7a66f21f62baa/.github/workflows/sync-backend-tests.yml) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/.github/workflows/sync-backend-tests.yml) |
| `.gitignore` | 11 | [@8ef2016](https://raw.githubusercontent.com/Lukestaz/market-watch/8ef20166e8d89fc7f43fb77008d7a66f21f62baa/.gitignore) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/.gitignore) |
| `README.md` | 149 | [@8ef2016](https://raw.githubusercontent.com/Lukestaz/market-watch/8ef20166e8d89fc7f43fb77008d7a66f21f62baa/README.md) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/README.md) |
| `config/searches.drones.json` | 44 | [@8ef2016](https://raw.githubusercontent.com/Lukestaz/market-watch/8ef20166e8d89fc7f43fb77008d7a66f21f62baa/config/searches.drones.json) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/config/searches.drones.json) |
| `config/searches.json` | 1484 | [@8ef2016](https://raw.githubusercontent.com/Lukestaz/market-watch/8ef20166e8d89fc7f43fb77008d7a66f21f62baa/config/searches.json) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/config/searches.json) |
| `config/searches.smarthome.json` | 26 | [@8ef2016](https://raw.githubusercontent.com/Lukestaz/market-watch/8ef20166e8d89fc7f43fb77008d7a66f21f62baa/config/searches.smarthome.json) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/config/searches.smarthome.json) |
| `config/sites.yaml` | 15 | [@8ef2016](https://raw.githubusercontent.com/Lukestaz/market-watch/8ef20166e8d89fc7f43fb77008d7a66f21f62baa/config/sites.yaml) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/config/sites.yaml) |
| `package.json` | 23 | [@8ef2016](https://raw.githubusercontent.com/Lukestaz/market-watch/8ef20166e8d89fc7f43fb77008d7a66f21f62baa/package.json) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/package.json) |
| `scripts/agent-index.sh` | 41 | [@8ef2016](https://raw.githubusercontent.com/Lukestaz/market-watch/8ef20166e8d89fc7f43fb77008d7a66f21f62baa/scripts/agent-index.sh) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/scripts/agent-index.sh) |
| `src/ai.ts` | 418 | [@8ef2016](https://raw.githubusercontent.com/Lukestaz/market-watch/8ef20166e8d89fc7f43fb77008d7a66f21f62baa/src/ai.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/ai.ts) |
| `src/alerts.ts` | 155 | [@8ef2016](https://raw.githubusercontent.com/Lukestaz/market-watch/8ef20166e8d89fc7f43fb77008d7a66f21f62baa/src/alerts.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/alerts.ts) |
| `src/auction.ts` | 90 | [@8ef2016](https://raw.githubusercontent.com/Lukestaz/market-watch/8ef20166e8d89fc7f43fb77008d7a66f21f62baa/src/auction.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/auction.ts) |
| `src/config.ts` | 42 | [@8ef2016](https://raw.githubusercontent.com/Lukestaz/market-watch/8ef20166e8d89fc7f43fb77008d7a66f21f62baa/src/config.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/config.ts) |
| `src/index.ts` | 97 | [@8ef2016](https://raw.githubusercontent.com/Lukestaz/market-watch/8ef20166e8d89fc7f43fb77008d7a66f21f62baa/src/index.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/index.ts) |
| `src/matching.ts` | 180 | [@8ef2016](https://raw.githubusercontent.com/Lukestaz/market-watch/8ef20166e8d89fc7f43fb77008d7a66f21f62baa/src/matching.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/matching.ts) |
| `src/models.ts` | 87 | [@8ef2016](https://raw.githubusercontent.com/Lukestaz/market-watch/8ef20166e8d89fc7f43fb77008d7a66f21f62baa/src/models.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/models.ts) |
| `src/normalise.ts` | 56 | [@8ef2016](https://raw.githubusercontent.com/Lukestaz/market-watch/8ef20166e8d89fc7f43fb77008d7a66f21f62baa/src/normalise.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/normalise.ts) |
| `src/sites/base.ts` | 10 | [@8ef2016](https://raw.githubusercontent.com/Lukestaz/market-watch/8ef20166e8d89fc7f43fb77008d7a66f21f62baa/src/sites/base.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/sites/base.ts) |
| `src/sites/cashconverters.ts` | 186 | [@8ef2016](https://raw.githubusercontent.com/Lukestaz/market-watch/8ef20166e8d89fc7f43fb77008d7a66f21f62baa/src/sites/cashconverters.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/sites/cashconverters.ts) |
| `src/sites/dollardealers.ts` | 140 | [@8ef2016](https://raw.githubusercontent.com/Lukestaz/market-watch/8ef20166e8d89fc7f43fb77008d7a66f21f62baa/src/sites/dollardealers.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/sites/dollardealers.ts) |
| `src/state.ts` | 106 | [@8ef2016](https://raw.githubusercontent.com/Lukestaz/market-watch/8ef20166e8d89fc7f43fb77008d7a66f21f62baa/src/state.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/state.ts) |
| `src/ui.ts` | 590 | [@8ef2016](https://raw.githubusercontent.com/Lukestaz/market-watch/8ef20166e8d89fc7f43fb77008d7a66f21f62baa/src/ui.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/ui.ts) |
| `sync-backend/DEPLOYMENT.md` | 29 | [@8ef2016](https://raw.githubusercontent.com/Lukestaz/market-watch/8ef20166e8d89fc7f43fb77008d7a66f21f62baa/sync-backend/DEPLOYMENT.md) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/DEPLOYMENT.md) |
| `sync-backend/README.md` | 16 | [@8ef2016](https://raw.githubusercontent.com/Lukestaz/market-watch/8ef20166e8d89fc7f43fb77008d7a66f21f62baa/sync-backend/README.md) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/README.md) |
| `sync-backend/migrations/0001.sql` | 6 | [@8ef2016](https://raw.githubusercontent.com/Lukestaz/market-watch/8ef20166e8d89fc7f43fb77008d7a66f21f62baa/sync-backend/migrations/0001.sql) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/migrations/0001.sql) |
| `sync-backend/package-lock.json` | 1 | [@8ef2016](https://raw.githubusercontent.com/Lukestaz/market-watch/8ef20166e8d89fc7f43fb77008d7a66f21f62baa/sync-backend/package-lock.json) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/package-lock.json) |
| `sync-backend/package.json` | 11 | [@8ef2016](https://raw.githubusercontent.com/Lukestaz/market-watch/8ef20166e8d89fc7f43fb77008d7a66f21f62baa/sync-backend/package.json) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/package.json) |
| `sync-backend/public/index.html` | 164 | [@8ef2016](https://raw.githubusercontent.com/Lukestaz/market-watch/8ef20166e8d89fc7f43fb77008d7a66f21f62baa/sync-backend/public/index.html) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/public/index.html) |
| `sync-backend/scripts/validate-config.mjs` | 38 | [@8ef2016](https://raw.githubusercontent.com/Lukestaz/market-watch/8ef20166e8d89fc7f43fb77008d7a66f21f62baa/sync-backend/scripts/validate-config.mjs) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/scripts/validate-config.mjs) |
| `sync-backend/src/worker.js` | 78 | [@8ef2016](https://raw.githubusercontent.com/Lukestaz/market-watch/8ef20166e8d89fc7f43fb77008d7a66f21f62baa/sync-backend/src/worker.js) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/src/worker.js) |
| `sync-backend/test/config.test.mjs` | 41 | [@8ef2016](https://raw.githubusercontent.com/Lukestaz/market-watch/8ef20166e8d89fc7f43fb77008d7a66f21f62baa/sync-backend/test/config.test.mjs) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/test/config.test.mjs) |
| `sync-backend/test/worker-writes.test.mjs` | 212 | [@8ef2016](https://raw.githubusercontent.com/Lukestaz/market-watch/8ef20166e8d89fc7f43fb77008d7a66f21f62baa/sync-backend/test/worker-writes.test.mjs) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/test/worker-writes.test.mjs) |
| `sync-backend/test/worker.test.mjs` | 55 | [@8ef2016](https://raw.githubusercontent.com/Lukestaz/market-watch/8ef20166e8d89fc7f43fb77008d7a66f21f62baa/sync-backend/test/worker.test.mjs) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/test/worker.test.mjs) |
| `sync-backend/wrangler.jsonc` | 1 | [@8ef2016](https://raw.githubusercontent.com/Lukestaz/market-watch/8ef20166e8d89fc7f43fb77008d7a66f21f62baa/sync-backend/wrangler.jsonc) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/wrangler.jsonc) |
| `tsconfig.json` | 14 | [@8ef2016](https://raw.githubusercontent.com/Lukestaz/market-watch/8ef20166e8d89fc7f43fb77008d7a66f21f62baa/tsconfig.json) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/tsconfig.json) |
