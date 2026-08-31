import dotenv from 'dotenv';
import app from './app.module';
import { connectDatabase } from './database/connect';
import { envConfig } from './config/env.config';

dotenv.config();

async function bootstrap() {
  try {
    // 1. Connect MongoDB
    await connectDatabase();

    // 2. Start HTTP Server
    app.listen(envConfig.port, () => {
      console.log(`🚀 GlanceHealth Backend Server running on http://localhost:${envConfig.port}`);
      console.log(`📡 AI Engine Client configured for: ${envConfig.aiEngineUrl}`);
    });
  } catch (error) {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  }
}

bootstrap();
