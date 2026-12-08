-- HoodToHood database roles for a Supabase project. Run once per project, as `postgres`, in the
-- Supabase SQL editor, BEFORE the first `npm run db:migrate`. Not a migration: roles are
-- cluster-level and their passwords are environment-specific, so CI does not run this.
--
-- Replace both <...> placeholders with strong generated passwords (letters and digits only, so
-- they need no URL encoding). Never commit real passwords. Applied to `hoodtohood-dev` on
-- 2026-12-09.

-- Schema owner, used only by node-pg-migrate (MIGRATION_DATABASE_URL).
CREATE ROLE hoodtohood_migrator LOGIN PASSWORD '<migrator-password>';
COMMENT ON ROLE hoodtohood_migrator IS 'HoodToHood schema owner: runs node-pg-migrate. Not used by the running API.';
GRANT USAGE, CREATE ON SCHEMA public TO hoodtohood_migrator;
-- On Supabase, `postgres` is not a superuser; it must be a member of the migrator role to set the
-- migrator's default privileges below.
GRANT hoodtohood_migrator TO postgres;

-- API runtime role (DATABASE_URL): data access only, no DDL.
CREATE ROLE hoodtohood_api LOGIN PASSWORD '<api-password>';
COMMENT ON ROLE hoodtohood_api IS 'HoodToHood API runtime role: data access only (no DDL).';
-- Stay under the 10s Vercel function limit (vercel.json maxDuration).
ALTER ROLE hoodtohood_api SET statement_timeout = '8s';
GRANT USAGE ON SCHEMA public TO hoodtohood_api;

-- Everything the migrator creates in `public` is usable by the API without per-migration GRANTs.
ALTER DEFAULT PRIVILEGES FOR ROLE hoodtohood_migrator IN SCHEMA public
  GRANT SELECT, INSERT, UPDATE, DELETE ON TABLES TO hoodtohood_api;
ALTER DEFAULT PRIVILEGES FOR ROLE hoodtohood_migrator IN SCHEMA public
  GRANT USAGE, SELECT ON SEQUENCES TO hoodtohood_api;
ALTER DEFAULT PRIVILEGES FOR ROLE hoodtohood_migrator IN SCHEMA public
  GRANT EXECUTE ON FUNCTIONS TO hoodtohood_api;

-- ---------------------------------------------------------------------------------------------
-- AFTER the first `npm run db:migrate` (which creates public.pgmigrations), run:
--
--   REVOKE INSERT, UPDATE, DELETE, TRUNCATE ON public.pgmigrations FROM hoodtohood_api;
--
-- so the API can read the migration history (the health/integration tests do) but not change it.
