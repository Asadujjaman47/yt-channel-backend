import { Router } from 'express';
import { categoryRouter } from './categories.js';
import { tagRouter } from './tags.js';
import { channelRouter } from './channels.js';

export function createRouter(): Router {
  const router = Router();
  router.use('/categories', categoryRouter());
  router.use('/tags', tagRouter());
  router.use('/channels', channelRouter());
  return router;
}

