import dotenv from 'dotenv';
dotenv.config();

const parseOrigins = (value) =>
  (value || 'http://localhost:5173')
    .split(',')
    .map((origin) => origin.trim().replace(/\/+$/, ''))
    .filter(Boolean);

export const env = {
  nodeEnv: process.env.NODE_ENV || 'development',
  isProd: process.env.NODE_ENV === 'production',
  port: Number(process.env.PORT) || 5000,
  clientOrigins: parseOrigins(process.env.CLIENT_URL),
  mongoUri: (process.env.MONGODB_URI || '').trim(),
  useInMemoryDb: process.env.USE_IN_MEMORY_DB === 'true',
  jwtSecret:
    process.env.JWT_SECRET ||
    (process.env.NODE_ENV === 'production'
      ? ''
      : 'dev-only-jwt-secret-change-in-production-uttarakhand-properties'),
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
  adminName: process.env.ADMIN_NAME || 'Pushkar Singh Karasi',
  adminEmail: (process.env.ADMIN_EMAIL || 'admin@uttarakhandproperties.in').toLowerCase(),
  adminPassword: process.env.ADMIN_PASSWORD || 'ChangeMe@2026!',
  cloudinary: {
    cloudName: (process.env.CLOUDINARY_CLOUD_NAME || '').trim(),
    apiKey: (process.env.CLOUDINARY_API_KEY || '').trim(),
    apiSecret: (process.env.CLOUDINARY_API_SECRET || '').trim(),
    folder: (process.env.CLOUDINARY_FOLDER || 'uttarakhand-properties').trim(),
  },
  serverPublicUrl: (process.env.SERVER_PUBLIC_URL || `http://localhost:${Number(process.env.PORT) || 5000}`).replace(/\/+$/, ''),
  sitePublicUrl: (process.env.SITE_PUBLIC_URL || 'http://localhost:5173').replace(/\/+$/, ''),
};

export const isCloudinaryConfigured = () =>
  Boolean(env.cloudinary.cloudName && env.cloudinary.apiKey && env.cloudinary.apiSecret);

export const validateRequiredEnv = () => {
  if (env.isProd && !env.jwtSecret) {
    throw new Error('JWT_SECRET must be set in production environment.');
  }
  if (env.isProd && !env.mongoUri) {
    throw new Error('MONGODB_URI must be set in production environment.');
  }
  if (!env.mongoUri && !env.useInMemoryDb) {
    console.warn(
      'WARNING: MONGODB_URI is not set. Configure server/.env with your MongoDB Atlas URI, or run `npm run dev:demo` for local testing.'
    );
  }
};
