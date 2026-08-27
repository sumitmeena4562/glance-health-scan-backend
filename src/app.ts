import express, { Express, Request, Response } from 'express';
import cors from 'cors';
import authRoutes from './routes/auth.routes.js';
import scanRoutes from './routes/scan.routes.js';

const app: Express = express();

// Middleware
app.use(cors({ origin: '*' }));
app.use(express.json());

// Root Health Check
app.get('/', (req: Request, res: Response) => {
  res.json({
    status: 'online',
    service: 'Glance Health Scan Backend API',
    database: 'HealthOS MongoDB (mongodb://localhost:27017/healthos_db)',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
  });
});

app.get('/api/health', (req: Request, res: Response) => {
  res.json({ status: 'ok', uptime: process.uptime() });
});

// API Routes V1
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/scans', scanRoutes);

export default app;
