# 0002 — Least-privilege database roles and London function region

- **Status:** Implemented by Claude on 2026-12-09, pending owner review
- **Date:** 2026-12-09
- **Relates to:** ADR 0001 (Supabase as plain Postgres, Vercel hosting), plan §8.1, §11.1

## Context

Phase 1 needed a working database connection locally and on Vercel. Using the Supabase
`postgres` role would give the API full rights over the whole database, including Supabase's own
schemas. Phase 2 adds database access policies, which only work if the API's role is not
privileged. Vercel had also defaulted the API function to `iad1` (Washington, D.C.), while the
database is in `eu-west-2` (London), so every query crossed the Atlantic.

## Decisions

1. **Two dedicated roles per Supabase project** (`database/setup/supabase-roles.sql`):
   - `hoodtohood_migrator` owns the schema and is used only by `npm run db:migrate*`, through
     the new `MIGRATION_DATABASE_URL` variable.
   - `hoodtohood_api` is the API's `DATABASE_URL`. It gets row access (SELECT, INSERT, UPDATE,
     DELETE) to what the migrator creates through default privileges, cannot run DDL, cannot
     change `pgmigrations`, and has an 8-second `statement_timeout`.
   - Neither role is a superuser or has `BYPASSRLS`. Tables they own are not granted to
     Supabase's `anon` or `authenticated` roles, so the Supabase Data API cannot expose them.
2. **Passwords** are generated locally. Only their SCRAM-SHA-256 hashes were sent to Supabase.
   They live in the local `.env` and in Vercel's sensitive environment variables, never in Git.
3. **Vercel function region `lhr1`** (London), next to the database (`vercel.json` `regions`).

## Consequences

- New migrations need no `GRANT` statements for the API, except when a later phase wants
  narrower access than the default (for example, append-only audit tables in Phase 2 should
  `REVOKE UPDATE, DELETE` from `hoodtohood_api`).
- Production gets the same two roles in its own Supabase project before launch.
- The migration tool connects with `sslmode=no-verify`, matching the API's existing
  `DATABASE_SSL` behaviour (TLS on, certificate chain not verified). Verifying against the
  Supabase CA certificate is a possible hardening step before production.
