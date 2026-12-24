# market-watch: assistant index

Source commit: `b0a19ed` · generated 2026-12-24T01:11:31Z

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
  "commit": "b0a19ed35bb76bd1df9af2ccc19943af8401518b",
  "runUrl": "https://github.com/Lukestaz/market-watch/actions/runs/51479478977",
  "finishedAt": "2026-12-24T01:11:31.090Z"
}
```

## Source files

| File | Lines | Pinned | Latest |
|---|---|---|---|
| `.env.example` | 5 | [@b0a19ed](https://raw.githubusercontent.com/Lukestaz/market-watch/b0a19ed35bb76bd1df9af2ccc19943af8401518b/.env.example) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/.env.example) |
| `.github/workflows/daily-watch.yml` | 171 | [@b0a19ed](https://raw.githubusercontent.com/Lukestaz/market-watch/b0a19ed35bb76bd1df9af2ccc19943af8401518b/.github/workflows/daily-watch.yml) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/.github/workflows/daily-watch.yml) |
| `.github/workflows/sync-backend-tests.yml` | 49 | [@b0a19ed](https://raw.githubusercontent.com/Lukestaz/market-watch/b0a19ed35bb76bd1df9af2ccc19943af8401518b/.github/workflows/sync-backend-tests.yml) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/.github/workflows/sync-backend-tests.yml) |
| `.gitignore` | 11 | [@b0a19ed](https://raw.githubusercontent.com/Lukestaz/market-watch/b0a19ed35bb76bd1df9af2ccc19943af8401518b/.gitignore) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/.gitignore) |
| `README.md` | 149 | [@b0a19ed](https://raw.githubusercontent.com/Lukestaz/market-watch/b0a19ed35bb76bd1df9af2ccc19943af8401518b/README.md) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/README.md) |
| `config/searches.drones.json` | 44 | [@b0a19ed](https://raw.githubusercontent.com/Lukestaz/market-watch/b0a19ed35bb76bd1df9af2ccc19943af8401518b/config/searches.drones.json) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/config/searches.drones.json) |
| `config/searches.json` | 1484 | [@b0a19ed](https://raw.githubusercontent.com/Lukestaz/market-watch/b0a19ed35bb76bd1df9af2ccc19943af8401518b/config/searches.json) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/config/searches.json) |
| `config/searches.smarthome.json` | 50 | [@b0a19ed](https://raw.githubusercontent.com/Lukestaz/market-watch/b0a19ed35bb76bd1df9af2ccc19943af8401518b/config/searches.smarthome.json) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/config/searches.smarthome.json) |
| `config/sites.yaml` | 15 | [@b0a19ed](https://raw.githubusercontent.com/Lukestaz/market-watch/b0a19ed35bb76bd1df9af2ccc19943af8401518b/config/sites.yaml) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/config/sites.yaml) |
| `package.json` | 23 | [@b0a19ed](https://raw.githubusercontent.com/Lukestaz/market-watch/b0a19ed35bb76bd1df9af2ccc19943af8401518b/package.json) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/package.json) |
| `scripts/agent-index.sh` | 41 | [@b0a19ed](https://raw.githubusercontent.com/Lukestaz/market-watch/b0a19ed35bb76bd1df9af2ccc19943af8401518b/scripts/agent-index.sh) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/scripts/agent-index.sh) |
| `src/ai.ts` | 418 | [@b0a19ed](https://raw.githubusercontent.com/Lukestaz/market-watch/b0a19ed35bb76bd1df9af2ccc19943af8401518b/src/ai.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/ai.ts) |
| `src/alerts.ts` | 155 | [@b0a19ed](https://raw.githubusercontent.com/Lukestaz/market-watch/b0a19ed35bb76bd1df9af2ccc19943af8401518b/src/alerts.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/alerts.ts) |
| `src/auction.ts` | 90 | [@b0a19ed](https://raw.githubusercontent.com/Lukestaz/market-watch/b0a19ed35bb76bd1df9af2ccc19943af8401518b/src/auction.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/auction.ts) |
| `src/config.ts` | 42 | [@b0a19ed](https://raw.githubusercontent.com/Lukestaz/market-watch/b0a19ed35bb76bd1df9af2ccc19943af8401518b/src/config.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/config.ts) |
| `src/index.ts` | 97 | [@b0a19ed](https://raw.githubusercontent.com/Lukestaz/market-watch/b0a19ed35bb76bd1df9af2ccc19943af8401518b/src/index.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/index.ts) |
| `src/matching.ts` | 180 | [@b0a19ed](https://raw.githubusercontent.com/Lukestaz/market-watch/b0a19ed35bb76bd1df9af2ccc19943af8401518b/src/matching.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/matching.ts) |
| `src/models.ts` | 87 | [@b0a19ed](https://raw.githubusercontent.com/Lukestaz/market-watch/b0a19ed35bb76bd1df9af2ccc19943af8401518b/src/models.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/models.ts) |
| `src/normalise.ts` | 56 | [@b0a19ed](https://raw.githubusercontent.com/Lukestaz/market-watch/b0a19ed35bb76bd1df9af2ccc19943af8401518b/src/normalise.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/normalise.ts) |
| `src/sites/base.ts` | 10 | [@b0a19ed](https://raw.githubusercontent.com/Lukestaz/market-watch/b0a19ed35bb76bd1df9af2ccc19943af8401518b/src/sites/base.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/sites/base.ts) |
| `src/sites/cashconverters.ts` | 186 | [@b0a19ed](https://raw.githubusercontent.com/Lukestaz/market-watch/b0a19ed35bb76bd1df9af2ccc19943af8401518b/src/sites/cashconverters.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/sites/cashconverters.ts) |
| `src/sites/dollardealers.ts` | 140 | [@b0a19ed](https://raw.githubusercontent.com/Lukestaz/market-watch/b0a19ed35bb76bd1df9af2ccc19943af8401518b/src/sites/dollardealers.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/sites/dollardealers.ts) |
| `src/state.ts` | 106 | [@b0a19ed](https://raw.githubusercontent.com/Lukestaz/market-watch/b0a19ed35bb76bd1df9af2ccc19943af8401518b/src/state.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/state.ts) |
| `src/ui.ts` | 590 | [@b0a19ed](https://raw.githubusercontent.com/Lukestaz/market-watch/b0a19ed35bb76bd1df9af2ccc19943af8401518b/src/ui.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/ui.ts) |
| `sync-backend/DEPLOYMENT.md` | 29 | [@b0a19ed](https://raw.githubusercontent.com/Lukestaz/market-watch/b0a19ed35bb76bd1df9af2ccc19943af8401518b/sync-backend/DEPLOYMENT.md) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/DEPLOYMENT.md) |
| `sync-backend/README.md` | 16 | [@b0a19ed](https://raw.githubusercontent.com/Lukestaz/market-watch/b0a19ed35bb76bd1df9af2ccc19943af8401518b/sync-backend/README.md) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/README.md) |
| `sync-backend/migrations/0001.sql` | 6 | [@b0a19ed](https://raw.githubusercontent.com/Lukestaz/market-watch/b0a19ed35bb76bd1df9af2ccc19943af8401518b/sync-backend/migrations/0001.sql) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/migrations/0001.sql) |
| `sync-backend/package-lock.json` | 1 | [@b0a19ed](https://raw.githubusercontent.com/Lukestaz/market-watch/b0a19ed35bb76bd1df9af2ccc19943af8401518b/sync-backend/package-lock.json) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/package-lock.json) |
| `sync-backend/package.json` | 11 | [@b0a19ed](https://raw.githubusercontent.com/Lukestaz/market-watch/b0a19ed35bb76bd1df9af2ccc19943af8401518b/sync-backend/package.json) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/package.json) |
| `sync-backend/public/index.html` | 164 | [@b0a19ed](https://raw.githubusercontent.com/Lukestaz/market-watch/b0a19ed35bb76bd1df9af2ccc19943af8401518b/sync-backend/public/index.html) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/public/index.html) |
| `sync-backend/scripts/validate-config.mjs` | 38 | [@b0a19ed](https://raw.githubusercontent.com/Lukestaz/market-watch/b0a19ed35bb76bd1df9af2ccc19943af8401518b/sync-backend/scripts/validate-config.mjs) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/scripts/validate-config.mjs) |
| `sync-backend/src/worker.js` | 78 | [@b0a19ed](https://raw.githubusercontent.com/Lukestaz/market-watch/b0a19ed35bb76bd1df9af2ccc19943af8401518b/sync-backend/src/worker.js) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/src/worker.js) |
| `sync-backend/test/config.test.mjs` | 41 | [@b0a19ed](https://raw.githubusercontent.com/Lukestaz/market-watch/b0a19ed35bb76bd1df9af2ccc19943af8401518b/sync-backend/test/config.test.mjs) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/test/config.test.mjs) |
| `sync-backend/test/worker-writes.test.mjs` | 212 | [@b0a19ed](https://raw.githubusercontent.com/Lukestaz/market-watch/b0a19ed35bb76bd1df9af2ccc19943af8401518b/sync-backend/test/worker-writes.test.mjs) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/test/worker-writes.test.mjs) |
| `sync-backend/test/worker.test.mjs` | 55 | [@b0a19ed](https://raw.githubusercontent.com/Lukestaz/market-watch/b0a19ed35bb76bd1df9af2ccc19943af8401518b/sync-backend/test/worker.test.mjs) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/test/worker.test.mjs) |
| `sync-backend/wrangler.jsonc` | 1 | [@b0a19ed](https://raw.githubusercontent.com/Lukestaz/market-watch/b0a19ed35bb76bd1df9af2ccc19943af8401518b/sync-backend/wrangler.jsonc) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/wrangler.jsonc) |
| `tsconfig.json` | 14 | [@b0a19ed](https://raw.githubusercontent.com/Lukestaz/market-watch/b0a19ed35bb76bd1df9af2ccc19943af8401518b/tsconfig.json) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/tsconfig.json) |
