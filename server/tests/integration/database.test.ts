import request from 'supertest';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { createApp } from '../../src/app.js';
import { loadConfig } from '../../src/config/env.js';
import { createDatabase, type PgDatabase } from '../../src/database/database.js';

/**
 * Real-database integration tests. They need DATABASE_URL pointing at a migrated database.
 * CI always provides one (see .github/workflows/ci.yml); a missing database in CI is a failure.
 */
const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl && process.env.CI) {
  throw new Error('DATABASE_URL must be set in CI so database integration tests run.');
}

describe.runIf(Boolean(databaseUrl))('database integration', () => {
  let database: PgDatabase;

  beforeAll(() => {
    const config = loadConfig({ ...process.env, LOG_LEVEL: 'silent' });
    database = createDatabase(config);
  });

  afterAll(async () => {
    await database?.close();
  });

  it('connects and answers a health ping', async () => {
    await expect(database.ping()).resolves.toBeUndefined();
  });

  it('has the foundation migration applied', async () => {
    const migrations = await database.pool.query<{ name: string }>(
      'SELECT name FROM pgmigrations ORDER BY run_on',
    );
    expect(migrations.rows.map((r) => r.name)).toContain('1765190000000_foundation');

    const fn = await database.pool.query(
      "SELECT 1 FROM pg_proc WHERE proname = 'set_updated_at' AND pronamespace = 'public'::regnamespace",
    );
    expect(fn.rowCount).toBe(1);
  });

  it('set_updated_at() refreshes updated_at on update', async () => {
    const client = await database.pool.connect();
    try {
      await client.query('BEGIN');
      await client.query(
        `CREATE TEMP TABLE t (id int primary key, v text, updated_at timestamptz not null default '2000-01-01')`,
      );
      await client.query(
        'CREATE TRIGGER t_updated BEFORE UPDATE ON t FOR EACH ROW EXECUTE FUNCTION public.set_updated_at()',
      );
      await client.query(`INSERT INTO t (id, v) VALUES (1, 'a')`);
      await client.query(`UPDATE t SET v = 'b' WHERE id = 1`);
      const { rows } = await client.query<{ updated_at: Date }>('SELECT updated_at FROM t');
      expect(rows[0]!.updated_at.getUTCFullYear()).toBeGreaterThan(2000);
    } finally {
      await client.query('ROLLBACK');
      client.release();
    }
  });

  it('GET /api/health reports the real database as up', async () => {
    const config = loadConfig({ ...process.env, LOG_LEVEL: 'silent' });
    const app = createApp({ config, database });

    const res = await request(app).get('/api/health');

    expect(res.status).toBe(200);
    expect(res.body.checks.database.status).toBe('up');
  });
});
