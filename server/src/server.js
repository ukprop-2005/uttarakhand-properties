import { createApp } from './app.js';
import { connectDB, disconnectDB } from './config/db.js';
import { env, validateRequiredEnv } from './config/env.js';
import { getOrCreateSettings } from './controllers/settingsController.js';

const start = async () => {
  validateRequiredEnv();
  await connectDB();
  await getOrCreateSettings();

  const app = createApp();
  const server = app.listen(env.port, () => {
    console.log(`UTTARAKHAND PROPERTIES API running on http://localhost:${env.port} (${env.nodeEnv})`);
  });

  const shutdown = async (signal) => {
    console.log(`Received ${signal}. Closing server gracefully...`);
    server.close(async () => {
      await disconnectDB();
      process.exit(0);
    });
  };

  process.on('SIGINT', () => shutdown('SIGINT'));
  process.on('SIGTERM', () => shutdown('SIGTERM'));
};

start().catch((err) => {
  console.error('Failed to start server:', err.message);
  process.exit(1);
});
