import { createApp } from './app.js';
import { loadConfig } from './config/env.js';
import { createDatabase } from './database/database.js';
import { createLogger } from './utils/logger.js';

const config = loadConfig();
const logger = createLogger(config);
const database = createDatabase(config);
const app = createApp({ config, database });

const server = app.listen(config.port, () => {
  logger.info({ port: config.port, env: config.appEnv }, 'HoodToHood API listening');
});

function shutdown(signal: string) {
  logger.info({ signal }, 'Shutting down');
  server.close(() => {
    database.close().finally(() => process.exit(0));
  });
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));
