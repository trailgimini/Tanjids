import mongoose from 'mongoose';

export const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/random-chat-app');
    console.log('MongoDB connected');
  } catch (error) {
    console.warn('MongoDB connection failed. Running without DB.', error.message);
  }
};
