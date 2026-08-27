import express, { Express, Request, Response } from 'express';
import cors from 'cors';

const app: Express = express();

// Middleware
app.use(cors());
app.use(express.json());

// Basic Root & Health Routes
app.get('/', (req: Request, res: Response) => {
  res.json({
    status: 'online',
    service: 'Glance Health Scan Backend API',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
  });
});

app.get('/api/health', (req: Request, res: Response) => {
  res.json({ status: 'ok', uptime: process.uptime() });
});

// Sample Scans Endpoint
app.get('/api/v1/scans', (req: Request, res: Response) => {
  res.json({
    success: true,
    data: [
      {
        id: 'scan_001',
        heartRate: 74,
        spo2: 99,
        hrv: 62,
        readinessScore: 91,
        createdAt: new Date().toISOString(),
      },
    ],
  });
});

export default app;
