import { Router, Request, Response, NextFunction } from 'express';
import { ChannelModel } from '@yt/db';
import { z } from 'zod';

const createChannelSchema = z.object({
  name: z.string().min(1),
  slug: z.string().min(1).optional(),
  description: z.string().optional(),
  category: z.string().min(1),
  tags: z.string().min(1),
  url: z.string().url()
});

function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

export function channelRouter(): Router {
  const router = Router();

  router.get('/', async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { q, tag, category } = req.query as Record<string, string | undefined>;

      const filter: any = {};
      if (q) filter.name = { $regex: q, $options: 'i' };
      if (tag) filter.tags = { $regex: `^${tag}$`, $options: 'i' };
      if (category) filter.category = { $regex: `^${category}$`, $options: 'i' };

      const channels = await ChannelModel.find(filter)
        .sort({ createdAt: -1 })
        .lean();
      res.json(channels);
    } catch (err) {
      next(err);
    }
  });

  router.post('/', async (req: Request, res: Response, next: NextFunction) => {
    try {
      const parsed = createChannelSchema.safeParse(req.body);
      if (!parsed.success) return res.status(400).json({ error: parsed.error.flatten() });

      const data = parsed.data;
      const slug = data.slug ?? slugify(data.name);
      const doc = await ChannelModel.create({
        ...data,
        slug
      });
      res.status(201).json(doc);
    } catch (err: any) {
      if (err && err.code === 11000) {
        return res.status(409).json({ error: 'Slug already exists' });
      }
      next(err);
    }
  });

  return router;
}

