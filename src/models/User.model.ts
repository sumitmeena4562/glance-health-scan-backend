import mongoose, { Schema, Document } from 'mongoose';

export interface IUser extends Document {
  uuid?: string;
  name: string;
  email: string;
  password?: string;
  phone?: string;
  age?: number;
  gender?: 'male' | 'female' | 'other';
  role: 'patient' | 'doctor' | 'admin';
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema: Schema = new Schema(
  {
    uuid: {
      type: String,
      default: () => `usr_${Date.now()}_${Math.random().toString(36).substring(2, 8)}`,
      sparse: true,
      index: true,
    },
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true },
    phone: { type: String, default: '' },
    age: { type: Number, default: 28 },
    gender: { type: String, enum: ['male', 'female', 'other'], default: 'male' },
    role: { type: String, enum: ['patient', 'doctor', 'admin'], default: 'patient' },
  },
  { timestamps: true }
);

export const User = mongoose.model<IUser>('User', UserSchema);
