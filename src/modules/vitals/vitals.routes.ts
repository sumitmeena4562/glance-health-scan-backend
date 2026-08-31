import { Router } from 'express';
import { vitalsController } from './vitals.controller';
import { authGuard } from '../../common/guards/auth.guard';

const router = Router();

router.get('/latest', authGuard, (req, res, next) => vitalsController.getLatestVitals(req, res, next));

export default router;
