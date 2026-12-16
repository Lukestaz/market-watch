# market-watch: assistant index

Source commit: `edfc1ae` · generated 2026-12-16T10:06:59Z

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
  "commit": "edfc1ae132ad8917d5737301589729654a8b45cb",
  "runUrl": "https://github.com/Lukestaz/market-watch/actions/runs/49770613218",
  "finishedAt": "2026-12-16T10:06:59.063Z"
}
```

## Source files

| File | Lines | Pinned | Latest |
|---|---|---|---|
| `.env.example` | 5 | [@edfc1ae](https://raw.githubusercontent.com/Lukestaz/market-watch/edfc1ae132ad8917d5737301589729654a8b45cb/.env.example) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/.env.example) |
| `.github/workflows/daily-watch.yml` | 171 | [@edfc1ae](https://raw.githubusercontent.com/Lukestaz/market-watch/edfc1ae132ad8917d5737301589729654a8b45cb/.github/workflows/daily-watch.yml) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/.github/workflows/daily-watch.yml) |
| `.github/workflows/sync-backend-tests.yml` | 49 | [@edfc1ae](https://raw.githubusercontent.com/Lukestaz/market-watch/edfc1ae132ad8917d5737301589729654a8b45cb/.github/workflows/sync-backend-tests.yml) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/.github/workflows/sync-backend-tests.yml) |
| `.gitignore` | 11 | [@edfc1ae](https://raw.githubusercontent.com/Lukestaz/market-watch/edfc1ae132ad8917d5737301589729654a8b45cb/.gitignore) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/.gitignore) |
| `README.md` | 149 | [@edfc1ae](https://raw.githubusercontent.com/Lukestaz/market-watch/edfc1ae132ad8917d5737301589729654a8b45cb/README.md) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/README.md) |
| `config/searches.drones.json` | 44 | [@edfc1ae](https://raw.githubusercontent.com/Lukestaz/market-watch/edfc1ae132ad8917d5737301589729654a8b45cb/config/searches.drones.json) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/config/searches.drones.json) |
| `config/searches.json` | 1484 | [@edfc1ae](https://raw.githubusercontent.com/Lukestaz/market-watch/edfc1ae132ad8917d5737301589729654a8b45cb/config/searches.json) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/config/searches.json) |
| `config/searches.smarthome.json` | 50 | [@edfc1ae](https://raw.githubusercontent.com/Lukestaz/market-watch/edfc1ae132ad8917d5737301589729654a8b45cb/config/searches.smarthome.json) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/config/searches.smarthome.json) |
| `config/sites.yaml` | 15 | [@edfc1ae](https://raw.githubusercontent.com/Lukestaz/market-watch/edfc1ae132ad8917d5737301589729654a8b45cb/config/sites.yaml) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/config/sites.yaml) |
| `package.json` | 23 | [@edfc1ae](https://raw.githubusercontent.com/Lukestaz/market-watch/edfc1ae132ad8917d5737301589729654a8b45cb/package.json) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/package.json) |
| `scripts/agent-index.sh` | 41 | [@edfc1ae](https://raw.githubusercontent.com/Lukestaz/market-watch/edfc1ae132ad8917d5737301589729654a8b45cb/scripts/agent-index.sh) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/scripts/agent-index.sh) |
| `src/ai.ts` | 418 | [@edfc1ae](https://raw.githubusercontent.com/Lukestaz/market-watch/edfc1ae132ad8917d5737301589729654a8b45cb/src/ai.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/ai.ts) |
| `src/alerts.ts` | 155 | [@edfc1ae](https://raw.githubusercontent.com/Lukestaz/market-watch/edfc1ae132ad8917d5737301589729654a8b45cb/src/alerts.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/alerts.ts) |
| `src/auction.ts` | 90 | [@edfc1ae](https://raw.githubusercontent.com/Lukestaz/market-watch/edfc1ae132ad8917d5737301589729654a8b45cb/src/auction.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/auction.ts) |
| `src/config.ts` | 42 | [@edfc1ae](https://raw.githubusercontent.com/Lukestaz/market-watch/edfc1ae132ad8917d5737301589729654a8b45cb/src/config.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/config.ts) |
| `src/index.ts` | 97 | [@edfc1ae](https://raw.githubusercontent.com/Lukestaz/market-watch/edfc1ae132ad8917d5737301589729654a8b45cb/src/index.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/index.ts) |
| `src/matching.ts` | 180 | [@edfc1ae](https://raw.githubusercontent.com/Lukestaz/market-watch/edfc1ae132ad8917d5737301589729654a8b45cb/src/matching.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/matching.ts) |
| `src/models.ts` | 87 | [@edfc1ae](https://raw.githubusercontent.com/Lukestaz/market-watch/edfc1ae132ad8917d5737301589729654a8b45cb/src/models.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/models.ts) |
| `src/normalise.ts` | 56 | [@edfc1ae](https://raw.githubusercontent.com/Lukestaz/market-watch/edfc1ae132ad8917d5737301589729654a8b45cb/src/normalise.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/normalise.ts) |
| `src/sites/base.ts` | 10 | [@edfc1ae](https://raw.githubusercontent.com/Lukestaz/market-watch/edfc1ae132ad8917d5737301589729654a8b45cb/src/sites/base.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/sites/base.ts) |
| `src/sites/cashconverters.ts` | 186 | [@edfc1ae](https://raw.githubusercontent.com/Lukestaz/market-watch/edfc1ae132ad8917d5737301589729654a8b45cb/src/sites/cashconverters.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/sites/cashconverters.ts) |
| `src/sites/dollardealers.ts` | 140 | [@edfc1ae](https://raw.githubusercontent.com/Lukestaz/market-watch/edfc1ae132ad8917d5737301589729654a8b45cb/src/sites/dollardealers.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/sites/dollardealers.ts) |
| `src/state.ts` | 106 | [@edfc1ae](https://raw.githubusercontent.com/Lukestaz/market-watch/edfc1ae132ad8917d5737301589729654a8b45cb/src/state.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/state.ts) |
| `src/ui.ts` | 590 | [@edfc1ae](https://raw.githubusercontent.com/Lukestaz/market-watch/edfc1ae132ad8917d5737301589729654a8b45cb/src/ui.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/ui.ts) |
| `sync-backend/DEPLOYMENT.md` | 29 | [@edfc1ae](https://raw.githubusercontent.com/Lukestaz/market-watch/edfc1ae132ad8917d5737301589729654a8b45cb/sync-backend/DEPLOYMENT.md) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/DEPLOYMENT.md) |
| `sync-backend/README.md` | 16 | [@edfc1ae](https://raw.githubusercontent.com/Lukestaz/market-watch/edfc1ae132ad8917d5737301589729654a8b45cb/sync-backend/README.md) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/README.md) |
| `sync-backend/migrations/0001.sql` | 6 | [@edfc1ae](https://raw.githubusercontent.com/Lukestaz/market-watch/edfc1ae132ad8917d5737301589729654a8b45cb/sync-backend/migrations/0001.sql) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/migrations/0001.sql) |
| `sync-backend/package-lock.json` | 1 | [@edfc1ae](https://raw.githubusercontent.com/Lukestaz/market-watch/edfc1ae132ad8917d5737301589729654a8b45cb/sync-backend/package-lock.json) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/package-lock.json) |
| `sync-backend/package.json` | 11 | [@edfc1ae](https://raw.githubusercontent.com/Lukestaz/market-watch/edfc1ae132ad8917d5737301589729654a8b45cb/sync-backend/package.json) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/package.json) |
| `sync-backend/public/index.html` | 164 | [@edfc1ae](https://raw.githubusercontent.com/Lukestaz/market-watch/edfc1ae132ad8917d5737301589729654a8b45cb/sync-backend/public/index.html) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/public/index.html) |
| `sync-backend/scripts/validate-config.mjs` | 38 | [@edfc1ae](https://raw.githubusercontent.com/Lukestaz/market-watch/edfc1ae132ad8917d5737301589729654a8b45cb/sync-backend/scripts/validate-config.mjs) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/scripts/validate-config.mjs) |
| `sync-backend/src/worker.js` | 78 | [@edfc1ae](https://raw.githubusercontent.com/Lukestaz/market-watch/edfc1ae132ad8917d5737301589729654a8b45cb/sync-backend/src/worker.js) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/src/worker.js) |
| `sync-backend/test/config.test.mjs` | 41 | [@edfc1ae](https://raw.githubusercontent.com/Lukestaz/market-watch/edfc1ae132ad8917d5737301589729654a8b45cb/sync-backend/test/config.test.mjs) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/test/config.test.mjs) |
| `sync-backend/test/worker-writes.test.mjs` | 212 | [@edfc1ae](https://raw.githubusercontent.com/Lukestaz/market-watch/edfc1ae132ad8917d5737301589729654a8b45cb/sync-backend/test/worker-writes.test.mjs) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/test/worker-writes.test.mjs) |
| `sync-backend/test/worker.test.mjs` | 55 | [@edfc1ae](https://raw.githubusercontent.com/Lukestaz/market-watch/edfc1ae132ad8917d5737301589729654a8b45cb/sync-backend/test/worker.test.mjs) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/test/worker.test.mjs) |
| `sync-backend/wrangler.jsonc` | 1 | [@edfc1ae](https://raw.githubusercontent.com/Lukestaz/market-watch/edfc1ae132ad8917d5737301589729654a8b45cb/sync-backend/wrangler.jsonc) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/wrangler.jsonc) |
| `tsconfig.json` | 14 | [@edfc1ae](https://raw.githubusercontent.com/Lukestaz/market-watch/edfc1ae132ad8917d5737301589729654a8b45cb/tsconfig.json) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/tsconfig.json) |
