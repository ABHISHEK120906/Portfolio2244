import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import path from 'path';
import { env, envConfigErrors } from './config/env';
import publicRoutes from './routes/publicRoutes';
import authRoutes from './routes/authRoutes';
import adminRoutes from './routes/adminRoutes';
import { AppError, errorHandler, notFoundHandler } from './middleware/errorHandler';

const app = express();

app.set('trust proxy', 1);

app.use(
  helmet({
    crossOriginResourcePolicy: { policy: 'cross-origin' },
  })
);

app.use(
  cors({
    origin: (origin, callback) => {
      if (
        !origin ||
        env.corsOrigins.includes(origin) ||
        env.corsOrigins.includes('*') ||
        (process.env.VERCEL && origin.endsWith('.vercel.app'))
      ) {
        callback(null, true);
        return;
      }
      callback(new AppError('Origin not allowed by CORS.', 403));
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  })
);

app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true, limit: '1mb' }));
app.use(cookieParser());

// Fail fast with a clear JSON message if required serverless env vars are missing
app.use((req, res, next) => {
  if (envConfigErrors && req.path.startsWith('/api')) {
    const missing = Object.keys(envConfigErrors).join(', ');
    res.status(500).json({
      error: `Server environment is missing or invalid: ${missing}. Configure these variables in Vercel Project Settings and redeploy.`,
      details: envConfigErrors,
    });
    return;
  }
  next();
});

// Strictly block direct static access to private certificates & marksheets
app.use('/uploads/documents', (_req, res) => {
  res.status(403).json({ error: 'Direct access to private documents is forbidden.' });
});

// Serve public uploaded resume/media files only (resolve both cwd and dist-relative paths for Vercel)
const staticUploadsCandidates = [
  path.resolve(process.cwd(), 'uploads'),
  path.resolve(__dirname, '..', 'uploads'),
  path.resolve(process.cwd(), 'backend', 'uploads'),
];
for (const dir of Array.from(new Set(staticUploadsCandidates))) {
  app.use('/uploads', express.static(dir));
}

app.get('/', (_req, res) => {
  res.json({
    name: 'My Digital Universe API',
    owner: 'Abhishek Mutthalkar',
    status: 'running',
  });
});

app.use('/api', publicRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/admin', adminRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
