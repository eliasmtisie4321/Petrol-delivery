import { Router } from 'express';
import type { AppConfig } from '../../config/env.js';
import type { Database } from '../../database/database.js';
import { buildHealthReport } from './health.service.js';

export function healthRouter(options: {
  config: AppConfig;
  database: Database;
  timeoutMs: number;
}): Router {
  const router = Router();

  router.get('/', async (_req, res) => {
    const report = await buildHealthReport({
      database: options.database,
      timeoutMs: options.timeoutMs,
      version: options.config.version,
      environment: options.config.appEnv,
    });
    res
      .status(report.status === 'ok' ? 200 : 503)
      .set('Cache-Control', 'no-store')
      .json(report);
  });

  return router;
}
