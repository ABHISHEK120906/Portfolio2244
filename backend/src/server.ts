import app from './app';
import { env } from './config/env';
import { prisma } from './lib/prisma';

if (!process.env.VERCEL) {
  const server = app.listen(env.PORT, () => {
    console.log(`My Digital Universe API running on port ${env.PORT} (${env.NODE_ENV})`);
  });

  async function shutdown(signal: string) {
    console.log(`${signal} received. Shutting down gracefully...`);
    server.close(async () => {
      await prisma.$disconnect();
      process.exit(0);
    });
  }

  process.on('SIGINT', () => shutdown('SIGINT'));
  process.on('SIGTERM', () => shutdown('SIGTERM'));
}

export default app;
