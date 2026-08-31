import { Request, Response } from 'express';
import mongoose from 'mongoose';

export class HealthController {
  public getHealthStatus(req: Request, res: Response) {
    const isDbConnected = mongoose.connection.readyState === 1;

    res.json({
      status: isDbConnected ? 'healthy' : 'degraded',
      service: 'glance-scan-backend',
      database: isDbConnected ? 'connected' : 'disconnected',
      uptime: process.uptime(),
      timestamp: new Date().toISOString(),
    });
  }
}

export const healthController = new HealthController();
