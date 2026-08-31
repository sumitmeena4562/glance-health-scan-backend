import { Request, Response, NextFunction } from 'express';
import { ApiException } from '../exceptions/api.exception';

export function errorHandler(
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
) {
  let statusCode = err instanceof ApiException ? err.statusCode : err.status || 500;
  let message = err.message || 'Internal Server Error';

  // Handle MongoDB Duplicate Key Error (Code 11000)
  if (err.code === 11000 || err.name === 'MongoServerError' && err.message?.includes('E11000')) {
    statusCode = 409;
    const duplicateKey = err.keyValue ? Object.keys(err.keyValue)[0] : 'field';
    if (duplicateKey === 'email') {
      message = 'An account with this email address is already registered. Please log in.';
    } else {
      message = `An account with this ${duplicateKey} is already registered. Please sign in instead.`;
    }
  } else if (err.name === 'ValidationError') {
    statusCode = 400;
    message = Object.values(err.errors || {})
      .map((val: any) => val.message)
      .join(', ') || 'Validation error in submitted fields';
  } else if (err.name === 'CastError') {
    statusCode = 400;
    message = `Invalid format for resource parameter: ${err.path}`;
  }

  console.error(`[ERROR] ${req.method} ${req.path} - ${statusCode}: ${message}`);

  res.status(statusCode).json({
    status: 'error',
    statusCode,
    message,
    details: err.details || null,
    timestamp: new Date().toISOString(),
  });
}
