# Audit fixes

- server-auth.ts: production now REQUIRES SESSION_SECRET (>=32 chars); .env.example placeholder values for SESSION_SECRET / ADMIN_PASSWORD are rejected at boot.
- server-auth.ts: admin bootstrap no longer overwrites the admin hash on every boot; it rewrites it (and revokes old sessions via token_version) only when ADMIN_PASSWORD changed.
- server-auth.ts: login limiter keyed by IP+email (no remote lockout of a victim's account); register race returns 409.
- server-gold.ts: `limit` clamped (50-300) before cache key (unbounded cache growth fixed).
- server.ts: /api/wallet/debit disabled in production; CSP drops 'unsafe-inline' for scripts in production.
- scripts/verify-all.ts: boot-rule tests updated.
- Removed unused public/assets/aistudio and .aistudio; .gitignore updated.
- server.ts: unique deposit amounts of any intent created in the last 24h (expired/cancelled/completed) are no longer re-issued, closing the late-transfer claim window.
