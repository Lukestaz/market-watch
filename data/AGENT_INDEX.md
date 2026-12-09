# market-watch: assistant index

Source commit: `c5e29d6` · generated 2026-12-09T05:21:30Z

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
  "commit": "c5e29d69ad9b931d751b57f333cd1898925519ef",
  "runUrl": "https://github.com/Lukestaz/market-watch/actions/runs/48234980722",
  "finishedAt": "2026-12-09T05:21:30.965Z"
}
```

## Source files

| File | Lines | Pinned | Latest |
|---|---|---|---|
| `.env.example` | 5 | [@c5e29d6](https://raw.githubusercontent.com/Lukestaz/market-watch/c5e29d69ad9b931d751b57f333cd1898925519ef/.env.example) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/.env.example) |
| `.github/workflows/daily-watch.yml` | 171 | [@c5e29d6](https://raw.githubusercontent.com/Lukestaz/market-watch/c5e29d69ad9b931d751b57f333cd1898925519ef/.github/workflows/daily-watch.yml) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/.github/workflows/daily-watch.yml) |
| `.github/workflows/sync-backend-tests.yml` | 49 | [@c5e29d6](https://raw.githubusercontent.com/Lukestaz/market-watch/c5e29d69ad9b931d751b57f333cd1898925519ef/.github/workflows/sync-backend-tests.yml) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/.github/workflows/sync-backend-tests.yml) |
| `.gitignore` | 11 | [@c5e29d6](https://raw.githubusercontent.com/Lukestaz/market-watch/c5e29d69ad9b931d751b57f333cd1898925519ef/.gitignore) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/.gitignore) |
| `README.md` | 149 | [@c5e29d6](https://raw.githubusercontent.com/Lukestaz/market-watch/c5e29d69ad9b931d751b57f333cd1898925519ef/README.md) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/README.md) |
| `config/searches.drones.json` | 44 | [@c5e29d6](https://raw.githubusercontent.com/Lukestaz/market-watch/c5e29d69ad9b931d751b57f333cd1898925519ef/config/searches.drones.json) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/config/searches.drones.json) |
| `config/searches.json` | 1484 | [@c5e29d6](https://raw.githubusercontent.com/Lukestaz/market-watch/c5e29d69ad9b931d751b57f333cd1898925519ef/config/searches.json) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/config/searches.json) |
| `config/searches.smarthome.json` | 26 | [@c5e29d6](https://raw.githubusercontent.com/Lukestaz/market-watch/c5e29d69ad9b931d751b57f333cd1898925519ef/config/searches.smarthome.json) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/config/searches.smarthome.json) |
| `config/sites.yaml` | 15 | [@c5e29d6](https://raw.githubusercontent.com/Lukestaz/market-watch/c5e29d69ad9b931d751b57f333cd1898925519ef/config/sites.yaml) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/config/sites.yaml) |
| `package.json` | 23 | [@c5e29d6](https://raw.githubusercontent.com/Lukestaz/market-watch/c5e29d69ad9b931d751b57f333cd1898925519ef/package.json) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/package.json) |
| `scripts/agent-index.sh` | 41 | [@c5e29d6](https://raw.githubusercontent.com/Lukestaz/market-watch/c5e29d69ad9b931d751b57f333cd1898925519ef/scripts/agent-index.sh) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/scripts/agent-index.sh) |
| `src/ai.ts` | 418 | [@c5e29d6](https://raw.githubusercontent.com/Lukestaz/market-watch/c5e29d69ad9b931d751b57f333cd1898925519ef/src/ai.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/ai.ts) |
| `src/alerts.ts` | 155 | [@c5e29d6](https://raw.githubusercontent.com/Lukestaz/market-watch/c5e29d69ad9b931d751b57f333cd1898925519ef/src/alerts.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/alerts.ts) |
| `src/auction.ts` | 90 | [@c5e29d6](https://raw.githubusercontent.com/Lukestaz/market-watch/c5e29d69ad9b931d751b57f333cd1898925519ef/src/auction.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/auction.ts) |
| `src/config.ts` | 42 | [@c5e29d6](https://raw.githubusercontent.com/Lukestaz/market-watch/c5e29d69ad9b931d751b57f333cd1898925519ef/src/config.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/config.ts) |
| `src/index.ts` | 97 | [@c5e29d6](https://raw.githubusercontent.com/Lukestaz/market-watch/c5e29d69ad9b931d751b57f333cd1898925519ef/src/index.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/index.ts) |
| `src/matching.ts` | 180 | [@c5e29d6](https://raw.githubusercontent.com/Lukestaz/market-watch/c5e29d69ad9b931d751b57f333cd1898925519ef/src/matching.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/matching.ts) |
| `src/models.ts` | 87 | [@c5e29d6](https://raw.githubusercontent.com/Lukestaz/market-watch/c5e29d69ad9b931d751b57f333cd1898925519ef/src/models.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/models.ts) |
| `src/normalise.ts` | 56 | [@c5e29d6](https://raw.githubusercontent.com/Lukestaz/market-watch/c5e29d69ad9b931d751b57f333cd1898925519ef/src/normalise.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/normalise.ts) |
| `src/sites/base.ts` | 10 | [@c5e29d6](https://raw.githubusercontent.com/Lukestaz/market-watch/c5e29d69ad9b931d751b57f333cd1898925519ef/src/sites/base.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/sites/base.ts) |
| `src/sites/cashconverters.ts` | 186 | [@c5e29d6](https://raw.githubusercontent.com/Lukestaz/market-watch/c5e29d69ad9b931d751b57f333cd1898925519ef/src/sites/cashconverters.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/sites/cashconverters.ts) |
| `src/sites/dollardealers.ts` | 140 | [@c5e29d6](https://raw.githubusercontent.com/Lukestaz/market-watch/c5e29d69ad9b931d751b57f333cd1898925519ef/src/sites/dollardealers.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/sites/dollardealers.ts) |
| `src/state.ts` | 106 | [@c5e29d6](https://raw.githubusercontent.com/Lukestaz/market-watch/c5e29d69ad9b931d751b57f333cd1898925519ef/src/state.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/state.ts) |
| `src/ui.ts` | 590 | [@c5e29d6](https://raw.githubusercontent.com/Lukestaz/market-watch/c5e29d69ad9b931d751b57f333cd1898925519ef/src/ui.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/ui.ts) |
| `sync-backend/DEPLOYMENT.md` | 29 | [@c5e29d6](https://raw.githubusercontent.com/Lukestaz/market-watch/c5e29d69ad9b931d751b57f333cd1898925519ef/sync-backend/DEPLOYMENT.md) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/DEPLOYMENT.md) |
| `sync-backend/README.md` | 16 | [@c5e29d6](https://raw.githubusercontent.com/Lukestaz/market-watch/c5e29d69ad9b931d751b57f333cd1898925519ef/sync-backend/README.md) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/README.md) |
| `sync-backend/migrations/0001.sql` | 6 | [@c5e29d6](https://raw.githubusercontent.com/Lukestaz/market-watch/c5e29d69ad9b931d751b57f333cd1898925519ef/sync-backend/migrations/0001.sql) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/migrations/0001.sql) |
| `sync-backend/package-lock.json` | 1 | [@c5e29d6](https://raw.githubusercontent.com/Lukestaz/market-watch/c5e29d69ad9b931d751b57f333cd1898925519ef/sync-backend/package-lock.json) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/package-lock.json) |
| `sync-backend/package.json` | 11 | [@c5e29d6](https://raw.githubusercontent.com/Lukestaz/market-watch/c5e29d69ad9b931d751b57f333cd1898925519ef/sync-backend/package.json) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/package.json) |
| `sync-backend/public/index.html` | 164 | [@c5e29d6](https://raw.githubusercontent.com/Lukestaz/market-watch/c5e29d69ad9b931d751b57f333cd1898925519ef/sync-backend/public/index.html) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/public/index.html) |
| `sync-backend/scripts/validate-config.mjs` | 38 | [@c5e29d6](https://raw.githubusercontent.com/Lukestaz/market-watch/c5e29d69ad9b931d751b57f333cd1898925519ef/sync-backend/scripts/validate-config.mjs) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/scripts/validate-config.mjs) |
| `sync-backend/src/worker.js` | 78 | [@c5e29d6](https://raw.githubusercontent.com/Lukestaz/market-watch/c5e29d69ad9b931d751b57f333cd1898925519ef/sync-backend/src/worker.js) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/src/worker.js) |
| `sync-backend/test/config.test.mjs` | 41 | [@c5e29d6](https://raw.githubusercontent.com/Lukestaz/market-watch/c5e29d69ad9b931d751b57f333cd1898925519ef/sync-backend/test/config.test.mjs) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/test/config.test.mjs) |
| `sync-backend/test/worker-writes.test.mjs` | 212 | [@c5e29d6](https://raw.githubusercontent.com/Lukestaz/market-watch/c5e29d69ad9b931d751b57f333cd1898925519ef/sync-backend/test/worker-writes.test.mjs) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/test/worker-writes.test.mjs) |
| `sync-backend/test/worker.test.mjs` | 55 | [@c5e29d6](https://raw.githubusercontent.com/Lukestaz/market-watch/c5e29d69ad9b931d751b57f333cd1898925519ef/sync-backend/test/worker.test.mjs) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/test/worker.test.mjs) |
| `sync-backend/wrangler.jsonc` | 1 | [@c5e29d6](https://raw.githubusercontent.com/Lukestaz/market-watch/c5e29d69ad9b931d751b57f333cd1898925519ef/sync-backend/wrangler.jsonc) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/wrangler.jsonc) |
| `tsconfig.json` | 14 | [@c5e29d6](https://raw.githubusercontent.com/Lukestaz/market-watch/c5e29d69ad9b931d751b57f333cd1898925519ef/tsconfig.json) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/tsconfig.json) |
