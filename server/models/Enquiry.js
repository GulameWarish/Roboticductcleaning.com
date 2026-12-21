import mongoose from 'mongoose';

const noteSchema = new mongoose.Schema({
  note: { type: String, required: true },
  addedBy: { type: String, default: 'Admin' },
  date: { type: Date, default: Date.now },
});

const statusHistorySchema = new mongoose.Schema({
  status: { type: String, required: true },
  updatedBy: { type: String, default: 'System' },
  updatedAt: { type: Date, default: Date.now },
  comment: { type: String, default: '' },
});

const enquirySchema = new mongoose.Schema(
  {
    enquiryId: {
      type: String,
      unique: true,
      required: true,
    },
    fullName: {
      type: String,
      required: [true, 'Please provide full name'],
      trim: true,
    },
    companyName: {
      type: String,
      required: [true, 'Please provide company name'],
      trim: true,
    },
    mobileNumber: {
      type: String,
      required: [true, 'Please provide mobile number'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Please provide email'],
      lowercase: true,
      trim: true,
    },
    city: {
      type: String,
      required: true,
      trim: true,
    },
    state: {
      type: String,
      default: '',
      trim: true,
    },
    facilityType: {
      type: String,
      required: true,
    },
    serviceRequired: {
      type: String,
      required: true,
    },
    division: {
      type: String,
      enum: ['hvac', 'kitchen', 'both', 'general'],
      default: 'general',
    },
    projectSize: {
      type: String,
      default: '',
    },
    projectDescription: {
      type: String,
      required: true,
    },
    preferredInspectionDate: {
      type: Date,
    },
    attachments: [{ type: String }],
    source: {
      type: String,
      default: 'Website General Form',
    },
    pipelineStatus: {
      type: String,
      enum: [
        'New',
        'Contacted',
        'Qualified',
        'Inspection Scheduled',
        'Quotation Sent',
        'Negotiation',
        'Won',
        'Lost',
      ],
      default: 'New',
    },
    priority: {
      type: String,
      enum: ['Low', 'Medium', 'High', 'Urgent'],
      default: 'Medium',
    },
    assignedTo: {
      type: String,
      default: 'Unassigned',
    },
    estimatedValue: {
      type: Number,
      default: 0,
    },
    followUpDate: {
      type: Date,
    },
    internalNotes: [noteSchema],
    statusHistory: [statusHistorySchema],
  },
  {
    timestamps: true,
  }
);

enquirySchema.index({ pipelineStatus: 1 });
enquirySchema.index({ createdAt: -1 });

const Enquiry = mongoose.model('Enquiry', enquirySchema);
export default Enquiry;
