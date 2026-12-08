import request from 'supertest';
import { describe, expect, it, vi } from 'vitest';

describe('Vercel handler', () => {
  it('returns a generic 503 when configuration is invalid, without leaking details', async () => {
    vi.resetModules();
    vi.stubEnv('DATABASE_URL', 'mysql://user:supersecret@host/db');
    vi.spyOn(console, 'error').mockImplementation(() => {});
    const { default: handler } = await import('../../src/vercel.js');

    const res = await request(handler).get('/api/health');

    expect(res.status).toBe(503);
    expect(res.body).toEqual({
      error: { code: 'SERVICE_UNAVAILABLE', message: 'The service is temporarily unavailable.' },
    });
    expect(JSON.stringify(res.body)).not.toContain('supersecret');
    vi.unstubAllEnvs();
  });
});
