import { Router, Request, Response, NextFunction } from 'express';
import { CategoryModel } from '../db.js';
import { slugify } from '../utils/index.js';
import { z } from 'zod';

const createCategorySchema = z.object({
  name: z.string().min(1),
  slug: z.string().min(1).optional(),
  description: z.string().optional()
});

const updateCategorySchema = z.object({
  name: z.string().min(1).optional(),
  slug: z.string().min(1).optional(),
  description: z.string().optional()
});

export function categoryRouter(): Router {
  const router = Router();

  // GET all categories
  router.get('/', async (_req: Request, res: Response, next: NextFunction) => {
    try {
      const categories = await CategoryModel.find().sort({ _id: 1 }).lean();
      res.json(categories);
    } catch (err) {
      next(err);
    }
  });

  // GET category by ID
  router.get('/:id', async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params;
      const category = await CategoryModel.findById(id).lean();
      
      if (!category) {
        return res.status(404).json({ error: 'Category not found' });
      }
      
      res.json(category);
    } catch (err) {
      next(err);
    }
  });

  // POST create new category
  router.post('/', async (req: Request, res: Response, next: NextFunction) => {
    try {
      const parsed = createCategorySchema.safeParse(req.body);
      if (!parsed.success) return res.status(400).json({ error: parsed.error.flatten() });
      const payload = parsed.data;
      const slug = payload.slug ?? slugify(payload.name);
      const created = await CategoryModel.create({ ...payload, slug });
      res.status(201).json(created);
    } catch (err: any) {
      if (err && err.code === 11000) {
        return res.status(409).json({ error: 'Slug already exists' });
      }
      next(err);
    }
  });

  // PUT update category (full update)
  router.put('/:id', async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params;
      const parsed = createCategorySchema.safeParse(req.body);
      
      if (!parsed.success) {
        return res.status(400).json({ error: parsed.error.flatten() });
      }

      const payload = parsed.data;
      const slug = payload.slug ?? slugify(payload.name);
      
      const updatedCategory = await CategoryModel.findByIdAndUpdate(
        id,
        { ...payload, slug },
        { new: true, runValidators: true }
      );

      if (!updatedCategory) {
        return res.status(404).json({ error: 'Category not found' });
      }

      res.json(updatedCategory);
    } catch (err: any) {
      if (err && err.code === 11000) {
        return res.status(409).json({ error: 'Slug already exists' });
      }
      next(err);
    }
  });

  // PATCH update category (partial update)
  router.patch('/:id', async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params;
      const parsed = updateCategorySchema.safeParse(req.body);
      
      if (!parsed.success) {
        return res.status(400).json({ error: parsed.error.flatten() });
      }

      const payload = parsed.data;
      
      // Generate slug if name is being updated
      if (payload.name && !payload.slug) {
        payload.slug = slugify(payload.name);
      }

      const updatedCategory = await CategoryModel.findByIdAndUpdate(
        id,
        payload,
        { new: true, runValidators: true }
      );

      if (!updatedCategory) {
        return res.status(404).json({ error: 'Category not found' });
      }

      res.json(updatedCategory);
    } catch (err: any) {
      if (err && err.code === 11000) {
        return res.status(409).json({ error: 'Slug already exists' });
      }
      next(err);
    }
  });

  // DELETE category
  router.delete('/:id', async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params;
      const deletedCategory = await CategoryModel.findByIdAndDelete(id);

      if (!deletedCategory) {
        return res.status(404).json({ error: 'Category not found' });
      }

      res.status(204).send();
    } catch (err) {
      next(err);
    }
  });

  return router;
}
