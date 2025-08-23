import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { env } from './config/index.js';
import { logger } from './logger.js';
import { connectToDatabase } from './db.js';
import { createRouter } from './routes/index.js';

async function bootstrap() {
  await connectToDatabase();

  const app = express();

  app.use(helmet());
  app.use(cors());
  app.use(express.json({ limit: '1mb' }));
  app.use(morgan('tiny'));

  app.get('/health', (_req: Request, res: Response) => {
    res.json({ status: 'ok' });
  });

  app.use('/api', createRouter());

  app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
    logger.error({ err }, 'Unhandled error');
    res.status(500).json({ error: 'Internal Server Error' });
  });

  const port = Number(env.PORT) || 4000;
  app.listen(port, () => logger.info(`API listening on http://localhost:${port}`));
}

bootstrap().catch((error) => {
  logger.error({ error }, 'Failed to start API');
  // eslint-disable-next-line no-process-exit
  process.exit(1);
});
