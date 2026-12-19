import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import { env, isCloudinaryConfigured } from './config/env.js';
import { globalLimiter } from './middleware/rateLimiter.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';
import { UPLOADS_DIR } from './utils/storage.js';
import authRoutes from './routes/authRoutes.js';
import propertyRoutes from './routes/propertyRoutes.js';
import submissionRoutes from './routes/submissionRoutes.js';
import enquiryRoutes from './routes/enquiryRoutes.js';
import settingsRoutes from './routes/settingsRoutes.js';
import statsRoutes from './routes/statsRoutes.js';
import { generateSitemap } from './controllers/seoController.js';

export const createApp = () => {
  const app = express();

  app.set('trust proxy', 1);

  // Security headers
  app.use(
    helmet({
      crossOriginResourcePolicy: { policy: 'cross-origin' },
    })
  );

  // Strict CORS
  app.use(
    cors({
      origin(origin, callback) {
        if (!origin) return callback(null, true);
        const normalized = origin.replace(/\/+$/, '');
        if (
          env.clientOrigins.includes(normalized) ||
          (!env.isProd && /^http:\/\/localhost:\d+$/.test(normalized))
        ) {
          return callback(null, true);
        }
        return callback(new Error(`Origin ${origin} is not allowed by CORS policy.`));
      },
      credentials: true,
      methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'Authorization'],
    })
  );

  app.use(cookieParser());
  app.use(express.json({ limit: '2mb' }));
  app.use(express.urlencoded({ extended: true, limit: '2mb' }));
  app.use(globalLimiter);

  // Serve locally uploaded files in dev mode when Cloudinary is not configured
  app.use('/uploads', express.static(UPLOADS_DIR));

  // Health check
  app.get('/api/health', (_req, res) => {
    res.json({
      success: true,
      service: 'UTTARAKHAND PROPERTIES API',
      status: 'healthy',
      storage: isCloudinaryConfigured() ? 'cloudinary' : 'local',
      timestamp: new Date().toISOString(),
    });
  });

  // Dynamic SEO sitemap
  app.get('/api/seo/sitemap.xml', generateSitemap);

  // API routes
  app.use('/api/auth', authRoutes);
  app.use('/api/properties', propertyRoutes);
  app.use('/api/submissions', submissionRoutes);
  app.use('/api/enquiries', enquiryRoutes);
  app.use('/api/settings', settingsRoutes);
  app.use('/api/stats', statsRoutes);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
};
