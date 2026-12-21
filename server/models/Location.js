import mongoose from 'mongoose';

const locationSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    state: {
      type: String,
      required: true,
    },
    region: {
      type: String,
      default: 'Pan India',
    },
    hubOffice: {
      type: String,
      default: '',
    },
    phone: {
      type: String,
      default: '+91 88969 21318',
    },
    email: {
      type: String,
      default: 'service@roboticductcleaning.com',
    },
    servicesAvailable: [{ type: String }],
    overview: {
      type: String,
      required: true,
    },
    keyIndustrialZones: [{ type: String }],
    completedProjectsCount: {
      type: Number,
      default: 25,
    },
    seoTitle: { type: String, default: '' },
    seoDescription: { type: String, default: '' },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

// Location schema model

const Location = mongoose.model('Location', locationSchema);
export default Location;
