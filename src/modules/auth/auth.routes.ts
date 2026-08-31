import { Router } from 'express';
import { authController } from './auth.controller';
import { authGuard } from '../../common/guards/auth.guard';

const router = Router();

router.post('/login', (req, res, next) => authController.login(req, res, next));
router.post('/register', (req, res, next) => authController.register(req, res, next));
router.post('/forgot-password', (req, res, next) => authController.forgotPassword(req, res, next));
router.post('/reset-password', (req, res, next) => authController.resetPassword(req, res, next));
router.post('/device-register', authGuard, (req, res, next) => authController.registerDevice(req, res, next));
router.get('/me', authGuard, (req, res, next) => authController.getProfile(req, res, next));

export default router;
