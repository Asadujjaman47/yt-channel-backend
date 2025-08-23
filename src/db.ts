import mongoose from 'mongoose';
import { env } from './config/index.js';
import { logger } from './logger.js';

export async function connectToDatabase(): Promise<void> {
  const uri = env.MONGODB_URI;
  const dbName = env.MONGODB_DB_NAME;
  mongoose.set('strictQuery', true);
  await mongoose.connect(uri, { dbName });
  logger.info({ dbName }, 'Connected to MongoDB');
}

export async function disconnectFromDatabase(): Promise<void> {
  await mongoose.disconnect();
}

export * from './models/category.model.js';
export * from './models/channel.model.js';
export * from './models/tag.model.js';
