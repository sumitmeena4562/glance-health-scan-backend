import path from 'path';
import { envConfig } from './env.config';

export const storageConfig = {
  uploadPath: path.resolve(process.cwd(), envConfig.uploadDir),
  maxSizeBytes: envConfig.maxFileSizeMB * 1024 * 1024,
  allowedMimeTypes: ['image/jpeg', 'image/png', 'image/webp', 'video/mp4'],
};
