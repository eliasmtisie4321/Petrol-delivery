import type { Database } from '../../database/database.js';

export type DependencyCheck =
  | { status: 'up'; latencyMs: number }
  | { status: 'down'; latencyMs: number; reason: 'timeout' | 'unavailable' };

export interface HealthReport {
  status: 'ok' | 'degraded';
  service: 'hoodtohood-api';
  version: string;
  environment: string;
  timestamp: string;
  checks: { database: DependencyCheck };
}

class TimeoutError extends Error {}

function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  let timer: NodeJS.Timeout | undefined;
  const timeout = new Promise<never>((_, reject) => {
    timer = setTimeout(() => reject(new TimeoutError()), ms);
  });
  return Promise.race([promise, timeout]).finally(() => clearTimeout(timer));
}

export async function checkDatabase(
  database: Database,
  timeoutMs: number,
): Promise<DependencyCheck> {
  const started = performance.now();
  try {
    await withTimeout(database.ping(), timeoutMs);
    return { status: 'up', latencyMs: Math.round(performance.now() - started) };
  } catch (error) {
    return {
      status: 'down',
      latencyMs: Math.round(performance.now() - started),
      reason: error instanceof TimeoutError ? 'timeout' : 'unavailable',
    };
  }
}

export async function buildHealthReport(options: {
  database: Database;
  timeoutMs: number;
  version: string;
  environment: string;
}): Promise<HealthReport> {
  const database = await checkDatabase(options.database, options.timeoutMs);
  return {
    status: database.status === 'up' ? 'ok' : 'degraded',
    service: 'hoodtohood-api',
    version: options.version,
    environment: options.environment,
    timestamp: new Date().toISOString(),
    checks: { database },
  };
}
