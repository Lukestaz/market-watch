# market-watch: assistant index

Source commit: `40ef7b9` · generated 2026-12-03T20:31:15Z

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
  "commit": "40ef7b9736f1555dbbd03ccdedb25f5e04d5afbd",
  "runUrl": "https://github.com/Lukestaz/market-watch/actions/runs/47196228921",
  "finishedAt": "2026-12-03T20:31:15.089Z"
}
```

## Source files

| File | Lines | Pinned | Latest |
|---|---|---|---|
| `.env.example` | 5 | [@40ef7b9](https://raw.githubusercontent.com/Lukestaz/market-watch/40ef7b9736f1555dbbd03ccdedb25f5e04d5afbd/.env.example) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/.env.example) |
| `.github/workflows/daily-watch.yml` | 171 | [@40ef7b9](https://raw.githubusercontent.com/Lukestaz/market-watch/40ef7b9736f1555dbbd03ccdedb25f5e04d5afbd/.github/workflows/daily-watch.yml) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/.github/workflows/daily-watch.yml) |
| `.github/workflows/sync-backend-tests.yml` | 49 | [@40ef7b9](https://raw.githubusercontent.com/Lukestaz/market-watch/40ef7b9736f1555dbbd03ccdedb25f5e04d5afbd/.github/workflows/sync-backend-tests.yml) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/.github/workflows/sync-backend-tests.yml) |
| `.gitignore` | 11 | [@40ef7b9](https://raw.githubusercontent.com/Lukestaz/market-watch/40ef7b9736f1555dbbd03ccdedb25f5e04d5afbd/.gitignore) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/.gitignore) |
| `README.md` | 149 | [@40ef7b9](https://raw.githubusercontent.com/Lukestaz/market-watch/40ef7b9736f1555dbbd03ccdedb25f5e04d5afbd/README.md) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/README.md) |
| `config/searches.drones.json` | 44 | [@40ef7b9](https://raw.githubusercontent.com/Lukestaz/market-watch/40ef7b9736f1555dbbd03ccdedb25f5e04d5afbd/config/searches.drones.json) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/config/searches.drones.json) |
| `config/searches.json` | 1484 | [@40ef7b9](https://raw.githubusercontent.com/Lukestaz/market-watch/40ef7b9736f1555dbbd03ccdedb25f5e04d5afbd/config/searches.json) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/config/searches.json) |
| `config/sites.yaml` | 15 | [@40ef7b9](https://raw.githubusercontent.com/Lukestaz/market-watch/40ef7b9736f1555dbbd03ccdedb25f5e04d5afbd/config/sites.yaml) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/config/sites.yaml) |
| `package.json` | 23 | [@40ef7b9](https://raw.githubusercontent.com/Lukestaz/market-watch/40ef7b9736f1555dbbd03ccdedb25f5e04d5afbd/package.json) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/package.json) |
| `scripts/agent-index.sh` | 41 | [@40ef7b9](https://raw.githubusercontent.com/Lukestaz/market-watch/40ef7b9736f1555dbbd03ccdedb25f5e04d5afbd/scripts/agent-index.sh) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/scripts/agent-index.sh) |
| `src/ai.ts` | 158 | [@40ef7b9](https://raw.githubusercontent.com/Lukestaz/market-watch/40ef7b9736f1555dbbd03ccdedb25f5e04d5afbd/src/ai.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/ai.ts) |
| `src/alerts.ts` | 155 | [@40ef7b9](https://raw.githubusercontent.com/Lukestaz/market-watch/40ef7b9736f1555dbbd03ccdedb25f5e04d5afbd/src/alerts.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/alerts.ts) |
| `src/auction.ts` | 64 | [@40ef7b9](https://raw.githubusercontent.com/Lukestaz/market-watch/40ef7b9736f1555dbbd03ccdedb25f5e04d5afbd/src/auction.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/auction.ts) |
| `src/config.ts` | 33 | [@40ef7b9](https://raw.githubusercontent.com/Lukestaz/market-watch/40ef7b9736f1555dbbd03ccdedb25f5e04d5afbd/src/config.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/config.ts) |
| `src/index.ts` | 93 | [@40ef7b9](https://raw.githubusercontent.com/Lukestaz/market-watch/40ef7b9736f1555dbbd03ccdedb25f5e04d5afbd/src/index.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/index.ts) |
| `src/matching.ts` | 180 | [@40ef7b9](https://raw.githubusercontent.com/Lukestaz/market-watch/40ef7b9736f1555dbbd03ccdedb25f5e04d5afbd/src/matching.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/matching.ts) |
| `src/models.ts` | 87 | [@40ef7b9](https://raw.githubusercontent.com/Lukestaz/market-watch/40ef7b9736f1555dbbd03ccdedb25f5e04d5afbd/src/models.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/models.ts) |
| `src/normalise.ts` | 56 | [@40ef7b9](https://raw.githubusercontent.com/Lukestaz/market-watch/40ef7b9736f1555dbbd03ccdedb25f5e04d5afbd/src/normalise.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/normalise.ts) |
| `src/sites/base.ts` | 10 | [@40ef7b9](https://raw.githubusercontent.com/Lukestaz/market-watch/40ef7b9736f1555dbbd03ccdedb25f5e04d5afbd/src/sites/base.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/sites/base.ts) |
| `src/sites/cashconverters.ts` | 186 | [@40ef7b9](https://raw.githubusercontent.com/Lukestaz/market-watch/40ef7b9736f1555dbbd03ccdedb25f5e04d5afbd/src/sites/cashconverters.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/sites/cashconverters.ts) |
| `src/sites/dollardealers.ts` | 140 | [@40ef7b9](https://raw.githubusercontent.com/Lukestaz/market-watch/40ef7b9736f1555dbbd03ccdedb25f5e04d5afbd/src/sites/dollardealers.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/sites/dollardealers.ts) |
| `src/state.ts` | 106 | [@40ef7b9](https://raw.githubusercontent.com/Lukestaz/market-watch/40ef7b9736f1555dbbd03ccdedb25f5e04d5afbd/src/state.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/state.ts) |
| `src/ui.ts` | 575 | [@40ef7b9](https://raw.githubusercontent.com/Lukestaz/market-watch/40ef7b9736f1555dbbd03ccdedb25f5e04d5afbd/src/ui.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/ui.ts) |
| `sync-backend/DEPLOYMENT.md` | 29 | [@40ef7b9](https://raw.githubusercontent.com/Lukestaz/market-watch/40ef7b9736f1555dbbd03ccdedb25f5e04d5afbd/sync-backend/DEPLOYMENT.md) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/DEPLOYMENT.md) |
| `sync-backend/README.md` | 16 | [@40ef7b9](https://raw.githubusercontent.com/Lukestaz/market-watch/40ef7b9736f1555dbbd03ccdedb25f5e04d5afbd/sync-backend/README.md) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/README.md) |
| `sync-backend/migrations/0001.sql` | 6 | [@40ef7b9](https://raw.githubusercontent.com/Lukestaz/market-watch/40ef7b9736f1555dbbd03ccdedb25f5e04d5afbd/sync-backend/migrations/0001.sql) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/migrations/0001.sql) |
| `sync-backend/package-lock.json` | 1 | [@40ef7b9](https://raw.githubusercontent.com/Lukestaz/market-watch/40ef7b9736f1555dbbd03ccdedb25f5e04d5afbd/sync-backend/package-lock.json) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/package-lock.json) |
| `sync-backend/package.json` | 11 | [@40ef7b9](https://raw.githubusercontent.com/Lukestaz/market-watch/40ef7b9736f1555dbbd03ccdedb25f5e04d5afbd/sync-backend/package.json) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/package.json) |
| `sync-backend/public/index.html` | 132 | [@40ef7b9](https://raw.githubusercontent.com/Lukestaz/market-watch/40ef7b9736f1555dbbd03ccdedb25f5e04d5afbd/sync-backend/public/index.html) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/public/index.html) |
| `sync-backend/scripts/validate-config.mjs` | 38 | [@40ef7b9](https://raw.githubusercontent.com/Lukestaz/market-watch/40ef7b9736f1555dbbd03ccdedb25f5e04d5afbd/sync-backend/scripts/validate-config.mjs) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/scripts/validate-config.mjs) |
| `sync-backend/src/worker.js` | 78 | [@40ef7b9](https://raw.githubusercontent.com/Lukestaz/market-watch/40ef7b9736f1555dbbd03ccdedb25f5e04d5afbd/sync-backend/src/worker.js) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/src/worker.js) |
| `sync-backend/test/config.test.mjs` | 41 | [@40ef7b9](https://raw.githubusercontent.com/Lukestaz/market-watch/40ef7b9736f1555dbbd03ccdedb25f5e04d5afbd/sync-backend/test/config.test.mjs) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/test/config.test.mjs) |
| `sync-backend/test/worker-writes.test.mjs` | 212 | [@40ef7b9](https://raw.githubusercontent.com/Lukestaz/market-watch/40ef7b9736f1555dbbd03ccdedb25f5e04d5afbd/sync-backend/test/worker-writes.test.mjs) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/test/worker-writes.test.mjs) |
| `sync-backend/test/worker.test.mjs` | 55 | [@40ef7b9](https://raw.githubusercontent.com/Lukestaz/market-watch/40ef7b9736f1555dbbd03ccdedb25f5e04d5afbd/sync-backend/test/worker.test.mjs) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/test/worker.test.mjs) |
| `sync-backend/wrangler.jsonc` | 1 | [@40ef7b9](https://raw.githubusercontent.com/Lukestaz/market-watch/40ef7b9736f1555dbbd03ccdedb25f5e04d5afbd/sync-backend/wrangler.jsonc) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/wrangler.jsonc) |
| `tsconfig.json` | 14 | [@40ef7b9](https://raw.githubusercontent.com/Lukestaz/market-watch/40ef7b9736f1555dbbd03ccdedb25f5e04d5afbd/tsconfig.json) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/tsconfig.json) |
