import { Router, Request, Response, NextFunction } from 'express';
import { ChannelModel } from '@yt/db';
import { slugify } from '@yt/utils';
import { z } from 'zod';

const createChannelSchema = z.object({
  name: z.string().min(1),
  slug: z.string().min(1).optional(),
  description: z.string().optional(),
  category: z.string().min(1),
  tags: z.string().min(1),
  url: z.string().url()
});


export function channelRouter(): Router {
  const router = Router();

router.get("/", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { q } = req.query as Record<string, string | undefined>;

    let query: any = {};

    if (q) {
      const words = q.trim().split(/\s+/); // split input into words
      const filters: any[] = [];

      words.forEach((word) => {
        const regex = new RegExp(`\\b${word}\\b`, "i"); // whole word, case-insensitive
        filters.push({ name: regex });
        filters.push({ tags: regex });
        filters.push({ category: regex });
      });

      query = { $or: filters };
    }

    const channels = await ChannelModel.find(query)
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

