import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI === 'your_mongodb_uri' || !process.env.MONGODB_URI
  ? 'mongodb://127.0.0.1:27017/kidrove'
  : process.env.MONGODB_URI;

export const connectDB = async (): Promise<void> => {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('MongoDB connected successfully to:', MONGODB_URI);
  } catch (error) {
    console.error('Database connection error:', error);
    process.exit(1);
  }
};
