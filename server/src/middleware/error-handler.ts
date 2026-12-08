import type { ErrorRequestHandler, RequestHandler } from 'express';
import type { AppConfig } from '../config/env.js';
import { createLogger } from '../utils/logger.js';

/** Standard error body for every API failure. See docs/API.md. */
export interface ApiErrorBody {
  error: { code: string; message: string; details?: unknown };
}

export const notFoundHandler: RequestHandler = (_req, res) => {
  const body: ApiErrorBody = {
    error: { code: 'NOT_FOUND', message: 'The requested resource was not found.' },
  };
  res.status(404).json(body);
};

function isJsonSyntaxError(err: unknown): boolean {
  return (
    err instanceof SyntaxError &&
    typeof err === 'object' &&
    (err as { type?: string }).type === 'entity.parse.failed'
  );
}

export function errorHandler(config: AppConfig): ErrorRequestHandler {
  const logger = createLogger(config);

  return (err, req, res, next) => {
    if (res.headersSent) {
      next(err);
      return;
    }

    if (isJsonSyntaxError(err)) {
      const body: ApiErrorBody = {
        error: { code: 'INVALID_JSON', message: 'The request body is not valid JSON.' },
      };
      res.status(400).json(body);
      return;
    }

    // Log full details server-side; return only a generic message to the client.
    (req.log ?? logger).error({ err }, 'Unhandled request error');
    const body: ApiErrorBody = {
      error: { code: 'INTERNAL_ERROR', message: 'Something went wrong. Please try again.' },
    };
    res.status(500).json(body);
  };
}
