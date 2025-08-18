import { Schema, model } from 'mongoose';

export interface Category {
  _id: Schema.Types.ObjectId;
  name: string;
  slug?: string;
  description?: string;
  createdAt: Date;
  updatedAt: Date;
}

const categorySchema = new Schema<Category>(
  {
    name: { type: String, required: true, trim: true },
    // slug is optional; unique if present
    slug: { type: String, unique: true, index: true, sparse: true },
    description: { type: String }
  },
  { timestamps: true }
);

export const CategoryModel = model<Category>('Category', categorySchema);

