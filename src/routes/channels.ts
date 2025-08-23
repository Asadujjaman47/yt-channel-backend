import { Router, Request, Response, NextFunction } from 'express';
import { ChannelModel } from '../db.js';
import { slugify } from '../utils/index.js';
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
      const { q, category } = req.query as Record<string, any>;
      // pagination params
      const pageParam = (req.query as Record<string, any>).page;
      const limitParam = (req.query as Record<string, any>).limit;
      let page = 1;
      let limit = 20;
      if (typeof pageParam === 'string') {
        const n = parseInt(pageParam, 10);
        if (!Number.isNaN(n) && n > 0) page = n;
      }
      if (typeof limitParam === 'string') {
        const n = parseInt(limitParam, 10);
        if (!Number.isNaN(n) && n > 0) limit = Math.min(n, 100);
      }
      const tagsParam = (req.query as Record<string, any>).tags;

      const andFilters: any[] = [];

      // Text search across name, tags, category using words (OR within q)
      if (typeof q === 'string' && q.trim()) {
        const words = q.trim().split(/\s+/);
        const orFilters: any[] = [];
        words.forEach((word) => {
          const regex = new RegExp(`\\b${word}\\b`, 'i');
          orFilters.push({ name: regex });
          orFilters.push({ tags: regex });
          orFilters.push({ category: regex });
        });
        if (orFilters.length > 0) andFilters.push({ $or: orFilters });
      }

      // Category filter (case-insensitive word match)
      if (typeof category === 'string' && category.trim()) {
        const categoryRegex = new RegExp(`\\b${category.trim()}\\b`, 'i');
        andFilters.push({ category: categoryRegex });
      }

      // Multiple tags filter: accept repeated tags parameters (?tags=a&tags=b)
      let tagList: string[] = [];
      if (Array.isArray(tagsParam)) {
        tagList = tagsParam.filter((t) => typeof t === 'string' && t.trim());
      } else if (typeof tagsParam === 'string' && tagsParam.trim()) {
        // also support comma-separated list in a single param
        tagList = tagsParam.split(',').map((t) => t.trim()).filter(Boolean);
      }
      if (tagList.length > 0) {
        const orTagFilters = tagList.map((tag) => ({ tags: new RegExp(`\\b${tag}\\b`, 'i') }));
        andFilters.push({ $or: orTagFilters });
      }

      const query: any = andFilters.length === 0
        ? {}
        : andFilters.length === 1
          ? andFilters[0]
          : { $and: andFilters };

      const total = await ChannelModel.countDocuments(query);
      const totalPages = Math.max(1, Math.ceil(total / limit));
      const currentPage = Math.min(page, totalPages);
      const skip = (currentPage - 1) * limit;

      const items = await ChannelModel.find(query)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean();

      res.json({
        items,
        meta: {
          total,
          page: currentPage,
          limit,
          totalPages,
          hasNext: currentPage < totalPages,
          hasPrev: currentPage > 1
        }
      });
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
