import mongoose from 'mongoose';

const methodologySchema = new mongoose.Schema({
  step: { type: Number, required: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
});

const faqSchema = new mongoose.Schema({
  question: { type: String, required: true },
  answer: { type: String, required: true },
});

const serviceSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please provide service title'],
      trim: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    division: {
      type: String,
      enum: ['hvac', 'kitchen'],
      required: [true, 'Please specify division: hvac or kitchen'],
    },
    category: {
      type: String,
      required: true,
    },
    shortDescription: {
      type: String,
      required: true,
    },
    fullDescription: {
      type: String,
      required: true,
    },
    heroImage: {
      type: String,
      default: '/images/services/default-service.jpg',
    },
    gallery: [{ type: String }],
    problemsAddressed: [{ type: String }],
    methodology: [methodologySchema],
    equipmentUsed: [{ type: String }],
    benefits: [{ type: String }],
    industriesServed: [{ type: String }],
    faqs: [faqSchema],
    seoTitle: { type: String, default: '' },
    seoDescription: { type: String, default: '' },
    seoKeywords: [{ type: String }],
    featured: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
  },
  {
    timestamps: true,
  }
);

serviceSchema.index({ division: 1, isActive: 1 });

const Service = mongoose.model('Service', serviceSchema);
export default Service;
