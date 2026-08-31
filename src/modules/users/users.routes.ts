import { Router } from 'express';
import { usersController } from './users.controller';
import { authGuard } from '../../common/guards/auth.guard';

const router = Router();

router.get('/profile', authGuard, (req, res, next) => usersController.getProfile(req, res, next));
router.put('/profile', authGuard, (req, res, next) => usersController.updateProfile(req, res, next));

export default router;
