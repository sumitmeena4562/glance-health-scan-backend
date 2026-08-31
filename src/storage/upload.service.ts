import fs from 'fs';
import path from 'path';
import { storageConfig } from '../config/storage.config';

export class UploadService {
  constructor() {
    if (!fs.existsSync(storageConfig.uploadPath)) {
      fs.mkdirSync(storageConfig.uploadPath, { recursive: true });
    }
  }

  public async saveBase64Frame(base64Data: string, filename: string): Promise<string> {
    const buffer = Buffer.from(base64Data.replace(/^data:image\/\w+;base64,/, ''), 'base64');
    const filePath = path.join(storageConfig.uploadPath, filename);
    await fs.promises.writeFile(filePath, buffer);
    return filePath;
  }
}

export const uploadService = new UploadService();
