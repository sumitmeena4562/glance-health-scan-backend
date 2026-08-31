import mongoose, { Schema, Document } from 'mongoose';

export interface IUser extends Document {
  uuid?: string;
  employeeId?: string;
  app: string;
  appSource?: string;
  name: string;
  email: string;
  password?: string;
  phone?: string;
  age?: number;
  gender?: 'male' | 'female' | 'other';
  role: 'patient' | 'doctor' | 'admin' | 'employee';
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema: Schema = new Schema(
  {
    uuid: {
      type: String,
      default: () => `usr_${Date.now()}_${Math.random().toString(36).substring(2, 10)}`,
      sparse: true,
    },
    employeeId: {
      type: String,
      default: () => `GH_${Date.now()}_${Math.floor(1000 + Math.random() * 9000)}`,
      sparse: true,
    },
    app: {
      type: String,
      default: 'glance_health',
      trim: true,
      index: true,
    },
    appSource: {
      type: String,
      default: 'glance_health_mobile',
      trim: true,
    },
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true },
    phone: { type: String, default: '', trim: true },
    age: { type: Number, default: 28 },
    gender: { type: String, enum: ['male', 'female', 'other'], default: 'male' },
    role: { type: String, enum: ['patient', 'doctor', 'admin', 'employee'], default: 'patient' },
  },
  { timestamps: true }
);

export const User = mongoose.model<IUser>('User', UserSchema);
