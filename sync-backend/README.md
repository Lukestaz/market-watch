# Synced Watch/Hide backend

Status: the Worker, D1 decision store and private dashboard are on main and in use. The dashboard has Watch/Hide buttons, touch swipe gestures (right = Watch, left = Hide), Watching/Hidden filters, Undo and sync-failure handling. Email suppression for hidden listings is not connected yet (see draft PR #10), and listing thumbnails are not implemented. All approved Access users share one decision store; this is not a multi-user service.

## API
GET /api/decisions returns decisions. PUT accepts {identity, decision, version}; decision is normal, watch, or hide. Identity is the canonical retailer URL without query/hash/trailing slash. Use version 0 for insertion and the returned version for updates or Undo. On 409 refresh before retrying. Keep normal records as versioned tombstones.

## Deploy prerequisites
Install dependencies in this directory. Create a D1 database, replace database_id in wrangler.jsonc, and apply migrations/0001.sql. Configure ACCESS_ISSUER (https://TEAM.cloudflareaccess.com), ACCESS_AUD and DASHBOARD_ORIGIN. Set PIPELINE_TOKEN using wrangler secret put PIPELINE_TOKEN, never in source or browser code.

Restrict browser access to the owner's identity using Cloudflare Access. The dashboard is served same-origin by the Worker. Configure a service-auth path so the pipeline's GET can reach the Worker; Access may otherwise intercept it before bearer-token validation. The pipeline bearer token cannot write decisions.

## Remaining work
Hide-based email suppression with a safe outage/retry design (draft PR #10), listing thumbnails, and an authenticated end-to-end verification. Watching must not modify matching priority or availability. Preserve existing workflow and diagnostics.

Validate Worker auth, D1 migration, concurrent updates, cross-device behavior, and repository typechecks before relying on any change.
