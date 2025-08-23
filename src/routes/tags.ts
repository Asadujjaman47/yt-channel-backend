import { Router, Request, Response, NextFunction } from 'express';
import { TagModel } from '../db.js';
import { slugify } from '../utils/index.js';
import { z } from 'zod';

const createTagSchema = z.object({
  name: z.string().min(1),
  slug: z.string().min(1).optional()
});

const updateTagSchema = z.object({
  name: z.string().min(1).optional(),
  slug: z.string().min(1).optional()
});

export function tagRouter(): Router {
  const router = Router();

  // GET all tags
  router.get('/', async (_req: Request, res: Response, next: NextFunction) => {
    try {
      const tags = await TagModel.find().sort({ name: 1 }).lean();
      res.json(tags);
    } catch (err) {
      next(err);
    }
  });

  // GET tag by ID
  router.get('/:id', async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params;
      const tag = await TagModel.findById(id).lean();
      
      if (!tag) {
        return res.status(404).json({ error: 'Tag not found' });
      }
      
      res.json(tag);
    } catch (err) {
      next(err);
    }
  });

  // POST create new tag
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

  // PUT update tag (full update)
  router.put('/:id', async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params;
      const parsed = createTagSchema.safeParse(req.body);
      
      if (!parsed.success) {
        return res.status(400).json({ error: parsed.error.flatten() });
      }

      const payload = parsed.data;
      const slug = payload.slug ?? slugify(payload.name);
      
      const updatedTag = await TagModel.findByIdAndUpdate(
        id,
        { ...payload, slug },
        { new: true, runValidators: true }
      );

      if (!updatedTag) {
        return res.status(404).json({ error: 'Tag not found' });
      }

      res.json(updatedTag);
    } catch (err: any) {
      if (err && err.code === 11000) {
        return res.status(409).json({ error: 'Slug already exists' });
      }
      next(err);
    }
  });

  // PATCH update tag (partial update)
  router.patch('/:id', async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params;
      const parsed = updateTagSchema.safeParse(req.body);
      
      if (!parsed.success) {
        return res.status(400).json({ error: parsed.error.flatten() });
      }

      const payload = parsed.data;
      
      // Generate slug if name is being updated
      if (payload.name && !payload.slug) {
        payload.slug = slugify(payload.name);
      }

      const updatedTag = await TagModel.findByIdAndUpdate(
        id,
        payload,
        { new: true, runValidators: true }
      );

      if (!updatedTag) {
        return res.status(404).json({ error: 'Tag not found' });
      }

      res.json(updatedTag);
    } catch (err: any) {
      if (err && err.code === 11000) {
        return res.status(409).json({ error: 'Slug already exists' });
      }
      next(err);
    }
  });

  // DELETE tag
  router.delete('/:id', async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params;
      const deletedTag = await TagModel.findByIdAndDelete(id);

      if (!deletedTag) {
        return res.status(404).json({ error: 'Tag not found' });
      }

      res.status(204).send();
    } catch (err) {
      next(err);
    }
  });

  return router;
}
