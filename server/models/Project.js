import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please provide project title'],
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
      required: true,
    },
    serviceCategory: {
      type: String,
      required: true,
    },
    clientName: {
      type: String,
      required: true,
    },
    facilityType: {
      type: String,
      required: true,
    },
    location: {
      type: String,
      required: true,
    },
    completionDate: {
      type: Date,
      default: Date.now,
    },
    projectScope: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    beforeImage: {
      type: String,
      required: true,
    },
    afterImage: {
      type: String,
      required: true,
    },
    gallery: [{ type: String }],
    ductSpecifications: {
      ductSize: { type: String, default: '' },
      lengthCleaned: { type: String, default: '' },
      contaminationLevel: { type: String, default: 'Heavy' },
      roboticPlatformUsed: { type: String, default: 'Industrial Inspection & Brush Robot' },
    },
    results: [{ type: String }],
    featured: {
      type: Boolean,
      default: false,
    },
    published: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

projectSchema.index({ division: 1, published: 1 });
projectSchema.index({ location: 1 });

const Project = mongoose.model('Project', projectSchema);
export default Project;
