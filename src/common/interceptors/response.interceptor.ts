import { Response } from 'express';

export function sendSuccessResponse(res: Response, data: any, statusCode: number = 200, message?: string) {
  res.status(statusCode).json({
    status: 'success',
    statusCode,
    message: message || 'Operation completed successfully',
    data,
    timestamp: new Date().toISOString(),
  });
}
