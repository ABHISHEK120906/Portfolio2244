import type { Request, Response, NextFunction } from 'express';
import { Prisma } from '@prisma/client';
import { ZodError } from 'zod';
import { env } from '../config/env';

export class AppError extends Error {
  statusCode: number;

  constructor(message: string, statusCode = 400) {
    super(message);
    this.statusCode = statusCode;
    Object.setPrototypeOf(this, AppError.prototype);
  }
}

export function notFoundHandler(_req: Request, res: Response): void {
  res.status(404).json({ error: 'API route not found.' });
}

export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  if (err instanceof AppError) {
    res.status(err.statusCode).json({ error: err.message });
    return;
  }

  if (err instanceof ZodError) {
    res.status(400).json({
      error: 'Validation failed.',
      details: err.flatten().fieldErrors,
    });
    return;
  }

  if (err instanceof Prisma.PrismaClientInitializationError) {
    console.error('Prisma initialization error:', err.message);
    res.status(503).json({
      error: 'Database connection failed. Verify DATABASE_URL and ensure Neon PostgreSQL is running.',
    });
    return;
  }

  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    if (err.code === 'P2002') {
      res.status(409).json({ error: 'A record with this unique value already exists.' });
      return;
    }
    if (err.code === 'P2025') {
      res.status(404).json({ error: 'Requested record was not found.' });
      return;
    }
    res.status(400).json({ error: 'Database operation failed.' });
    return;
  }

  if (env.NODE_ENV === 'development') {
    console.error('Unhandled error:', err);
  } else {
    console.error('Unhandled error:', err instanceof Error ? err.message : 'Unknown error');
  }

  res.status(500).json({ error: 'Internal server error.' });
}
