# Database

HoodToHood uses **PostgreSQL** (Supabase Postgres in hosted environments). The API reaches it
only through the server (`server/src/database/`). The browser never connects to the database
directly, and no service-role key is ever shipped to the client.

## Migrations

Migrations are plain SQL files in `database/migrations/`, run in filename order by
[node-pg-migrate](https://salsita.github.io/node-pg-migrate/). Applied migrations are recorded in
the `pgmigrations` table.

Each file has two sections:

```sql
-- Up Migration
...schema change...

-- Down Migration
...exact reverse...
```

| Command                               | What it does                                                       |
| ------------------------------------- | ------------------------------------------------------------------ |
| `npm run db:migrate`                  | Apply all pending migrations to `MIGRATION_DATABASE_URL` in `.env` |
| `npm run db:migrate:down`             | Revert the most recent migration                                   |
| `npm run db:migrate:create -- <name>` | Create a new timestamped migration file                            |

The migration scripts read `MIGRATION_DATABASE_URL` from the root `.env` file. The API reads
`DATABASE_URL`. For a plain local Postgres, both can hold the same value. CI runs
`node-pg-migrate` directly against its own throwaway database using `DATABASE_URL`.

### Rules

- Never edit a migration that has been applied to a shared environment. Add a new one.
- Every migration must have a working `Down Migration` section, or a comment explaining why
  a step is irreversible.
- Review migrations in the pull request before they are applied to preview or production.
- Store money as integer minor units with a currency code, and timestamps as `timestamptz` (UTC).

## Current migrations

| Migration                  | Phase | Purpose                                                        |
| -------------------------- | ----- | -------------------------------------------------------------- |
| `1765190000000_foundation` | 1     | `pgcrypto` extension and the `set_updated_at()` trigger helper |

## Database roles (Supabase)

The app never connects as `postgres`. Each Supabase project has two dedicated roles, created
once with [`setup/supabase-roles.sql`](setup/supabase-roles.sql):

| Role                  | Used by                    | Can do                                                             |
| --------------------- | -------------------------- | ------------------------------------------------------------------ |
| `hoodtohood_migrator` | `npm run db:migrate*` only | Create and own schema objects in `public`                          |
| `hoodtohood_api`      | The API (`DATABASE_URL`)   | Read/write rows in tables the migrator creates; no DDL; 8s timeout |

- Default privileges give `hoodtohood_api` row access to every new table, sequence and function
  that `hoodtohood_migrator` creates, so migrations do not need `GRANT` statements for the API.
- Tables created by the migrator are **not** granted to Supabase's `anon` or `authenticated`
  roles, so the Supabase Data API cannot see them.
- `hoodtohood_api` can read `pgmigrations` but cannot change it.
- Neither role is a superuser or has `BYPASSRLS`, so row-level security policies added in later
  phases apply to the API.

Pooler connection strings use the role name plus the project ref as the user, for example
`hoodtohood_api.<project-ref>`. For `hoodtohood-dev` the pooler host is
`aws-1-eu-west-2.pooler.supabase.com`.

| Purpose                | Role                  | Port                      | Extra                |
| ---------------------- | --------------------- | ------------------------- | -------------------- |
| Migrations (local)     | `hoodtohood_migrator` | 5432 (session pooler)     | `?sslmode=no-verify` |
| API, local             | `hoodtohood_api`      | 5432 or 6543              | `DATABASE_SSL=true`  |
| API, Vercel serverless | `hoodtohood_api`      | 6543 (transaction pooler) | `DATABASE_SSL=true`  |

To rotate a password, run `ALTER ROLE <role> PASSWORD '<new>'` in the Supabase SQL editor and
update `.env` and the Vercel environment variable.

## Seeds

`database/seeds/development/` and `database/seeds/test/` are added when the first product tables
arrive (Phase 2). Seed data must be clearly fake. Never put real customer or partner information
in a seed file.
