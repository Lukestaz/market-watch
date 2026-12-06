# market-watch: assistant index

Source commit: `64f47e0` · generated 2026-12-06T16:58:34Z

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
    "pipeline"
  ],
  "steps": {
    "setup": "success",
    "install": "success",
    "typecheck": "success",
    "pipeline": "cancelled"
  },
  "commit": "64f47e08e6c6f0fd8bce0236d91578aec2af522c",
  "runUrl": "https://github.com/Lukestaz/market-watch/actions/runs/47674252256",
  "finishedAt": "2026-12-06T16:58:34.368Z"
}
```

## Source files

| File | Lines | Pinned | Latest |
|---|---|---|---|
| `.env.example` | 5 | [@64f47e0](https://raw.githubusercontent.com/Lukestaz/market-watch/64f47e08e6c6f0fd8bce0236d91578aec2af522c/.env.example) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/.env.example) |
| `.github/workflows/daily-watch.yml` | 171 | [@64f47e0](https://raw.githubusercontent.com/Lukestaz/market-watch/64f47e08e6c6f0fd8bce0236d91578aec2af522c/.github/workflows/daily-watch.yml) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/.github/workflows/daily-watch.yml) |
| `.github/workflows/sync-backend-tests.yml` | 49 | [@64f47e0](https://raw.githubusercontent.com/Lukestaz/market-watch/64f47e08e6c6f0fd8bce0236d91578aec2af522c/.github/workflows/sync-backend-tests.yml) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/.github/workflows/sync-backend-tests.yml) |
| `.gitignore` | 11 | [@64f47e0](https://raw.githubusercontent.com/Lukestaz/market-watch/64f47e08e6c6f0fd8bce0236d91578aec2af522c/.gitignore) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/.gitignore) |
| `README.md` | 149 | [@64f47e0](https://raw.githubusercontent.com/Lukestaz/market-watch/64f47e08e6c6f0fd8bce0236d91578aec2af522c/README.md) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/README.md) |
| `config/searches.drones.json` | 44 | [@64f47e0](https://raw.githubusercontent.com/Lukestaz/market-watch/64f47e08e6c6f0fd8bce0236d91578aec2af522c/config/searches.drones.json) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/config/searches.drones.json) |
| `config/searches.json` | 1484 | [@64f47e0](https://raw.githubusercontent.com/Lukestaz/market-watch/64f47e08e6c6f0fd8bce0236d91578aec2af522c/config/searches.json) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/config/searches.json) |
| `config/searches.smarthome.json` | 26 | [@64f47e0](https://raw.githubusercontent.com/Lukestaz/market-watch/64f47e08e6c6f0fd8bce0236d91578aec2af522c/config/searches.smarthome.json) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/config/searches.smarthome.json) |
| `config/sites.yaml` | 15 | [@64f47e0](https://raw.githubusercontent.com/Lukestaz/market-watch/64f47e08e6c6f0fd8bce0236d91578aec2af522c/config/sites.yaml) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/config/sites.yaml) |
| `package.json` | 23 | [@64f47e0](https://raw.githubusercontent.com/Lukestaz/market-watch/64f47e08e6c6f0fd8bce0236d91578aec2af522c/package.json) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/package.json) |
| `scripts/agent-index.sh` | 41 | [@64f47e0](https://raw.githubusercontent.com/Lukestaz/market-watch/64f47e08e6c6f0fd8bce0236d91578aec2af522c/scripts/agent-index.sh) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/scripts/agent-index.sh) |
| `src/ai.ts` | 158 | [@64f47e0](https://raw.githubusercontent.com/Lukestaz/market-watch/64f47e08e6c6f0fd8bce0236d91578aec2af522c/src/ai.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/ai.ts) |
| `src/alerts.ts` | 155 | [@64f47e0](https://raw.githubusercontent.com/Lukestaz/market-watch/64f47e08e6c6f0fd8bce0236d91578aec2af522c/src/alerts.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/alerts.ts) |
| `src/auction.ts` | 64 | [@64f47e0](https://raw.githubusercontent.com/Lukestaz/market-watch/64f47e08e6c6f0fd8bce0236d91578aec2af522c/src/auction.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/auction.ts) |
| `src/config.ts` | 42 | [@64f47e0](https://raw.githubusercontent.com/Lukestaz/market-watch/64f47e08e6c6f0fd8bce0236d91578aec2af522c/src/config.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/config.ts) |
| `src/index.ts` | 93 | [@64f47e0](https://raw.githubusercontent.com/Lukestaz/market-watch/64f47e08e6c6f0fd8bce0236d91578aec2af522c/src/index.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/index.ts) |
| `src/matching.ts` | 180 | [@64f47e0](https://raw.githubusercontent.com/Lukestaz/market-watch/64f47e08e6c6f0fd8bce0236d91578aec2af522c/src/matching.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/matching.ts) |
| `src/models.ts` | 87 | [@64f47e0](https://raw.githubusercontent.com/Lukestaz/market-watch/64f47e08e6c6f0fd8bce0236d91578aec2af522c/src/models.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/models.ts) |
| `src/normalise.ts` | 56 | [@64f47e0](https://raw.githubusercontent.com/Lukestaz/market-watch/64f47e08e6c6f0fd8bce0236d91578aec2af522c/src/normalise.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/normalise.ts) |
| `src/sites/base.ts` | 10 | [@64f47e0](https://raw.githubusercontent.com/Lukestaz/market-watch/64f47e08e6c6f0fd8bce0236d91578aec2af522c/src/sites/base.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/sites/base.ts) |
| `src/sites/cashconverters.ts` | 186 | [@64f47e0](https://raw.githubusercontent.com/Lukestaz/market-watch/64f47e08e6c6f0fd8bce0236d91578aec2af522c/src/sites/cashconverters.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/sites/cashconverters.ts) |
| `src/sites/dollardealers.ts` | 140 | [@64f47e0](https://raw.githubusercontent.com/Lukestaz/market-watch/64f47e08e6c6f0fd8bce0236d91578aec2af522c/src/sites/dollardealers.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/sites/dollardealers.ts) |
| `src/state.ts` | 106 | [@64f47e0](https://raw.githubusercontent.com/Lukestaz/market-watch/64f47e08e6c6f0fd8bce0236d91578aec2af522c/src/state.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/state.ts) |
| `src/ui.ts` | 575 | [@64f47e0](https://raw.githubusercontent.com/Lukestaz/market-watch/64f47e08e6c6f0fd8bce0236d91578aec2af522c/src/ui.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/ui.ts) |
| `sync-backend/DEPLOYMENT.md` | 29 | [@64f47e0](https://raw.githubusercontent.com/Lukestaz/market-watch/64f47e08e6c6f0fd8bce0236d91578aec2af522c/sync-backend/DEPLOYMENT.md) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/DEPLOYMENT.md) |
| `sync-backend/README.md` | 16 | [@64f47e0](https://raw.githubusercontent.com/Lukestaz/market-watch/64f47e08e6c6f0fd8bce0236d91578aec2af522c/sync-backend/README.md) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/README.md) |
| `sync-backend/migrations/0001.sql` | 6 | [@64f47e0](https://raw.githubusercontent.com/Lukestaz/market-watch/64f47e08e6c6f0fd8bce0236d91578aec2af522c/sync-backend/migrations/0001.sql) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/migrations/0001.sql) |
| `sync-backend/package-lock.json` | 1 | [@64f47e0](https://raw.githubusercontent.com/Lukestaz/market-watch/64f47e08e6c6f0fd8bce0236d91578aec2af522c/sync-backend/package-lock.json) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/package-lock.json) |
| `sync-backend/package.json` | 11 | [@64f47e0](https://raw.githubusercontent.com/Lukestaz/market-watch/64f47e08e6c6f0fd8bce0236d91578aec2af522c/sync-backend/package.json) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/package.json) |
| `sync-backend/public/index.html` | 132 | [@64f47e0](https://raw.githubusercontent.com/Lukestaz/market-watch/64f47e08e6c6f0fd8bce0236d91578aec2af522c/sync-backend/public/index.html) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/public/index.html) |
| `sync-backend/scripts/validate-config.mjs` | 38 | [@64f47e0](https://raw.githubusercontent.com/Lukestaz/market-watch/64f47e08e6c6f0fd8bce0236d91578aec2af522c/sync-backend/scripts/validate-config.mjs) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/scripts/validate-config.mjs) |
| `sync-backend/src/worker.js` | 78 | [@64f47e0](https://raw.githubusercontent.com/Lukestaz/market-watch/64f47e08e6c6f0fd8bce0236d91578aec2af522c/sync-backend/src/worker.js) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/src/worker.js) |
| `sync-backend/test/config.test.mjs` | 41 | [@64f47e0](https://raw.githubusercontent.com/Lukestaz/market-watch/64f47e08e6c6f0fd8bce0236d91578aec2af522c/sync-backend/test/config.test.mjs) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/test/config.test.mjs) |
| `sync-backend/test/worker-writes.test.mjs` | 212 | [@64f47e0](https://raw.githubusercontent.com/Lukestaz/market-watch/64f47e08e6c6f0fd8bce0236d91578aec2af522c/sync-backend/test/worker-writes.test.mjs) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/test/worker-writes.test.mjs) |
| `sync-backend/test/worker.test.mjs` | 55 | [@64f47e0](https://raw.githubusercontent.com/Lukestaz/market-watch/64f47e08e6c6f0fd8bce0236d91578aec2af522c/sync-backend/test/worker.test.mjs) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/test/worker.test.mjs) |
| `sync-backend/wrangler.jsonc` | 1 | [@64f47e0](https://raw.githubusercontent.com/Lukestaz/market-watch/64f47e08e6c6f0fd8bce0236d91578aec2af522c/sync-backend/wrangler.jsonc) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/wrangler.jsonc) |
| `tsconfig.json` | 14 | [@64f47e0](https://raw.githubusercontent.com/Lukestaz/market-watch/64f47e08e6c6f0fd8bce0236d91578aec2af522c/tsconfig.json) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/tsconfig.json) |
