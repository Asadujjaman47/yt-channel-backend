import { Schema, model } from 'mongoose';

export interface Tag {
  _id: Schema.Types.ObjectId;
  name: string;
  slug?: string;
  createdAt: Date;
  updatedAt: Date;
}

const tagSchema = new Schema<Tag>(
  {
    name: { type: String, required: true, trim: true },
    // slug is optional; unique if present
    slug: { type: String, unique: true, index: true, sparse: true }
  },
  { timestamps: true }
);

export const TagModel = model<Tag>('Tag', tagSchema);

