import { envConfig } from './env.config';

export const aiConfig = {
  baseUrl: envConfig.aiEngineUrl,
  timeout: envConfig.aiEngineTimeout,
  endpoints: {
    analyzeVitals: '/api/v1/vitals/analyze',
    analyzeExpression: '/api/v1/expression/analyze',
    detectFace: '/api/v1/face/detect',
    healthCheck: '/health',
  },
};
