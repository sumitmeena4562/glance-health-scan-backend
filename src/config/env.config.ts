import dotenv from 'dotenv';

dotenv.config();

export const envConfig = {
  env: process.env.NODE_ENV || 'development',
  port: parseInt(process.env.PORT || '5000', 10),
  mongoUri: process.env.MONGO_URI || 'mongodb://localhost:27017/healthos_db',
  jwtSecret: process.env.JWT_SECRET || 'glance_healthos_super_secret_jwt_key_2026',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
  aiEngineUrl: process.env.AI_ENGINE_URL || 'http://localhost:8000',
  aiEngineTimeout: parseInt(process.env.AI_ENGINE_TIMEOUT || '10000', 10),
  uploadDir: process.env.UPLOAD_DIR || 'uploads',
  maxFileSizeMB: parseInt(process.env.MAX_FILE_SIZE_MB || '10', 10),
};
