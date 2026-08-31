import { Response, NextFunction } from 'express';
import { AuthenticatedRequest } from '../../common/guards/auth.guard';
import { usersService } from './users.service';
import { sendSuccessResponse } from '../../common/interceptors/response.interceptor';
import { ApiException } from '../../common/exceptions/api.exception';

export class UsersController {
  public async getProfile(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      const userId = req.user?.userId;
      if (!userId) throw new ApiException('Unauthorized', 401);

      const user = await usersService.getUserById(userId);
      if (!user) throw new ApiException('User not found', 404);

      sendSuccessResponse(res, user);
    } catch (err) {
      next(err);
    }
  }

  public async updateProfile(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      const userId = req.user?.userId;
      if (!userId) throw new ApiException('Unauthorized', 401);

      const updated = await usersService.updateUserProfile(userId, req.body);
      sendSuccessResponse(res, updated, 200, 'Profile updated successfully');
    } catch (err) {
      next(err);
    }
  }
}

export const usersController = new UsersController();
