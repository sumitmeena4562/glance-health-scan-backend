import { Response, NextFunction } from 'express';
import { AuthenticatedRequest } from '../../common/guards/auth.guard';
import { Scan } from '../../models/Scan.model';
import { sendSuccessResponse } from '../../common/interceptors/response.interceptor';

export class VitalsController {
  public async getLatestVitals(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      const userId = req.user?.userId || 'guest-patient';
      const latestScan = await Scan.findOne({ userId }).sort({ scannedAt: -1 });

      sendSuccessResponse(res, {
        heartRate: latestScan?.heartRate || 74,
        spo2: latestScan?.spo2 || 99,
        hrv: latestScan?.hrv || 62,
        breathingRate: latestScan?.breathingRate || 15,
        bpSystolic: latestScan?.bpSystolic || 116,
        bpDiastolic: latestScan?.bpDiastolic || 74,
        readinessScore: latestScan?.readinessScore || 91,
        timestamp: latestScan?.scannedAt || new Date(),
      });
    } catch (err) {
      next(err);
    }
  }
}

export const vitalsController = new VitalsController();
