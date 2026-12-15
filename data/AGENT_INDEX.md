# market-watch: assistant index

Source commit: `694c29b` · generated 2026-12-15T23:13:42Z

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
  "commit": "694c29b6bb0fe1d9e755e9d9e82a298ccc7ed0ad",
  "runUrl": "https://github.com/Lukestaz/market-watch/actions/runs/49667988684",
  "finishedAt": "2026-12-15T23:13:42.511Z"
}
```

## Source files

| File | Lines | Pinned | Latest |
|---|---|---|---|
| `.env.example` | 5 | [@694c29b](https://raw.githubusercontent.com/Lukestaz/market-watch/694c29b6bb0fe1d9e755e9d9e82a298ccc7ed0ad/.env.example) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/.env.example) |
| `.github/workflows/daily-watch.yml` | 171 | [@694c29b](https://raw.githubusercontent.com/Lukestaz/market-watch/694c29b6bb0fe1d9e755e9d9e82a298ccc7ed0ad/.github/workflows/daily-watch.yml) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/.github/workflows/daily-watch.yml) |
| `.github/workflows/sync-backend-tests.yml` | 49 | [@694c29b](https://raw.githubusercontent.com/Lukestaz/market-watch/694c29b6bb0fe1d9e755e9d9e82a298ccc7ed0ad/.github/workflows/sync-backend-tests.yml) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/.github/workflows/sync-backend-tests.yml) |
| `.gitignore` | 11 | [@694c29b](https://raw.githubusercontent.com/Lukestaz/market-watch/694c29b6bb0fe1d9e755e9d9e82a298ccc7ed0ad/.gitignore) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/.gitignore) |
| `README.md` | 149 | [@694c29b](https://raw.githubusercontent.com/Lukestaz/market-watch/694c29b6bb0fe1d9e755e9d9e82a298ccc7ed0ad/README.md) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/README.md) |
| `config/searches.drones.json` | 44 | [@694c29b](https://raw.githubusercontent.com/Lukestaz/market-watch/694c29b6bb0fe1d9e755e9d9e82a298ccc7ed0ad/config/searches.drones.json) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/config/searches.drones.json) |
| `config/searches.json` | 1484 | [@694c29b](https://raw.githubusercontent.com/Lukestaz/market-watch/694c29b6bb0fe1d9e755e9d9e82a298ccc7ed0ad/config/searches.json) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/config/searches.json) |
| `config/searches.smarthome.json` | 26 | [@694c29b](https://raw.githubusercontent.com/Lukestaz/market-watch/694c29b6bb0fe1d9e755e9d9e82a298ccc7ed0ad/config/searches.smarthome.json) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/config/searches.smarthome.json) |
| `config/sites.yaml` | 15 | [@694c29b](https://raw.githubusercontent.com/Lukestaz/market-watch/694c29b6bb0fe1d9e755e9d9e82a298ccc7ed0ad/config/sites.yaml) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/config/sites.yaml) |
| `package.json` | 23 | [@694c29b](https://raw.githubusercontent.com/Lukestaz/market-watch/694c29b6bb0fe1d9e755e9d9e82a298ccc7ed0ad/package.json) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/package.json) |
| `scripts/agent-index.sh` | 41 | [@694c29b](https://raw.githubusercontent.com/Lukestaz/market-watch/694c29b6bb0fe1d9e755e9d9e82a298ccc7ed0ad/scripts/agent-index.sh) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/scripts/agent-index.sh) |
| `src/ai.ts` | 418 | [@694c29b](https://raw.githubusercontent.com/Lukestaz/market-watch/694c29b6bb0fe1d9e755e9d9e82a298ccc7ed0ad/src/ai.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/ai.ts) |
| `src/alerts.ts` | 155 | [@694c29b](https://raw.githubusercontent.com/Lukestaz/market-watch/694c29b6bb0fe1d9e755e9d9e82a298ccc7ed0ad/src/alerts.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/alerts.ts) |
| `src/auction.ts` | 90 | [@694c29b](https://raw.githubusercontent.com/Lukestaz/market-watch/694c29b6bb0fe1d9e755e9d9e82a298ccc7ed0ad/src/auction.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/auction.ts) |
| `src/config.ts` | 42 | [@694c29b](https://raw.githubusercontent.com/Lukestaz/market-watch/694c29b6bb0fe1d9e755e9d9e82a298ccc7ed0ad/src/config.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/config.ts) |
| `src/index.ts` | 97 | [@694c29b](https://raw.githubusercontent.com/Lukestaz/market-watch/694c29b6bb0fe1d9e755e9d9e82a298ccc7ed0ad/src/index.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/index.ts) |
| `src/matching.ts` | 180 | [@694c29b](https://raw.githubusercontent.com/Lukestaz/market-watch/694c29b6bb0fe1d9e755e9d9e82a298ccc7ed0ad/src/matching.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/matching.ts) |
| `src/models.ts` | 87 | [@694c29b](https://raw.githubusercontent.com/Lukestaz/market-watch/694c29b6bb0fe1d9e755e9d9e82a298ccc7ed0ad/src/models.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/models.ts) |
| `src/normalise.ts` | 56 | [@694c29b](https://raw.githubusercontent.com/Lukestaz/market-watch/694c29b6bb0fe1d9e755e9d9e82a298ccc7ed0ad/src/normalise.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/normalise.ts) |
| `src/sites/base.ts` | 10 | [@694c29b](https://raw.githubusercontent.com/Lukestaz/market-watch/694c29b6bb0fe1d9e755e9d9e82a298ccc7ed0ad/src/sites/base.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/sites/base.ts) |
| `src/sites/cashconverters.ts` | 186 | [@694c29b](https://raw.githubusercontent.com/Lukestaz/market-watch/694c29b6bb0fe1d9e755e9d9e82a298ccc7ed0ad/src/sites/cashconverters.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/sites/cashconverters.ts) |
| `src/sites/dollardealers.ts` | 140 | [@694c29b](https://raw.githubusercontent.com/Lukestaz/market-watch/694c29b6bb0fe1d9e755e9d9e82a298ccc7ed0ad/src/sites/dollardealers.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/sites/dollardealers.ts) |
| `src/state.ts` | 106 | [@694c29b](https://raw.githubusercontent.com/Lukestaz/market-watch/694c29b6bb0fe1d9e755e9d9e82a298ccc7ed0ad/src/state.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/state.ts) |
| `src/ui.ts` | 590 | [@694c29b](https://raw.githubusercontent.com/Lukestaz/market-watch/694c29b6bb0fe1d9e755e9d9e82a298ccc7ed0ad/src/ui.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/ui.ts) |
| `sync-backend/DEPLOYMENT.md` | 29 | [@694c29b](https://raw.githubusercontent.com/Lukestaz/market-watch/694c29b6bb0fe1d9e755e9d9e82a298ccc7ed0ad/sync-backend/DEPLOYMENT.md) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/DEPLOYMENT.md) |
| `sync-backend/README.md` | 16 | [@694c29b](https://raw.githubusercontent.com/Lukestaz/market-watch/694c29b6bb0fe1d9e755e9d9e82a298ccc7ed0ad/sync-backend/README.md) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/README.md) |
| `sync-backend/migrations/0001.sql` | 6 | [@694c29b](https://raw.githubusercontent.com/Lukestaz/market-watch/694c29b6bb0fe1d9e755e9d9e82a298ccc7ed0ad/sync-backend/migrations/0001.sql) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/migrations/0001.sql) |
| `sync-backend/package-lock.json` | 1 | [@694c29b](https://raw.githubusercontent.com/Lukestaz/market-watch/694c29b6bb0fe1d9e755e9d9e82a298ccc7ed0ad/sync-backend/package-lock.json) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/package-lock.json) |
| `sync-backend/package.json` | 11 | [@694c29b](https://raw.githubusercontent.com/Lukestaz/market-watch/694c29b6bb0fe1d9e755e9d9e82a298ccc7ed0ad/sync-backend/package.json) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/package.json) |
| `sync-backend/public/index.html` | 164 | [@694c29b](https://raw.githubusercontent.com/Lukestaz/market-watch/694c29b6bb0fe1d9e755e9d9e82a298ccc7ed0ad/sync-backend/public/index.html) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/public/index.html) |
| `sync-backend/scripts/validate-config.mjs` | 38 | [@694c29b](https://raw.githubusercontent.com/Lukestaz/market-watch/694c29b6bb0fe1d9e755e9d9e82a298ccc7ed0ad/sync-backend/scripts/validate-config.mjs) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/scripts/validate-config.mjs) |
| `sync-backend/src/worker.js` | 78 | [@694c29b](https://raw.githubusercontent.com/Lukestaz/market-watch/694c29b6bb0fe1d9e755e9d9e82a298ccc7ed0ad/sync-backend/src/worker.js) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/src/worker.js) |
| `sync-backend/test/config.test.mjs` | 41 | [@694c29b](https://raw.githubusercontent.com/Lukestaz/market-watch/694c29b6bb0fe1d9e755e9d9e82a298ccc7ed0ad/sync-backend/test/config.test.mjs) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/test/config.test.mjs) |
| `sync-backend/test/worker-writes.test.mjs` | 212 | [@694c29b](https://raw.githubusercontent.com/Lukestaz/market-watch/694c29b6bb0fe1d9e755e9d9e82a298ccc7ed0ad/sync-backend/test/worker-writes.test.mjs) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/test/worker-writes.test.mjs) |
| `sync-backend/test/worker.test.mjs` | 55 | [@694c29b](https://raw.githubusercontent.com/Lukestaz/market-watch/694c29b6bb0fe1d9e755e9d9e82a298ccc7ed0ad/sync-backend/test/worker.test.mjs) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/test/worker.test.mjs) |
| `sync-backend/wrangler.jsonc` | 1 | [@694c29b](https://raw.githubusercontent.com/Lukestaz/market-watch/694c29b6bb0fe1d9e755e9d9e82a298ccc7ed0ad/sync-backend/wrangler.jsonc) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/wrangler.jsonc) |
| `tsconfig.json` | 14 | [@694c29b](https://raw.githubusercontent.com/Lukestaz/market-watch/694c29b6bb0fe1d9e755e9d9e82a298ccc7ed0ad/tsconfig.json) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/tsconfig.json) |
