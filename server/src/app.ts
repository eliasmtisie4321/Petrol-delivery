import cors from 'cors';
import express, { type Express } from 'express';
import helmet from 'helmet';
import { pinoHttp } from 'pino-http';
import type { AppConfig } from './config/env.js';
import type { Database } from './database/database.js';
import { errorHandler, notFoundHandler } from './middleware/error-handler.js';
import { healthRouter } from './modules/health/health.routes.js';
import { createLogger } from './utils/logger.js';

export interface AppDependencies {
  config: AppConfig;
  database: Database;
  /** How long the health endpoint waits for the database. Defaults to 3 seconds. */
  healthTimeoutMs?: number;
}

export function createApp({ config, database, healthTimeoutMs = 3_000 }: AppDependencies): Express {
  const app = express();

  app.disable('x-powered-by');
  // Vercel and other managed hosts terminate TLS in front of the app.
  app.set('trust proxy', 1);

  app.use(helmet());
  app.use(
    cors({
      origin: (origin, callback) => {
        // Same-origin and non-browser requests have no Origin header.
        callback(null, !origin || config.corsOrigins.includes(origin));
      },
      credentials: true,
    }),
  );
  app.use(pinoHttp({ logger: createLogger(config) }));
  app.use(express.json({ limit: '100kb' }));

  const api = express.Router();
  api.use('/health', healthRouter({ config, database, timeoutMs: healthTimeoutMs }));
  app.use('/api', api);

  app.use(notFoundHandler);
  app.use(errorHandler(config));

  return app;
}
