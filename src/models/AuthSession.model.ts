import mongoose, { Schema, Document } from 'mongoose';

export interface IAuthSession extends Document {
  userId: string;
  deviceId: string;
  accessTokenHash?: string;
  refreshTokenHash?: string;
  ip?: string;
  userAgent?: string;
  expiresAt: Date;
  lastUsedAt: Date;
  revokedAt?: Date;
  status: 'active' | 'expired' | 'revoked';
  createdAt: Date;
  updatedAt: Date;
}

const AuthSessionSchema: Schema = new Schema(
  {
    userId: {
      type: String,
      required: true,
      index: true,
    },
    deviceId: {
      type: String,
      required: true,
      index: true,
    },
    accessTokenHash: {
      type: String,
      trim: true,
    },
    refreshTokenHash: {
      type: String,
      trim: true,
    },
    ip: {
      type: String,
      default: '127.0.0.1',
    },
    userAgent: {
      type: String,
      default: 'GlanceHealth-Mobile/2.4.0',
    },
    expiresAt: {
      type: Date,
      required: true,
      index: { expires: 0 }, // MongoDB TTL auto-cleanup on expiry
    },
    lastUsedAt: {
      type: Date,
      default: Date.now,
    },
    revokedAt: {
      type: Date,
    },
    status: {
      type: String,
      enum: ['active', 'expired', 'revoked'],
      default: 'active',
      index: true,
    },
  },
  { timestamps: true }
);

AuthSessionSchema.index({ userId: 1, deviceId: 1, status: 1 });

export const AuthSession = mongoose.model<IAuthSession>('AuthSession', AuthSessionSchema);
