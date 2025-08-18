import { Schema, model, Types } from 'mongoose';

export interface Channel {
  _id: Schema.Types.ObjectId;
  name: string;
  slug?: string;
  description?: string;
  category: string;
  tags: string;
  url: string;
  createdAt: Date;
  updatedAt: Date;
}

const channelSchema = new Schema<Channel>(
  {
    name: { type: String, required: true, trim: true },
    // slug is optional; unique if present
    slug: { type: String, unique: true, index: true, sparse: true },
    description: { type: String },
    // Store category as a plain string label (required)
    category: { type: String, required: true, trim: true },
    // Store tags as a single string (e.g., comma-separated or label)
    tags: { type: String, required: true, trim: true },
    url: { type: String, required: true }
  },
  { timestamps: true }
);

export const ChannelModel = model<Channel>('Channel', channelSchema);

