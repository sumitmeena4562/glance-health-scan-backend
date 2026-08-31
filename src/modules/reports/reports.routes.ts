import { Router } from 'express';
import { reportsController } from './reports.controller';
import { authGuard } from '../../common/guards/auth.guard';

const router = Router();

router.get('/', authGuard, (req, res, next) => reportsController.getReports(req, res, next));

export default router;
