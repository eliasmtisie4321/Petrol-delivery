# HoodToHood

On-demand petrol and diesel delivery for South Africa. Customers request fuel to an eligible
location, confirm a transparent quote, and track fulfilment by an approved delivery partner.
Administrators manage partner approval, service areas, issues and audit records. Screened mechanic
enquiries are a secondary feature.

- Product requirements: [`docs/PRD.md`](docs/PRD.md)
- Build plan (authoritative): [`IMPLEMENTATION_PLAN.md`](IMPLEMENTATION_PLAN.md)
- Screen references: [`docs/designs/`](docs/designs/) (IDs in plan §7.3)
- API reference: [`docs/API.md`](docs/API.md)
- Database and migrations: [`database/README.md`](database/README.md)

## Status

**Phase 1 — Project foundation.** The client, the API, the database connection, migrations, CI
and the health check are in place. No customer, partner or admin features exist yet; those are
built in Phases 2–10.

## Stack

| Layer    | Technology                                                      |
| -------- | --------------------------------------------------------------- |
| Client   | React 19, TypeScript, Vite, Tailwind CSS 4 (`client/`)          |
| API      | Node.js, Express 5, TypeScript, zod, pino (`server/`)           |
| Database | PostgreSQL (Supabase), SQL migrations via node-pg-migrate       |
| Tests    | Vitest, Testing Library, Supertest                              |
| Quality  | ESLint, Prettier, `tsc` (strict)                                |
| CI       | GitHub Actions with a Postgres 17 service (`.github/workflows`) |
| Hosting  | Vercel: static client plus the API as a serverless function     |

Decision record: [`docs/decisions/0001-phase-1-stack.md`](docs/decisions/0001-phase-1-stack.md).

## Prerequisites

- Node.js 24 (see `.nvmrc`) and npm 11
- A PostgreSQL database: the `hoodtohood-dev` Supabase project, or any local Postgres 15+
- An NTFS (or other symlink-capable) drive. npm workspaces need symlinks, so FAT32/exFAT USB
  drives and SD cards will not work.

## Setup

```bash
npm ci                      # install every workspace from the lockfile
cp .env.example .env        # then fill in DATABASE_URL and MIGRATION_DATABASE_URL
npm run db:migrate          # apply database migrations (as MIGRATION_DATABASE_URL)
npm run dev                 # API on :4000, client on :5173 (proxies /api to the API)
```

Open http://localhost:5173. The **Service status** panel shows the real result of
`GET /api/health`: it says "operational" only when the API has queried the database
successfully.

## Scripts (repository root)

| Script                            | Purpose                                                         |
| --------------------------------- | --------------------------------------------------------------- |
| `npm run dev`                     | Run the API and client together in watch mode                   |
| `npm run lint`                    | ESLint across the repository                                    |
| `npm run format` / `format:check` | Apply or verify Prettier formatting                             |
| `npm run typecheck`               | Strict TypeScript checks for the server and client              |
| `npm test`                        | Unit and integration tests (database tests need `DATABASE_URL`) |
| `npm run build`                   | Production build: `server/dist` and `client/dist`               |
| `npm run check`                   | Everything CI runs, in order                                    |
| `npm run db:migrate`              | Apply pending migrations as the migrator role (see `database/`) |
| `npm run smoke -- <url>`          | Deployment smoke test against a deployed environment            |

## Environments

| Environment | Where                             | Database                        |
| ----------- | --------------------------------- | ------------------------------- |
| local       | your machine                      | `hoodtohood-dev` or local PG    |
| preview     | Vercel preview deploy for each PR | `hoodtohood-dev`                |
| production  | Vercel production (`main`)        | separate project, before launch |

Configuration comes from environment variables only. Every variable is listed in
`.env.example` (API) and `client/.env.example` (client). **Never commit `.env` files.** Anything
in a `VITE_*` variable ends up in public browser code.

### Vercel configuration

`vercel.json` builds the whole repository, serves `client/dist` as static files, and routes
`/api/*` to `api/index.js` (the compiled Express app). The function runs in `lhr1` (London),
next to the Supabase database. Set these environment variables in the Vercel project:

| Variable       | Preview                                               | Production                    |
| -------------- | ----------------------------------------------------- | ----------------------------- |
| `DATABASE_URL` | `hoodtohood_api` role, transaction pooler (port 6543) | production project, same role |
| `DATABASE_SSL` | `true`                                                | `true`                        |
| `APP_ENV`      | `preview`                                             | `production`                  |
| `NODE_ENV`     | `production`                                          | `production`                  |

After a deployment, run `npm run smoke -- https://<deployment-url>`.

## Repository layout

See `IMPLEMENTATION_PLAN.md` §8.2. Folders are created when the phase that needs them starts.
