import type { Express } from 'express';
import { createApp } from '../../src/app.js';
import { loadConfig, type AppConfig } from '../../src/config/env.js';
import type { Database } from '../../src/database/database.js';

export function testConfig(overrides: Partial<AppConfig> = {}): AppConfig {
  return {
    ...loadConfig({
      NODE_ENV: 'test',
      APP_ENV: 'local',
      DATABASE_URL: 'postgres://test:test@localhost:5432/test',
      LOG_LEVEL: 'silent',
    }),
    ...overrides,
  };
}

/** A fake database whose health check behaviour can be controlled per test. */
export function fakeDatabase(ping: () => Promise<void> = () => Promise.resolve()): Database {
  return { ping, close: () => Promise.resolve() };
}

export function buildTestApp(
  options: { config?: Partial<AppConfig>; database?: Database; healthTimeoutMs?: number } = {},
): Express {
  return createApp({
    config: testConfig(options.config),
    database: options.database ?? fakeDatabase(),
    healthTimeoutMs: options.healthTimeoutMs,
  });
}
