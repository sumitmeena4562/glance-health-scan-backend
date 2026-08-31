import { Response, NextFunction } from 'express';
import { AuthenticatedRequest } from '../../common/guards/auth.guard';
import { Scan } from '../../models/Scan.model';
import { aiService } from '../../ai/ai.service';
import { ApiException } from '../../common/exceptions/api.exception';

export class ScansController {
  public async createScan(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      const { heartRate, spo2, hrv, breathingRate, bpSystolic, bpDiastolic, readinessScore, frames } = req.body;
      const userId = req.user?.userId || 'guest-patient';

      // 1. Process AI Engine Vitals Telemetry (If frames provided)
      let aiResult = null;
      if (frames && Array.isArray(frames) && frames.length > 0) {
        aiResult = await aiService.processScanVitals({
          scanId: `scan-${Date.now()}`,
          frames: frames.map((f: string, i: number) => ({ frameBase64: f, timestampMs: i * 100 })),
          durationSeconds: 30,
        });
      }

      // 2. Persist Scan in MongoDB
      const newScan = await Scan.create({
        userId,
        heartRate: aiResult?.heartRate || heartRate || 74,
        spo2: aiResult?.spo2Estimate || spo2 || 99,
        hrv: aiResult?.hrvSdnn || hrv || 62,
        breathingRate: aiResult?.respirationRate || breathingRate || 15,
        bpSystolic: bpSystolic || 116,
        bpDiastolic: bpDiastolic || 74,
        readinessScore: readinessScore || 91,
        scannedAt: new Date(),
      });

      res.status(201).json({
        status: 'success',
        scan: newScan,
        aiTelemetry: aiResult,
      });
    } catch (err) {
      next(err);
    }
  }

  public async getUserScans(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      const userId = req.user?.userId || 'guest-patient';
      const scans = await Scan.find({ userId }).sort({ scannedAt: -1 }).limit(20);

      res.json({
        status: 'success',
        count: scans.length,
        scans,
      });
    } catch (err) {
      next(err);
    }
  }

  public async getScanById(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const scan = await Scan.findById(id);
      if (!scan) {
        throw new ApiException('Scan record not found', 404);
      }

      res.json({
        status: 'success',
        scan,
      });
    } catch (err) {
      next(err);
    }
  }
}

export const scansController = new ScansController();
