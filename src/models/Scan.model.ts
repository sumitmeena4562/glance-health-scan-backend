import mongoose, { Schema, Document } from 'mongoose';

export interface IScan extends Document {
  userId?: string;
  userEmail?: string;
  heartRate: number;
  spo2: number;
  hrv: number;
  breathingRate: number;
  bpSystolic: number;
  bpDiastolic: number;
  readinessScore: number;
  signalQuality: 'Optimal' | 'Good' | 'Fair';
  scannedAt: Date;
  createdAt: Date;
}

const ScanSchema: Schema = new Schema(
  {
    userId: { type: String, default: 'anonymous_patient' },
    userEmail: { type: String, default: 'patient@healthos.ai' },
    heartRate: { type: Number, required: true },
    spo2: { type: Number, required: true },
    hrv: { type: Number, required: true },
    breathingRate: { type: Number, required: true },
    bpSystolic: { type: Number, required: true },
    bpDiastolic: { type: Number, required: true },
    readinessScore: { type: Number, required: true },
    signalQuality: { type: String, enum: ['Optimal', 'Good', 'Fair'], default: 'Optimal' },
    scannedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

export const Scan = mongoose.model<IScan>('Scan', ScanSchema);
