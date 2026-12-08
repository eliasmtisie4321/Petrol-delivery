import request from 'supertest';
import { describe, expect, it } from 'vitest';
import { buildTestApp, fakeDatabase } from '../fixtures/test-app.js';

describe('GET /api/health', () => {
  it('reports ok with 200 when the database responds', async () => {
    const app = buildTestApp({ config: { appEnv: 'preview' } });

    const res = await request(app).get('/api/health');

    expect(res.status).toBe(200);
    expect(res.headers['cache-control']).toContain('no-store');
    expect(res.body).toMatchObject({
      status: 'ok',
      service: 'hoodtohood-api',
      environment: 'preview',
      checks: { database: { status: 'up' } },
    });
    expect(typeof res.body.version).toBe('string');
    expect(typeof res.body.checks.database.latencyMs).toBe('number');
    expect(new Date(res.body.timestamp).toISOString()).toBe(res.body.timestamp);
  });

  it('reports degraded with 503 when the database check fails', async () => {
    const database = fakeDatabase(() =>
      Promise.reject(new Error('connect ECONNREFUSED postgres://user:supersecret@db:5432')),
    );
    const app = buildTestApp({ database });

    const res = await request(app).get('/api/health');

    expect(res.status).toBe(503);
    expect(res.body.status).toBe('degraded');
    expect(res.body.checks.database.status).toBe('down');
    // Raw driver errors can contain hostnames or credentials; they must not be exposed.
    expect(JSON.stringify(res.body)).not.toContain('supersecret');
    expect(JSON.stringify(res.body)).not.toContain('ECONNREFUSED');
  });

  it('reports degraded when the database check exceeds the timeout', async () => {
    const database = fakeDatabase(() => new Promise<void>(() => {}));
    const app = buildTestApp({ database, healthTimeoutMs: 50 });

    const res = await request(app).get('/api/health');

    expect(res.status).toBe(503);
    expect(res.body.checks.database).toMatchObject({ status: 'down', reason: 'timeout' });
  });
});
