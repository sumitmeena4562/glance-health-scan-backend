import { envConfig } from './env.config';

export const databaseConfig = {
  uri: envConfig.mongoUri,
  options: {
    autoIndex: true,
    serverSelectionTimeoutMS: 5000,
    socketTimeoutMS: 45000,
  },
};
