import dotenv from 'dotenv';
import { z } from 'zod';
import path from 'path';
import fs from 'fs';

// Load .env from cwd, and if missing, try parent dirs (monorepo root)
const candidates = [
  path.resolve(process.cwd(), '.env'),
  path.resolve(process.cwd(), '../.env'),
  path.resolve(process.cwd(), '../../.env')
];

for (const candidate of candidates) {
  if (fs.existsSync(candidate)) {
    dotenv.config({ path: candidate });
    break;
  }
}

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.string().default('4000'),
  MONGODB_URI: z.union([
    z.string().startsWith('mongodb://'),
    z.string().startsWith('mongodb+srv://')
  ]),
  MONGODB_DB_NAME: z.string().default('yt_channel')
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  console.error('Invalid environment variables:', parsed.error.flatten().fieldErrors);
  // eslint-disable-next-line no-process-exit
  process.exit(1);
}

export const env = parsed.data;

