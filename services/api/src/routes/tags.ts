import { Router, Request, Response, NextFunction } from 'express';
import { TagModel } from '@yt/db';
import { z } from 'zod';

const createTagSchema = z.object({
  name: z.string().min(1),
  slug: z.string().min(1).optional()
});

function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

export function tagRouter(): Router {
  const router = Router();

  router.get('/', async (_req: Request, res: Response, next: NextFunction) => {
    try {
      const tags = await TagModel.find().sort({ name: 1 }).lean();
      res.json(tags);
    } catch (err) {
      next(err);
    }
  });

  router.post('/', async (req: Request, res: Response, next: NextFunction) => {
    try {
      const parsed = createTagSchema.safeParse(req.body);
      if (!parsed.success) return res.status(400).json({ error: parsed.error.flatten() });
      const payload = parsed.data;
      const slug = payload.slug ?? slugify(payload.name);
      const created = await TagModel.create({ ...payload, slug });
      res.status(201).json(created);
    } catch (err: any) {
      if (err && err.code === 11000) {
        return res.status(409).json({ error: 'Slug already exists' });
      }
      next(err);
    }
  });

  return router;
}

