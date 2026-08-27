import dotenv from 'dotenv';
import app from './app.js';
import { connectDatabase } from './database/connect.js';

dotenv.config();

const PORT = process.env.PORT || 5000;

// Initialize MongoDB connection and start server
async function startServer() {
  await connectDatabase();

  app.listen(PORT, () => {
    console.log(`🚀 GlanceHealth Backend API running on http://localhost:${PORT}`);
  });
}

startServer();
