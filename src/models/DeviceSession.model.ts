import mongoose, { Schema, Document } from 'mongoose';

export interface IDeviceSession extends Document {
  deviceId: string;
  userId: string;
  platform: 'android' | 'ios' | 'web';
  appVersion: string;
  osVersion: string;
  deviceName: string;
  biometricEnabled: boolean;
  biometricType?: 'FINGERPRINT' | 'FACIAL_RECOGNITION' | 'IRIS' | 'NONE';
  status: 'active' | 'revoked' | 'suspended';
  lastSeenAt: Date;
  createdAt: Date;
  updatedAt: Date;
}

const DeviceSessionSchema: Schema = new Schema(
  {
    deviceId: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },
    userId: {
      type: String,
      required: true,
      index: true,
    },
    platform: {
      type: String,
      enum: ['android', 'ios', 'web'],
      default: 'android',
    },
    appVersion: {
      type: String,
      default: '2.4.0',
    },
    osVersion: {
      type: String,
      default: '',
    },
    deviceName: {
      type: String,
      default: 'Mobile Device',
      trim: true,
    },
    biometricEnabled: {
      type: Boolean,
      default: false,
    },
    biometricType: {
      type: String,
      enum: ['FINGERPRINT', 'FACIAL_RECOGNITION', 'IRIS', 'NONE'],
      default: 'NONE',
    },
    status: {
      type: String,
      enum: ['active', 'revoked', 'suspended'],
      default: 'active',
      index: true,
    },
    lastSeenAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

// Compound index to ensure fast lookup of user devices
DeviceSessionSchema.index({ userId: 1, deviceId: 1 });

export const DeviceSession = mongoose.model<IDeviceSession>('DeviceSession', DeviceSessionSchema);
