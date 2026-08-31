import { Router } from 'express';
import { authController } from './auth.controller';
import { authGuard } from '../../common/guards/auth.guard';

const router = Router();

// ==========================================
// 1. NORMAL AUTHENTICATION
// ==========================================
router.post('/login', (req, res, next) => authController.login(req, res, next));
router.post('/register', (req, res, next) => authController.register(req, res, next));
router.post('/refresh', (req, res, next) => authController.refreshToken(req, res, next));
router.post('/logout', authGuard, (req, res, next) => authController.logout(req, res, next));
router.post('/logout-all', authGuard, (req, res, next) => authController.logoutAllDevices(req, res, next));
router.post('/forgot-password', (req, res, next) => authController.forgotPassword(req, res, next));
router.post('/reset-password', (req, res, next) => authController.resetPassword(req, res, next));
router.post('/otp/verify', (req, res, next) => authController.verifyOtp(req, res, next));
router.get('/me', authGuard, (req, res, next) => authController.getProfile(req, res, next));

// ==========================================
// 2. DEVICE MANAGEMENT
// ==========================================
router.post('/devices/register', authGuard, (req, res, next) => authController.registerDevice(req, res, next));
router.post('/device-register', authGuard, (req, res, next) => authController.registerDevice(req, res, next));
router.get('/devices', authGuard, (req, res, next) => authController.listDevices(req, res, next));
router.delete('/devices/:deviceId', authGuard, (req, res, next) => authController.revokeDevice(req, res, next));

// ==========================================
// 3. BIOMETRIC CHALLENGE/RESPONSE AUTHENTICATION
// ==========================================
router.post('/biometric/register', authGuard, (req, res, next) => authController.registerBiometricKey(req, res, next));
router.post('/biometric/register-key', authGuard, (req, res, next) => authController.registerBiometricKey(req, res, next));
router.post('/biometric/challenge', (req, res, next) => authController.generateBiometricChallenge(req, res, next));
router.post('/biometric/verify', (req, res, next) => authController.verifyBiometricLogin(req, res, next));
router.post('/biometric/verify-login', (req, res, next) => authController.verifyBiometricLogin(req, res, next));
router.delete('/biometric', authGuard, (req, res, next) => authController.disableBiometric(req, res, next));

export default router;
