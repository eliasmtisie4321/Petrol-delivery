-- Up Migration
-- Phase 1 foundation. Shared database utilities only; product tables (users, roles, partners,
-- orders, ...) are introduced by their owning phases.

-- gen_random_uuid() for primary keys. Built into PostgreSQL 13+, but pgcrypto keeps
-- digest/crypto helpers available consistently across local, CI and Supabase databases.
CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- Trigger function that keeps an `updated_at` column current on every UPDATE.
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = ''
AS $$
BEGIN
  NEW.updated_at := now();
  RETURN NEW;
END;
$$;

COMMENT ON FUNCTION public.set_updated_at() IS
  'BEFORE UPDATE trigger helper: sets NEW.updated_at to now(). Timestamps are stored as timestamptz (UTC).';

-- Down Migration
DROP FUNCTION IF EXISTS public.set_updated_at();
-- pgcrypto is intentionally left installed: other objects may depend on it.
