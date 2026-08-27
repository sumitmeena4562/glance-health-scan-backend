import { Router, Request, Response } from 'express';
import { Scan } from '../models/Scan.model.js';
import { isMongoConnected } from '../database/connect.js';

const router = Router();

// Memory store fallback
const memoryScans: any[] = [
  {
    _id: 'scan_init_01',
    heartRate: 74,
    spo2: 99,
    hrv: 62,
    breathingRate: 15,
    bpSystolic: 116,
    bpDiastolic: 74,
    readinessScore: 91,
    signalQuality: 'Optimal',
    scannedAt: new Date(),
  },
];

// GET /api/v1/scans - Get all scan history
router.get('/', async (req: Request, res: Response) => {
  try {
    let scans: any[] = [];
    if (isMongoConnected) {
      scans = await Scan.find().sort({ scannedAt: -1 }).limit(20);
    } else {
      scans = memoryScans;
    }

    res.json({
      success: true,
      count: scans.length,
      data: scans,
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message || 'Failed to fetch scans' });
  }
});

// POST /api/v1/scans - Store new rPPG scan result
router.post('/', async (req: Request, res: Response) => {
  try {
    const { heartRate, spo2, hrv, breathingRate, bpSystolic, bpDiastolic, readinessScore, signalQuality, userEmail } = req.body;

    if (!heartRate || !spo2) {
      res.status(400).json({ success: false, message: 'Heart rate and SpO2 are required' });
      return;
    }

    const payload = {
      heartRate: Number(heartRate),
      spo2: Number(spo2),
      hrv: Number(hrv) || 60,
      breathingRate: Number(breathingRate) || 16,
      bpSystolic: Number(bpSystolic) || 118,
      bpDiastolic: Number(bpDiastolic) || 76,
      readinessScore: Number(readinessScore) || 88,
      signalQuality: signalQuality || 'Optimal',
      userEmail: userEmail || 'patient@healthos.ai',
      scannedAt: new Date(),
    };

    let newScan: any;
    if (isMongoConnected) {
      newScan = await Scan.create(payload);
    } else {
      newScan = { _id: `mem_scan_${Date.now()}`, ...payload };
      memoryScans.unshift(newScan);
    }

    res.status(201).json({
      success: true,
      message: 'Scan saved to HealthOS database',
      data: newScan,
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message || 'Failed to save scan' });
  }
});

export default router;
