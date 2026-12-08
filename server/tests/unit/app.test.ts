import express from 'express';
import request from 'supertest';
import { describe, expect, it } from 'vitest';
import { errorHandler } from '../../src/middleware/error-handler.js';
import { buildTestApp, testConfig } from '../fixtures/test-app.js';

describe('API application', () => {
  it('returns a JSON 404 for unknown API routes', async () => {
    const res = await request(buildTestApp()).get('/api/does-not-exist');

    expect(res.status).toBe(404);
    expect(res.body).toEqual({
      error: { code: 'NOT_FOUND', message: 'The requested resource was not found.' },
    });
  });

  it('sets security headers and hides the framework', async () => {
    const res = await request(buildTestApp()).get('/api/health');

    expect(res.headers['x-content-type-options']).toBe('nosniff');
    expect(res.headers['x-powered-by']).toBeUndefined();
  });

  it('returns 400 for malformed JSON bodies', async () => {
    const res = await request(buildTestApp())
      .post('/api/health')
      .set('Content-Type', 'application/json')
      .send('{"broken":');

    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe('INVALID_JSON');
  });

  it('allows configured CORS origins only', async () => {
    const app = buildTestApp({ config: { corsOrigins: ['https://allowed.test'] } });

    const allowed = await request(app).get('/api/health').set('Origin', 'https://allowed.test');
    const blocked = await request(app).get('/api/health').set('Origin', 'https://evil.test');

    expect(allowed.headers['access-control-allow-origin']).toBe('https://allowed.test');
    expect(blocked.headers['access-control-allow-origin']).toBeUndefined();
  });
});

describe('errorHandler', () => {
  function appThatThrows(nodeEnv: 'production' | 'test') {
    const app = express();
    app.get('/boom', () => {
      throw new Error('database password is hunter2');
    });
    app.use(errorHandler(testConfig({ nodeEnv, logLevel: 'silent' })));
    return app;
  }

  it('returns a generic 500 without internal details', async () => {
    const res = await request(appThatThrows('production')).get('/boom');

    expect(res.status).toBe(500);
    expect(res.body).toEqual({
      error: { code: 'INTERNAL_ERROR', message: 'Something went wrong. Please try again.' },
    });
    expect(JSON.stringify(res.body)).not.toContain('hunter2');
  });
});
