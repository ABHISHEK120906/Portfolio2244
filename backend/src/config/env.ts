import dotenv from 'dotenv';
import { z } from 'zod';

dotenv.config();

const envSchema = z.object({
  DATABASE_URL: z.string().min(1, 'DATABASE_URL is required'),
  PORT: z.coerce.number().int().positive().default(5000),
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  CORS_ORIGIN: z.string().default('http://localhost:5173'),
  JWT_SECRET: z.string().min(16, 'JWT_SECRET must be at least 16 characters long'),
  JWT_EXPIRES_IN: z.string().default('7d'),
  GITHUB_USERNAME: z.string().optional(),
});

const parsed = envSchema.safeParse(process.env);
const isServerless = Boolean(process.env.VERCEL);

export const envConfigErrors: Record<string, string[]> | null = parsed.success
  ? null
  : parsed.error.flatten().fieldErrors;

if (!parsed.success) {
  console.error('Invalid environment configuration:');
  console.error(envConfigErrors);
  if (!isServerless) {
    process.exit(1);
  }
}

const rawCorsOrigin = parsed.success
  ? parsed.data.CORS_ORIGIN
  : process.env.CORS_ORIGIN || 'http://localhost:5173';

const dynamicVercelOrigins = [
  process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : '',
  process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : '',
].filter(Boolean);

export const env = {
  DATABASE_URL: parsed.success ? parsed.data.DATABASE_URL : process.env.DATABASE_URL ?? '',
  PORT: parsed.success ? parsed.data.PORT : Number(process.env.PORT) || 5000,
  NODE_ENV: parsed.success
    ? parsed.data.NODE_ENV
    : (process.env.NODE_ENV as 'development' | 'production' | 'test') || 'production',
  CORS_ORIGIN: rawCorsOrigin,
  JWT_SECRET: parsed.success ? parsed.data.JWT_SECRET : process.env.JWT_SECRET ?? '',
  JWT_EXPIRES_IN: parsed.success ? parsed.data.JWT_EXPIRES_IN : process.env.JWT_EXPIRES_IN || '7d',
  GITHUB_USERNAME: parsed.success ? parsed.data.GITHUB_USERNAME : process.env.GITHUB_USERNAME,
  corsOrigins: Array.from(
    new Set([
      ...rawCorsOrigin
        .split(',')
        .map((origin) => origin.trim())
        .filter(Boolean),
      ...dynamicVercelOrigins,
    ])
  ),
};
