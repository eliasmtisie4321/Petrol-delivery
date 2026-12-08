import { pino, type Logger } from 'pino';
import type { AppConfig } from '../config/env.js';

/**
 * Structured JSON logger. Credentials, tokens and cookies are redacted so they never reach
 * log storage (implementation plan §11.1).
 */
export function createLogger(config: Pick<AppConfig, 'logLevel'>): Logger {
  return pino({
    level: config.logLevel,
    redact: {
      paths: [
        'req.headers.authorization',
        'req.headers.cookie',
        'res.headers["set-cookie"]',
        '*.password',
        '*.token',
        '*.databaseUrl',
      ],
      censor: '[redacted]',
    },
  });
}
