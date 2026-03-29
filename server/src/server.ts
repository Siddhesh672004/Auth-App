import dotenv from 'dotenv';
dotenv.config();

import app from './app';
import connectDB from './config/db';
import { logInfo } from './utils/logger';

const PORT = process.env.PORT || 5000;

const startServer = async (): Promise<void> => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      logInfo(`Server is running on port ${PORT}`, 'Server');
      logInfo(`API Documentation available at http://localhost:${PORT}/api/v1/docs`, 'Server');
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();

process.on('unhandledRejection', (err: Error) => {
  console.error('UNHANDLED REJECTION! Shutting down...');
  console.error(err.name, err.message);
  process.exit(1);
});

process.on('SIGTERM', () => {
  console.log('SIGTERM RECEIVED. Shutting down gracefully');
  process.exit(0);
});
