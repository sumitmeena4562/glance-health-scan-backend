import mongoose, { Schema, Document } from 'mongoose';

export interface IUserDevice extends Document {
  userId: string;
  deviceId: string;
  platform: 'android' | 'ios' | 'web';
  deviceName: string;
  appVersion: string;
  osVersion: string;
  publicKey?: string;
  keyAlgorithm?: string;
  biometricEnabled: boolean;
  biometricType?: 'FINGERPRINT' | 'FACIAL_RECOGNITION' | 'IRIS' | 'NONE';
  biometricKeyRegisteredAt?: Date;
  status: 'active' | 'revoked' | 'suspended';
  lastSeenAt: Date;
  revokedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const UserDeviceSchema: Schema = new Schema(
  {
    userId: {
      type: String,
      required: true,
      index: true,
    },
    deviceId: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },
    platform: {
      type: String,
      enum: ['android', 'ios', 'web'],
      default: 'android',
    },
    deviceName: {
      type: String,
      default: 'Mobile Device',
      trim: true,
    },
    appVersion: {
      type: String,
      default: '2.4.0',
    },
    osVersion: {
      type: String,
      default: '',
    },
    publicKey: {
      type: String,
      default: '',
      trim: true,
    },
    keyAlgorithm: {
      type: String,
      default: 'ES256',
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
    biometricKeyRegisteredAt: {
      type: Date,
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
    revokedAt: {
      type: Date,
    },
  },
  { timestamps: true }
);

// Compound indexes for rapid lookups and device verification
UserDeviceSchema.index({ userId: 1, deviceId: 1 }, { unique: true });
UserDeviceSchema.index({ deviceId: 1, status: 1 });
UserDeviceSchema.index({ userId: 1, status: 1 });

export const UserDevice = mongoose.model<IUserDevice>('UserDevice', UserDeviceSchema);
export const DeviceSession = UserDevice; // Backwards-compatible alias
