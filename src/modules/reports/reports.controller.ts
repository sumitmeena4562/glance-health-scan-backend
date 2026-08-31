import { Response, NextFunction } from 'express';
import { AuthenticatedRequest } from '../../common/guards/auth.guard';
import { sendSuccessResponse } from '../../common/interceptors/response.interceptor';

export class ReportsController {
  public async getReports(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      const reports = [
        {
          id: 'rep-1',
          title: 'Full Optical rPPG Telemetry Report',
          date: new Date().toISOString(),
          type: 'Complete Cardiovascular & HRV Waveform',
          status: 'Ready',
          size: '2.4 MB PDF',
          overallScore: 91,
          summaryText: 'Cardiovascular stability and autonomic baseline are in healthy clinical ranges.',
        },
        {
          id: 'rep-2',
          title: 'Weekly Vitals Baseline Summary',
          date: new Date(Date.now() - 6 * 86400000).toISOString(),
          type: 'Resting Pulse, SpO2 & Breathing Baseline',
          status: 'Ready',
          size: '1.8 MB PDF',
          overallScore: 88,
          summaryText: 'Stable resting heart rate and blood oxygen levels throughout the week.',
        },
      ];

      sendSuccessResponse(res, reports);
    } catch (err) {
      next(err);
    }
  }
}

export const reportsController = new ReportsController();
