/**
 * Local development & testing server using an in-memory MongoDB instance
 * seeded with clearly labelled DEMO properties.
 *
 * For production, NEVER use this script — configure MONGODB_URI in server/.env
 * and run `npm start` instead.
 */
process.env.USE_IN_MEMORY_DB = 'true';
process.env.NODE_ENV = 'development';

const { createApp } = await import('../app.js');
const { connectDB, disconnectDB } = await import('../config/db.js');
const { env } = await import('../config/env.js');
const { seedDatabase } = await import('./seedData.js');

const start = async () => {
  await connectDB();
  await seedDatabase();

  const app = createApp();
  const server = app.listen(env.port, () => {
    console.log('');
    console.log('==============================================================');
    console.log('  UTTARAKHAND PROPERTIES — LOCAL DEMO SERVER RUNNING');
    console.log(`  API URL      : http://localhost:${env.port}/api`);
    console.log(`  Admin Email  : ${env.adminEmail}`);
    console.log(`  Admin Pass   : ${env.adminPassword}`);
    console.log('  Database     : In-Memory MongoDB (local dev/testing ONLY)');
    console.log('==============================================================');
    console.log('');
  });

  const shutdown = async () => {
    server.close(async () => {
      await disconnectDB();
      process.exit(0);
    });
  };
  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
};

start().catch((err) => {
  console.error('Demo server failed:', err);
  process.exit(1);
});
