import { Request, Response, NextFunction } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import mongoose from 'mongoose';
import { User } from '../../models/User.model';
import { envConfig } from '../../config/env.config';
import { ApiException } from '../../common/exceptions/api.exception';

export class AuthController {
  public async login(req: Request, res: Response, next: NextFunction) {
    try {
      const { email, password } = req.body;
      if (!email || !password) {
        throw new ApiException('Email and password are required', 400);
      }

      let user: any = null;
      if (mongoose.connection.readyState === 1) {
        user = await User.findOne({ email: email.toLowerCase() });
        if (!user) {
          throw new ApiException('Invalid credentials', 401);
        }

        const isMatch = await bcrypt.compare(password, user.password || '');
        if (!isMatch) {
          throw new ApiException('Invalid credentials', 401);
        }
      } else {
        // Offline / Standalone Fallback User
        user = {
          _id: `usr_demo_${Date.now()}`,
          name: email.split('@')[0] || 'Demo Patient',
          email: email.toLowerCase(),
          role: 'patient',
        };
      }

      const token = jwt.sign(
        { userId: user._id, email: user.email, role: user.role },
        envConfig.jwtSecret as jwt.Secret,
        { expiresIn: '7d' }
      );

      res.json({
        status: 'success',
        token,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
        },
      });
    } catch (err) {
      next(err);
    }
  }

  public async register(req: Request, res: Response, next: NextFunction) {
    try {
      const { name, email, password, phone, age, gender } = req.body;
      if (!name || !email || !password) {
        throw new ApiException('Name, email and password are required', 400);
      }

      let newUser: any;
      if (mongoose.connection.readyState === 1) {
        const existingUser = await User.findOne({ email: email.toLowerCase() });
        if (existingUser) {
          throw new ApiException('User with this email already exists', 409);
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        newUser = await User.create({
          name,
          email: email.toLowerCase(),
          password: hashedPassword,
          phone,
          age,
          gender,
        });
      } else {
        // Offline / Standalone Fallback User
        newUser = {
          _id: `usr_${Date.now()}`,
          name,
          email: email.toLowerCase(),
          role: 'patient',
          phone,
          age,
          gender,
        };
      }

      const token = jwt.sign(
        { userId: newUser._id, email: newUser.email, role: newUser.role },
        envConfig.jwtSecret as jwt.Secret,
        { expiresIn: '7d' }
      );

      res.status(201).json({
        status: 'success',
        token,
        user: {
          id: newUser._id,
          name: newUser.name,
          email: newUser.email,
          role: newUser.role,
        },
      });
    } catch (err) {
      next(err);
    }
  }
}

export const authController = new AuthController();
