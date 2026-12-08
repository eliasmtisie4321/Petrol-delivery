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

| Command                               | What it does                                             |
| ------------------------------------- | -------------------------------------------------------- |
| `npm run db:migrate`                  | Apply all pending migrations to `DATABASE_URL` in `.env` |
| `npm run db:migrate:down`             | Revert the most recent migration                         |
| `npm run db:migrate:create -- <name>` | Create a new timestamped migration file                  |

`DATABASE_URL` is read from the root `.env` file (or the shell environment in CI).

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

## Supabase notes

- Use the **session pooler** connection string (port 5432) for `npm run db:migrate`.
- Use the **transaction pooler** connection string (port 6543) for the serverless API on Vercel.
- Set `DATABASE_SSL=true` for Supabase.

## Seeds

`database/seeds/development/` and `database/seeds/test/` are added when the first product tables
arrive (Phase 2). Seed data must be clearly fake. Never put real customer or partner information
in a seed file.
