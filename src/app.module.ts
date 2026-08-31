import express, { Express, Request, Response } from 'express';
import cors from 'cors';
import { requestLogger } from './common/middleware/logger.middleware';
import { errorHandler } from './common/middleware/error.middleware';
import authRoutes from './modules/auth/auth.routes';
import scansRoutes from './modules/scans/scans.routes';
import usersRoutes from './modules/users/users.routes';
import vitalsRoutes from './modules/vitals/vitals.routes';
import reportsRoutes from './modules/reports/reports.routes';
import { healthController } from './modules/health/health.controller';

export function createApplication(): Express {
  const app: Express = express();

  // Global Middlewares
  app.use(cors({ origin: '*' }));
  app.use(express.json({ limit: '10mb' }));
  app.use(express.urlencoded({ extended: true, limit: '10mb' }));
  app.use(requestLogger);

  // Health Endpoint
  app.get('/', (req: Request, res: Response) => {
    res.json({
      status: 'online',
      service: 'GlanceHealth Mobile Backend API',
      version: '1.0.0',
      timestamp: new Date().toISOString(),
    });
  });
  app.get('/api/health', (req: Request, res: Response) => healthController.getHealthStatus(req, res));

  // Module V1 API Routes
  app.use('/api/v1/auth', authRoutes);
  app.use('/api/v1/scans', scansRoutes);
  app.use('/api/v1/users', usersRoutes);
  app.use('/api/v1/vitals', vitalsRoutes);
  app.use('/api/v1/reports', reportsRoutes);

  // Global Exception Error Handler
  app.use(errorHandler);

  return app;
}

export default createApplication();
