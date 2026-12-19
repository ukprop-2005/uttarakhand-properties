import mongoose from 'mongoose';
import { env } from './env.js';

let memoryServerInstance = null;

export const connectDB = async () => {
  mongoose.set('strictQuery', true);

  let uri = env.mongoUri;

  if (!uri && env.useInMemoryDb && !env.isProd) {
    const { MongoMemoryServer } = await import('mongodb-memory-server');
    memoryServerInstance = await MongoMemoryServer.create({
      instance: { dbName: 'uttarakhand_properties' },
    });
    uri = memoryServerInstance.getUri();
    console.log('Connected to local in-memory MongoDB instance (development/demo mode).');
  }

  if (!uri) {
    throw new Error(
      'MONGODB_URI is missing. Please add your MongoDB Atlas connection string to server/.env.'
    );
  }

  await mongoose.connect(uri, {
    autoIndex: !env.isProd,
  });

  if (env.mongoUri) {
    console.log(`MongoDB connected: ${mongoose.connection.host}/${mongoose.connection.name}`);
  }
};

export const disconnectDB = async () => {
  await mongoose.disconnect();
  if (memoryServerInstance) {
    await memoryServerInstance.stop();
    memoryServerInstance = null;
  }
};
