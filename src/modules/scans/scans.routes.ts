import { Router } from 'express';
import { scansController } from './scans.controller';
import { authGuard } from '../../common/guards/auth.guard';

const router = Router();

router.post('/', authGuard, (req, res, next) => scansController.createScan(req, res, next));
router.get('/', authGuard, (req, res, next) => scansController.getUserScans(req, res, next));
router.get('/:id', authGuard, (req, res, next) => scansController.getScanById(req, res, next));

export default router;
