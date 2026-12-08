# 0001 — Phase 1 stack, hosting and repository decisions

- **Status:** Accepted by the owner
- **Date:** 2026-12-08
- **Resolves:** QHTH-001, QHTH-002, QHTH-003, part of QHTH-012

## Decisions

1. **Repository.** `github.com/eliasmtisie4321/Petrol-delivery`. It had no application code
   before Phase 1. Development happens on an NTFS drive (`C:\dev\Petrol-delivery`) because the
   original location was a FAT32 SD card, which cannot hold the symlinks npm workspaces need.
2. **PRD.** The supplied `PRD.md` (draft for product-owner review) moved to `docs/PRD.md`.
3. **Designs.** The Stitch exports were copied to `docs/designs/` using the plan's IDs. The
   original `Stitch designs/` folder is kept unchanged.

   | Plan ID | Stitch source                  |
   | ------- | ------------------------------ |
   | S1      | `screen_s1_welcome_sign_in`    |
   | S2      | `screen_s2_home`               |
   | S3      | `screen_s3_order_fuel`         |
   | S4      | `screen_s4_quote_confirmation` |
   | S5      | `screen_s6_order_details`      |
   | S6      | `screen_s7_profile_and_help`   |
   | P1      | `screen_s8_partner_requests`   |
   | A1      | `screen_s9_admin_dashboard`    |
   | M1      | `screen_s10_find_a_mechanic`   |

4. **Stack.** npm workspaces (`client`, `server`); Vite + React + TypeScript + Tailwind; Express +
   TypeScript; node-pg-migrate with SQL migrations; Vitest, Testing Library and Supertest;
   ESLint and Prettier; GitHub Actions. TypeScript is pinned to 6.0 because typescript-eslint does
   not support TypeScript 7 yet.
5. **Database.** Supabase Postgres, used as a plain PostgreSQL database behind the Express API
   with our own migrations. Supabase Auth, REST and client SDKs are **not** adopted by this
   decision; the authentication provider is chosen in Phase 2. Dev and preview use the
   `hoodtohood-dev` project (region `eu-west-2`, London). Production gets a separate project
   before launch.
6. **Hosting.** Vercel for both parts: the static client from `client/dist`, and the Express API
   as one serverless function (`api/index.js`). Each PR gets a preview deployment.
7. **Data region.** London is accepted for dev and preview, which hold fake data only. The
   production region must be confirmed against POPIA s72 (cross-border transfers) before launch.
   This is tracked in plan §18.

## Consequences

- Serverless functions are short-lived, so the API uses Supabase's transaction pooler and a small
  `pg` pool (max 5).
- Real-time updates (Phase 7) cannot hold WebSocket connections in a Vercel function. Phase 7 must
  choose a managed real-time service or a different host for that piece.
- Phase 1 has no production custom domain yet (rest of QHTH-012).
