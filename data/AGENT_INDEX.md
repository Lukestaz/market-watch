# market-watch: assistant index

Source commit: `f29cc42` · generated 2026-12-23T09:49:58Z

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
  "commit": "f29cc42b29d0d41789df7a06825e45e30a5832dd",
  "runUrl": "https://github.com/Lukestaz/market-watch/actions/runs/51301325710",
  "finishedAt": "2026-12-23T09:49:58.037Z"
}
```

## Source files

| File | Lines | Pinned | Latest |
|---|---|---|---|
| `.env.example` | 5 | [@f29cc42](https://raw.githubusercontent.com/Lukestaz/market-watch/f29cc42b29d0d41789df7a06825e45e30a5832dd/.env.example) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/.env.example) |
| `.github/workflows/daily-watch.yml` | 171 | [@f29cc42](https://raw.githubusercontent.com/Lukestaz/market-watch/f29cc42b29d0d41789df7a06825e45e30a5832dd/.github/workflows/daily-watch.yml) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/.github/workflows/daily-watch.yml) |
| `.github/workflows/sync-backend-tests.yml` | 49 | [@f29cc42](https://raw.githubusercontent.com/Lukestaz/market-watch/f29cc42b29d0d41789df7a06825e45e30a5832dd/.github/workflows/sync-backend-tests.yml) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/.github/workflows/sync-backend-tests.yml) |
| `.gitignore` | 11 | [@f29cc42](https://raw.githubusercontent.com/Lukestaz/market-watch/f29cc42b29d0d41789df7a06825e45e30a5832dd/.gitignore) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/.gitignore) |
| `README.md` | 149 | [@f29cc42](https://raw.githubusercontent.com/Lukestaz/market-watch/f29cc42b29d0d41789df7a06825e45e30a5832dd/README.md) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/README.md) |
| `config/searches.drones.json` | 44 | [@f29cc42](https://raw.githubusercontent.com/Lukestaz/market-watch/f29cc42b29d0d41789df7a06825e45e30a5832dd/config/searches.drones.json) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/config/searches.drones.json) |
| `config/searches.json` | 1484 | [@f29cc42](https://raw.githubusercontent.com/Lukestaz/market-watch/f29cc42b29d0d41789df7a06825e45e30a5832dd/config/searches.json) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/config/searches.json) |
| `config/searches.smarthome.json` | 50 | [@f29cc42](https://raw.githubusercontent.com/Lukestaz/market-watch/f29cc42b29d0d41789df7a06825e45e30a5832dd/config/searches.smarthome.json) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/config/searches.smarthome.json) |
| `config/sites.yaml` | 15 | [@f29cc42](https://raw.githubusercontent.com/Lukestaz/market-watch/f29cc42b29d0d41789df7a06825e45e30a5832dd/config/sites.yaml) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/config/sites.yaml) |
| `package.json` | 23 | [@f29cc42](https://raw.githubusercontent.com/Lukestaz/market-watch/f29cc42b29d0d41789df7a06825e45e30a5832dd/package.json) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/package.json) |
| `scripts/agent-index.sh` | 41 | [@f29cc42](https://raw.githubusercontent.com/Lukestaz/market-watch/f29cc42b29d0d41789df7a06825e45e30a5832dd/scripts/agent-index.sh) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/scripts/agent-index.sh) |
| `src/ai.ts` | 418 | [@f29cc42](https://raw.githubusercontent.com/Lukestaz/market-watch/f29cc42b29d0d41789df7a06825e45e30a5832dd/src/ai.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/ai.ts) |
| `src/alerts.ts` | 155 | [@f29cc42](https://raw.githubusercontent.com/Lukestaz/market-watch/f29cc42b29d0d41789df7a06825e45e30a5832dd/src/alerts.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/alerts.ts) |
| `src/auction.ts` | 90 | [@f29cc42](https://raw.githubusercontent.com/Lukestaz/market-watch/f29cc42b29d0d41789df7a06825e45e30a5832dd/src/auction.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/auction.ts) |
| `src/config.ts` | 42 | [@f29cc42](https://raw.githubusercontent.com/Lukestaz/market-watch/f29cc42b29d0d41789df7a06825e45e30a5832dd/src/config.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/config.ts) |
| `src/index.ts` | 97 | [@f29cc42](https://raw.githubusercontent.com/Lukestaz/market-watch/f29cc42b29d0d41789df7a06825e45e30a5832dd/src/index.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/index.ts) |
| `src/matching.ts` | 180 | [@f29cc42](https://raw.githubusercontent.com/Lukestaz/market-watch/f29cc42b29d0d41789df7a06825e45e30a5832dd/src/matching.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/matching.ts) |
| `src/models.ts` | 87 | [@f29cc42](https://raw.githubusercontent.com/Lukestaz/market-watch/f29cc42b29d0d41789df7a06825e45e30a5832dd/src/models.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/models.ts) |
| `src/normalise.ts` | 56 | [@f29cc42](https://raw.githubusercontent.com/Lukestaz/market-watch/f29cc42b29d0d41789df7a06825e45e30a5832dd/src/normalise.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/normalise.ts) |
| `src/sites/base.ts` | 10 | [@f29cc42](https://raw.githubusercontent.com/Lukestaz/market-watch/f29cc42b29d0d41789df7a06825e45e30a5832dd/src/sites/base.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/sites/base.ts) |
| `src/sites/cashconverters.ts` | 186 | [@f29cc42](https://raw.githubusercontent.com/Lukestaz/market-watch/f29cc42b29d0d41789df7a06825e45e30a5832dd/src/sites/cashconverters.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/sites/cashconverters.ts) |
| `src/sites/dollardealers.ts` | 140 | [@f29cc42](https://raw.githubusercontent.com/Lukestaz/market-watch/f29cc42b29d0d41789df7a06825e45e30a5832dd/src/sites/dollardealers.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/sites/dollardealers.ts) |
| `src/state.ts` | 106 | [@f29cc42](https://raw.githubusercontent.com/Lukestaz/market-watch/f29cc42b29d0d41789df7a06825e45e30a5832dd/src/state.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/state.ts) |
| `src/ui.ts` | 590 | [@f29cc42](https://raw.githubusercontent.com/Lukestaz/market-watch/f29cc42b29d0d41789df7a06825e45e30a5832dd/src/ui.ts) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/src/ui.ts) |
| `sync-backend/DEPLOYMENT.md` | 29 | [@f29cc42](https://raw.githubusercontent.com/Lukestaz/market-watch/f29cc42b29d0d41789df7a06825e45e30a5832dd/sync-backend/DEPLOYMENT.md) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/DEPLOYMENT.md) |
| `sync-backend/README.md` | 16 | [@f29cc42](https://raw.githubusercontent.com/Lukestaz/market-watch/f29cc42b29d0d41789df7a06825e45e30a5832dd/sync-backend/README.md) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/README.md) |
| `sync-backend/migrations/0001.sql` | 6 | [@f29cc42](https://raw.githubusercontent.com/Lukestaz/market-watch/f29cc42b29d0d41789df7a06825e45e30a5832dd/sync-backend/migrations/0001.sql) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/migrations/0001.sql) |
| `sync-backend/package-lock.json` | 1 | [@f29cc42](https://raw.githubusercontent.com/Lukestaz/market-watch/f29cc42b29d0d41789df7a06825e45e30a5832dd/sync-backend/package-lock.json) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/package-lock.json) |
| `sync-backend/package.json` | 11 | [@f29cc42](https://raw.githubusercontent.com/Lukestaz/market-watch/f29cc42b29d0d41789df7a06825e45e30a5832dd/sync-backend/package.json) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/package.json) |
| `sync-backend/public/index.html` | 164 | [@f29cc42](https://raw.githubusercontent.com/Lukestaz/market-watch/f29cc42b29d0d41789df7a06825e45e30a5832dd/sync-backend/public/index.html) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/public/index.html) |
| `sync-backend/scripts/validate-config.mjs` | 38 | [@f29cc42](https://raw.githubusercontent.com/Lukestaz/market-watch/f29cc42b29d0d41789df7a06825e45e30a5832dd/sync-backend/scripts/validate-config.mjs) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/scripts/validate-config.mjs) |
| `sync-backend/src/worker.js` | 78 | [@f29cc42](https://raw.githubusercontent.com/Lukestaz/market-watch/f29cc42b29d0d41789df7a06825e45e30a5832dd/sync-backend/src/worker.js) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/src/worker.js) |
| `sync-backend/test/config.test.mjs` | 41 | [@f29cc42](https://raw.githubusercontent.com/Lukestaz/market-watch/f29cc42b29d0d41789df7a06825e45e30a5832dd/sync-backend/test/config.test.mjs) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/test/config.test.mjs) |
| `sync-backend/test/worker-writes.test.mjs` | 212 | [@f29cc42](https://raw.githubusercontent.com/Lukestaz/market-watch/f29cc42b29d0d41789df7a06825e45e30a5832dd/sync-backend/test/worker-writes.test.mjs) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/test/worker-writes.test.mjs) |
| `sync-backend/test/worker.test.mjs` | 55 | [@f29cc42](https://raw.githubusercontent.com/Lukestaz/market-watch/f29cc42b29d0d41789df7a06825e45e30a5832dd/sync-backend/test/worker.test.mjs) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/test/worker.test.mjs) |
| `sync-backend/wrangler.jsonc` | 1 | [@f29cc42](https://raw.githubusercontent.com/Lukestaz/market-watch/f29cc42b29d0d41789df7a06825e45e30a5832dd/sync-backend/wrangler.jsonc) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/sync-backend/wrangler.jsonc) |
| `tsconfig.json` | 14 | [@f29cc42](https://raw.githubusercontent.com/Lukestaz/market-watch/f29cc42b29d0d41789df7a06825e45e30a5832dd/tsconfig.json) | [main](https://raw.githubusercontent.com/Lukestaz/market-watch/main/tsconfig.json) |
