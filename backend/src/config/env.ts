import dotenv from 'dotenv';
import { z } from 'zod';

// Support running from repo root or from the backend workspace.
dotenv.config({ path: '../.env' });
dotenv.config({ path: '.env', override: false });

const envSchema = z.object({
  NODE_ENV: z.string().default('development'),
  PORT: z.coerce.number().default(4000),
  DATABASE_URL: z.string().min(1, 'DATABASE_URL is required'),
  JWT_SECRET: z.string().min(24, 'JWT_SECRET must be at least 24 characters'),
  OPENAI_API_KEY: z.string().optional(),
  OPENAI_MODEL: z.string().default('gpt-4o-mini'),
  FRONTEND_ORIGIN: z.string().default('http://localhost:3000')
});

export const env = envSchema.parse(process.env);
