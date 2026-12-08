import pg from 'pg';
import type { AppConfig } from '../config/env.js';

/** Minimal database contract used by the app. Repositories are added per module in later phases. */
export interface Database {
  /** Resolves when the database answers a trivial query; rejects otherwise. */
  ping(): Promise<void>;
  close(): Promise<void>;
}

export interface PgDatabase extends Database {
  pool: pg.Pool;
}

export function createDatabase(config: AppConfig): PgDatabase {
  const pool = new pg.Pool({
    connectionString: config.databaseUrl,
    // Supabase requires TLS. Its pooler presents a certificate chain Node does not trust by
    // default, so verification is relaxed only when DATABASE_SSL is explicitly enabled.
    ssl: config.databaseSsl ? { rejectUnauthorized: false } : undefined,
    // Keep the pool small: serverless functions run many short-lived instances.
    max: 5,
    connectionTimeoutMillis: 5_000,
    idleTimeoutMillis: 10_000,
  });

  // An idle client error must not crash the process; the next query will surface it.
  pool.on('error', () => {});

  return {
    pool,
    async ping() {
      await pool.query('SELECT 1');
    },
    async close() {
      await pool.end();
    },
  };
}
