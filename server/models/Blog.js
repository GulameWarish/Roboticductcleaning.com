import mongoose from 'mongoose';

const blogSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please provide blog title'],
      trim: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    category: {
      type: String,
      required: true,
    },
    tags: [{ type: String }],
    summary: {
      type: String,
      required: true,
    },
    content: {
      type: String,
      required: true,
    },
    coverImage: {
      type: String,
      required: true,
    },
    author: {
      name: { type: String, default: 'Engineering Technical Team' },
      role: { type: String, default: 'Chief HVAC Robotic Specialist' },
      avatar: { type: String, default: '/images/team/engineer-avatar.jpg' },
    },
    readTime: {
      type: String,
      default: '5 min read',
    },
    seoTitle: { type: String, default: '' },
    seoDescription: { type: String, default: '' },
    published: {
      type: Boolean,
      default: true,
    },
    views: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

blogSchema.index({ published: 1, createdAt: -1 });

const Blog = mongoose.model('Blog', blogSchema);
export default Blog;
