import app from './app.js';
import { connectDB } from './config/db.js';
import dotenv from 'dotenv';

dotenv.config();

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  // Connect to database
  await connectDB();

  // Start listening
  app.listen(PORT, () => {
    console.log(`Server is running in dev mode on port ${PORT}`);
  });
};

startServer();
