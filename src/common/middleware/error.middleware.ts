import { Request, Response, NextFunction } from 'express';
import { ApiException } from '../exceptions/api.exception';

export function errorHandler(
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
) {
  const statusCode = err instanceof ApiException ? err.statusCode : err.status || 500;
  const message = err.message || 'Internal Server Error';

  console.error(`[ERROR] ${req.method} ${req.path} - ${statusCode}: ${message}`);

  res.status(statusCode).json({
    status: 'error',
    statusCode,
    message,
    details: err.details || null,
    timestamp: new Date().toISOString(),
  });
}
