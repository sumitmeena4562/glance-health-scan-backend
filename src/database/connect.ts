import mongoose from 'mongoose';

export let isMongoConnected = false;

export const connectDatabase = async (): Promise<void> => {
  const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/healthos_db';

  try {
    mongoose.set('strictQuery', false);
    await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 4000,
    });
    isMongoConnected = true;
    console.log(`🍃 Connected to HealthOS MongoDB: ${mongoUri}`);
  } catch (error) {
    isMongoConnected = false;
    console.warn(`⚠️ MongoDB Connection Failed (${mongoUri}). Running in-memory database fallback mode.`);
  }
};
