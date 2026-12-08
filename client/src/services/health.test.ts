import { describe, expect, it, vi } from 'vitest';
import { ApiError } from './api-client';
import { fetchHealth, type HealthReport } from './health';

const okReport: HealthReport = {
  status: 'ok',
  service: 'hoodtohood-api',
  version: 'abc1234',
  environment: 'preview',
  timestamp: '2026-12-08T10:00:00.000Z',
  checks: { database: { status: 'up', latencyMs: 12 } },
};

function jsonResponse(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

describe('fetchHealth', () => {
  it('requests /api/health without caching and returns the report', async () => {
    const fetchMock = vi.fn().mockResolvedValue(jsonResponse(okReport));
    vi.stubGlobal('fetch', fetchMock);

    await expect(fetchHealth()).resolves.toEqual(okReport);
    expect(fetchMock).toHaveBeenCalledWith(
      '/api/health',
      expect.objectContaining({ cache: 'no-store' }),
    );
  });

  it('returns a degraded report from a 503 response instead of throwing', async () => {
    const degraded = {
      ...okReport,
      status: 'degraded',
      checks: { database: { status: 'down', latencyMs: 3000, reason: 'timeout' } },
    };
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(jsonResponse(degraded, 503)));

    await expect(fetchHealth()).resolves.toEqual(degraded);
  });

  it('throws a network ApiError when the request cannot be made', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('Failed to fetch')));

    await expect(fetchHealth()).rejects.toMatchObject({ kind: 'network' });
    await expect(fetchHealth()).rejects.toBeInstanceOf(ApiError);
  });

  it('throws when the response is not a health report', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(new Response('<html>502</html>', { status: 502 })),
    );

    await expect(fetchHealth()).rejects.toMatchObject({ kind: 'invalid_response' });
  });
});
