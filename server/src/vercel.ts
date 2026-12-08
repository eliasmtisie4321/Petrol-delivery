import type { IncomingMessage, ServerResponse } from 'node:http';
import type { Express } from 'express';
import { createApp } from './app.js';
import { ConfigError, loadConfig } from './config/env.js';
import { createDatabase } from './database/database.js';

/**
 * Serverless entry point used by `api/index.js` on Vercel. The app and its connection pool are
 * created once per function instance and reused across invocations.
 */
let app: Express | undefined;

export default function handler(req: IncomingMessage, res: ServerResponse): void {
  if (!app) {
    try {
      const config = loadConfig();
      app = createApp({ config, database: createDatabase(config) });
    } catch (error) {
      // ConfigError messages name variables but never their values.
      console.error(
        'HoodToHood API failed to start:',
        error instanceof ConfigError ? error.message : 'unexpected startup error',
      );
      res.statusCode = 503;
      res.setHeader('Content-Type', 'application/json');
      res.setHeader('Cache-Control', 'no-store');
      res.end(
        JSON.stringify({
          error: {
            code: 'SERVICE_UNAVAILABLE',
            message: 'The service is temporarily unavailable.',
          },
        }),
      );
      return;
    }
  }
  app(req, res);
}
