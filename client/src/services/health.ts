import { ApiError, apiFetch, readJson } from './api-client';

export type DependencyCheck =
  | { status: 'up'; latencyMs: number }
  | { status: 'down'; latencyMs: number; reason: 'timeout' | 'unavailable' };

export interface HealthReport {
  status: 'ok' | 'degraded';
  service: string;
  version: string;
  environment: string;
  timestamp: string;
  checks: { database: DependencyCheck };
}

function isHealthReport(value: unknown): value is HealthReport {
  if (typeof value !== 'object' || value === null) return false;
  const v = value as Record<string, unknown>;
  const checks = v.checks as Record<string, { status?: unknown }> | undefined;
  return (
    (v.status === 'ok' || v.status === 'degraded') &&
    typeof v.timestamp === 'string' &&
    typeof checks?.database?.status === 'string'
  );
}

/**
 * Reads the API health report. A 503 still carries a valid report (the API is reachable but a
 * dependency is down), so it is returned rather than thrown.
 */
export async function fetchHealth(signal?: AbortSignal): Promise<HealthReport> {
  const response = await apiFetch('/api/health', { cache: 'no-store', signal });

  if (response.status !== 200 && response.status !== 503) {
    throw new ApiError(
      'invalid_response',
      'The service returned an unexpected response.',
      response.status,
    );
  }
  const body = await readJson(response);
  if (!isHealthReport(body)) {
    throw new ApiError(
      'invalid_response',
      'The service returned an unexpected response.',
      response.status,
    );
  }
  return body;
}
