import mongoose, { Schema, Document } from 'mongoose';

export type SecurityEventType =
  | 'PASSWORD_LOGIN'
  | 'PASSWORD_LOGIN_FAILED'
  | 'BIOMETRIC_ENABLED'
  | 'BIOMETRIC_DISABLED'
  | 'BIOMETRIC_LOGIN_SUCCESS'
  | 'BIOMETRIC_LOGIN_FAILED'
  | 'DEVICE_REGISTERED'
  | 'DEVICE_REVOKED'
  | 'LOGOUT'
  | 'PASSWORD_RESET_REQUEST'
  | 'PASSWORD_RESET_SUCCESS';

export interface ISecurityEvent extends Document {
  userId?: string;
  deviceId?: string;
  eventType: SecurityEventType;
  metadata?: Record<string, any>;
  ip?: string;
  userAgent?: string;
  createdAt: Date;
}

const SecurityEventSchema: Schema = new Schema(
  {
    userId: {
      type: String,
      index: true,
    },
    deviceId: {
      type: String,
      index: true,
    },
    eventType: {
      type: String,
      required: true,
      enum: [
        'PASSWORD_LOGIN',
        'PASSWORD_LOGIN_FAILED',
        'BIOMETRIC_ENABLED',
        'BIOMETRIC_DISABLED',
        'BIOMETRIC_LOGIN_SUCCESS',
        'BIOMETRIC_LOGIN_FAILED',
        'DEVICE_REGISTERED',
        'DEVICE_REVOKED',
        'LOGOUT',
        'PASSWORD_RESET_REQUEST',
        'PASSWORD_RESET_SUCCESS',
      ],
      index: true,
    },
    metadata: {
      type: Schema.Types.Mixed,
      default: {},
    },
    ip: {
      type: String,
      default: '127.0.0.1',
    },
    userAgent: {
      type: String,
      default: 'GlanceHealth-Mobile/2.4.0',
    },
    createdAt: {
      type: Date,
      default: Date.now,
      index: true,
    },
  },
  { timestamps: false }
);

SecurityEventSchema.index({ userId: 1, eventType: 1, createdAt: -1 });

export const SecurityEvent = mongoose.model<ISecurityEvent>('SecurityEvent', SecurityEventSchema);

/**
 * Audit Logging Helper Function
 */
export async function logSecurityEvent(params: {
  userId?: string;
  deviceId?: string;
  eventType: SecurityEventType;
  metadata?: Record<string, any>;
  ip?: string;
  userAgent?: string;
}): Promise<void> {
  try {
    if (mongoose.connection.readyState === 1) {
      await SecurityEvent.create({
        userId: params.userId,
        deviceId: params.deviceId,
        eventType: params.eventType,
        metadata: params.metadata || {},
        ip: params.ip || '127.0.0.1',
        userAgent: params.userAgent || 'GlanceHealth-Mobile/2.4.0',
        createdAt: new Date(),
      });
    }
  } catch (err) {
    // Non-blocking background log
    console.warn(`[SecurityAudit] Failed to persist event ${params.eventType}:`, err);
  }
}
