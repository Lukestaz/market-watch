# market-watch: assistant index

Source commit: `cae1723` · generated 2026-12-02T16:01:34Z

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
    "pipeline": "success"
  },
  "commit": "cae17235717912d60b4dbd3f4f11089ed17edb9f",
  "runUrl": "https://github.com/Lukestaz/market-watch/actions/runs/46921234218",
  "finishedAt": "2026-12-02T16:01:34.270Z"
}
```

## Source files

| File | Lines | Pinned | Latest |
|---|---|---|---|
| `.env.example` | 5 | [@cae1723](https://raw.githubusercontent.com/Lukestaz/market-watch/cae17235717912d60b4dbd3f4f11089ed17edb9f/.env.example) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/.env.example) |
| `.github/workflows/daily-watch.yml` | 171 | [@cae1723](https://raw.githubusercontent.com/Lukestaz/market-watch/cae17235717912d60b4dbd3f4f11089ed17edb9f/.github/workflows/daily-watch.yml) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/.github/workflows/daily-watch.yml) |
| `.github/workflows/sync-backend-tests.yml` | 49 | [@cae1723](https://raw.githubusercontent.com/Lukestaz/market-watch/cae17235717912d60b4dbd3f4f11089ed17edb9f/.github/workflows/sync-backend-tests.yml) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/.github/workflows/sync-backend-tests.yml) |
| `.gitignore` | 11 | [@cae1723](https://raw.githubusercontent.com/Lukestaz/market-watch/cae17235717912d60b4dbd3f4f11089ed17edb9f/.gitignore) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/.gitignore) |
| `README.md` | 149 | [@cae1723](https://raw.githubusercontent.com/Lukestaz/market-watch/cae17235717912d60b4dbd3f4f11089ed17edb9f/README.md) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/README.md) |
| `config/searches.drones.json` | 44 | [@cae1723](https://raw.githubusercontent.com/Lukestaz/market-watch/cae17235717912d60b4dbd3f4f11089ed17edb9f/config/searches.drones.json) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/config/searches.drones.json) |
| `config/searches.json` | 1484 | [@cae1723](https://raw.githubusercontent.com/Lukestaz/market-watch/cae17235717912d60b4dbd3f4f11089ed17edb9f/config/searches.json) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/config/searches.json) |
| `config/sites.yaml` | 15 | [@cae1723](https://raw.githubusercontent.com/Lukestaz/market-watch/cae17235717912d60b4dbd3f4f11089ed17edb9f/config/sites.yaml) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/config/sites.yaml) |
| `package.json` | 23 | [@cae1723](https://raw.githubusercontent.com/Lukestaz/market-watch/cae17235717912d60b4dbd3f4f11089ed17edb9f/package.json) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/package.json) |
| `scripts/agent-index.sh` | 41 | [@cae1723](https://raw.githubusercontent.com/Lukestaz/market-watch/cae17235717912d60b4dbd3f4f11089ed17edb9f/scripts/agent-index.sh) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/scripts/agent-index.sh) |
| `src/ai.ts` | 158 | [@cae1723](https://raw.githubusercontent.com/Lukestaz/market-watch/cae17235717912d60b4dbd3f4f11089ed17edb9f/src/ai.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/ai.ts) |
| `src/alerts.ts` | 155 | [@cae1723](https://raw.githubusercontent.com/Lukestaz/market-watch/cae17235717912d60b4dbd3f4f11089ed17edb9f/src/alerts.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/alerts.ts) |
| `src/auction.ts` | 64 | [@cae1723](https://raw.githubusercontent.com/Lukestaz/market-watch/cae17235717912d60b4dbd3f4f11089ed17edb9f/src/auction.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/auction.ts) |
| `src/config.ts` | 33 | [@cae1723](https://raw.githubusercontent.com/Lukestaz/market-watch/cae17235717912d60b4dbd3f4f11089ed17edb9f/src/config.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/config.ts) |
| `src/index.ts` | 93 | [@cae1723](https://raw.githubusercontent.com/Lukestaz/market-watch/cae17235717912d60b4dbd3f4f11089ed17edb9f/src/index.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/index.ts) |
| `src/matching.ts` | 180 | [@cae1723](https://raw.githubusercontent.com/Lukestaz/market-watch/cae17235717912d60b4dbd3f4f11089ed17edb9f/src/matching.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/matching.ts) |
| `src/models.ts` | 87 | [@cae1723](https://raw.githubusercontent.com/Lukestaz/market-watch/cae17235717912d60b4dbd3f4f11089ed17edb9f/src/models.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/models.ts) |
| `src/normalise.ts` | 56 | [@cae1723](https://raw.githubusercontent.com/Lukestaz/market-watch/cae17235717912d60b4dbd3f4f11089ed17edb9f/src/normalise.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/normalise.ts) |
| `src/sites/base.ts` | 10 | [@cae1723](https://raw.githubusercontent.com/Lukestaz/market-watch/cae17235717912d60b4dbd3f4f11089ed17edb9f/src/sites/base.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/sites/base.ts) |
| `src/sites/cashconverters.ts` | 186 | [@cae1723](https://raw.githubusercontent.com/Lukestaz/market-watch/cae17235717912d60b4dbd3f4f11089ed17edb9f/src/sites/cashconverters.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/sites/cashconverters.ts) |
| `src/sites/dollardealers.ts` | 140 | [@cae1723](https://raw.githubusercontent.com/Lukestaz/market-watch/cae17235717912d60b4dbd3f4f11089ed17edb9f/src/sites/dollardealers.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/sites/dollardealers.ts) |
| `src/state.ts` | 106 | [@cae1723](https://raw.githubusercontent.com/Lukestaz/market-watch/cae17235717912d60b4dbd3f4f11089ed17edb9f/src/state.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/state.ts) |
| `src/ui.ts` | 575 | [@cae1723](https://raw.githubusercontent.com/Lukestaz/market-watch/cae17235717912d60b4dbd3f4f11089ed17edb9f/src/ui.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/ui.ts) |
| `sync-backend/DEPLOYMENT.md` | 29 | [@cae1723](https://raw.githubusercontent.com/Lukestaz/market-watch/cae17235717912d60b4dbd3f4f11089ed17edb9f/sync-backend/DEPLOYMENT.md) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/DEPLOYMENT.md) |
| `sync-backend/README.md` | 16 | [@cae1723](https://raw.githubusercontent.com/Lukestaz/market-watch/cae17235717912d60b4dbd3f4f11089ed17edb9f/sync-backend/README.md) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/README.md) |
| `sync-backend/migrations/0001.sql` | 6 | [@cae1723](https://raw.githubusercontent.com/Lukestaz/market-watch/cae17235717912d60b4dbd3f4f11089ed17edb9f/sync-backend/migrations/0001.sql) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/migrations/0001.sql) |
| `sync-backend/package-lock.json` | 1 | [@cae1723](https://raw.githubusercontent.com/Lukestaz/market-watch/cae17235717912d60b4dbd3f4f11089ed17edb9f/sync-backend/package-lock.json) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/package-lock.json) |
| `sync-backend/package.json` | 11 | [@cae1723](https://raw.githubusercontent.com/Lukestaz/market-watch/cae17235717912d60b4dbd3f4f11089ed17edb9f/sync-backend/package.json) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/package.json) |
| `sync-backend/public/index.html` | 132 | [@cae1723](https://raw.githubusercontent.com/Lukestaz/market-watch/cae17235717912d60b4dbd3f4f11089ed17edb9f/sync-backend/public/index.html) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/public/index.html) |
| `sync-backend/scripts/validate-config.mjs` | 38 | [@cae1723](https://raw.githubusercontent.com/Lukestaz/market-watch/cae17235717912d60b4dbd3f4f11089ed17edb9f/sync-backend/scripts/validate-config.mjs) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/scripts/validate-config.mjs) |
| `sync-backend/src/worker.js` | 78 | [@cae1723](https://raw.githubusercontent.com/Lukestaz/market-watch/cae17235717912d60b4dbd3f4f11089ed17edb9f/sync-backend/src/worker.js) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/src/worker.js) |
| `sync-backend/test/config.test.mjs` | 41 | [@cae1723](https://raw.githubusercontent.com/Lukestaz/market-watch/cae17235717912d60b4dbd3f4f11089ed17edb9f/sync-backend/test/config.test.mjs) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/test/config.test.mjs) |
| `sync-backend/test/worker-writes.test.mjs` | 212 | [@cae1723](https://raw.githubusercontent.com/Lukestaz/market-watch/cae17235717912d60b4dbd3f4f11089ed17edb9f/sync-backend/test/worker-writes.test.mjs) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/test/worker-writes.test.mjs) |
| `sync-backend/test/worker.test.mjs` | 55 | [@cae1723](https://raw.githubusercontent.com/Lukestaz/market-watch/cae17235717912d60b4dbd3f4f11089ed17edb9f/sync-backend/test/worker.test.mjs) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/test/worker.test.mjs) |
| `sync-backend/wrangler.jsonc` | 1 | [@cae1723](https://raw.githubusercontent.com/Lukestaz/market-watch/cae17235717912d60b4dbd3f4f11089ed17edb9f/sync-backend/wrangler.jsonc) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/wrangler.jsonc) |
| `tsconfig.json` | 14 | [@cae1723](https://raw.githubusercontent.com/Lukestaz/market-watch/cae17235717912d60b4dbd3f4f11089ed17edb9f/tsconfig.json) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/tsconfig.json) |
