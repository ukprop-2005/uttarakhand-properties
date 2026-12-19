import mongoose from 'mongoose';

const enquirySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120,
    },
    phone: {
      type: String,
      required: true,
      trim: true,
      maxlength: 20,
    },
    email: {
      type: String,
      default: '',
      trim: true,
      lowercase: true,
      maxlength: 160,
    },
    subject: {
      type: String,
      default: 'General Enquiry',
      trim: true,
      maxlength: 180,
    },
    preferredLocation: {
      type: String,
      enum: ['', 'Delhi', 'Dehradun', 'Gujarat'],
      default: '',
    },
    message: {
      type: String,
      required: true,
      trim: true,
      maxlength: 3000,
    },
    property: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Property',
      default: null,
    },
    propertyTitle: {
      type: String,
      default: '',
      trim: true,
      maxlength: 180,
    },
    source: {
      type: String,
      enum: ['Contact Page', 'Property Details'],
      default: 'Contact Page',
    },
    status: {
      type: String,
      enum: ['New', 'Contacted', 'Closed'],
      default: 'New',
      index: true,
    },
    adminNote: {
      type: String,
      default: '',
      trim: true,
      maxlength: 1000,
    },
  },
  { timestamps: true }
);

export const Enquiry = mongoose.model('Enquiry', enquirySchema);
