import { describe, expect, it } from 'vitest';
import { ConfigError, loadConfig } from '../../src/config/env.js';

const base = { DATABASE_URL: 'postgres://user:secret@localhost:5432/hoodtohood' };

describe('loadConfig', () => {
  it('applies safe development defaults', () => {
    const config = loadConfig(base);
    expect(config).toMatchObject({
      nodeEnv: 'development',
      appEnv: 'local',
      port: 4000,
      databaseUrl: base.DATABASE_URL,
      databaseSsl: false,
      corsOrigins: [],
      logLevel: 'info',
    });
  });

  it('parses explicit values', () => {
    const config = loadConfig({
      ...base,
      NODE_ENV: 'production',
      APP_ENV: 'preview',
      PORT: '8080',
      DATABASE_SSL: 'true',
      CORS_ORIGINS: 'http://localhost:5173, https://example.test',
      LOG_LEVEL: 'warn',
    });
    expect(config).toMatchObject({
      nodeEnv: 'production',
      appEnv: 'preview',
      port: 8080,
      databaseSsl: true,
      corsOrigins: ['http://localhost:5173', 'https://example.test'],
      logLevel: 'warn',
    });
  });

  it('requires DATABASE_URL', () => {
    expect(() => loadConfig({})).toThrow(ConfigError);
    expect(() => loadConfig({})).toThrow(/DATABASE_URL/);
  });

  it('rejects a DATABASE_URL that is not a postgres connection string', () => {
    expect(() => loadConfig({ DATABASE_URL: 'mysql://localhost/db' })).toThrow(/DATABASE_URL/);
  });

  it('rejects an invalid port', () => {
    expect(() => loadConfig({ ...base, PORT: 'abc' })).toThrow(/PORT/);
    expect(() => loadConfig({ ...base, PORT: '70000' })).toThrow(/PORT/);
  });

  it('rejects unknown environments', () => {
    expect(() => loadConfig({ ...base, APP_ENV: 'staging-ish' })).toThrow(/APP_ENV/);
    expect(() => loadConfig({ ...base, NODE_ENV: 'dev' })).toThrow(/NODE_ENV/);
  });

  it('never includes secret values in error messages', () => {
    try {
      loadConfig({ DATABASE_URL: 'postgres://user:supersecret@localhost/db', PORT: 'bad' });
      expect.fail('expected loadConfig to throw');
    } catch (error) {
      expect(String((error as Error).message)).not.toContain('supersecret');
    }
  });
});
