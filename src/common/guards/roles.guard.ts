import { Response, NextFunction } from 'express';
import { AuthenticatedRequest } from './auth.guard';

export function rolesGuard(allowedRoles: string[]) {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    const userRole = req.user?.role || 'patient';

    if (!allowedRoles.includes(userRole)) {
      res.status(403).json({ status: 'error', message: 'Forbidden. Insufficient permissions.' });
      return;
    }

    next();
  };
}
