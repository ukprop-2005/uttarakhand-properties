import mongoose from 'mongoose';
import { CATEGORIES, LISTING_TYPES, LOCATIONS } from './Property.js';

const submissionImageSchema = new mongoose.Schema(
  {
    url: { type: String, required: true, trim: true },
    publicId: { type: String, default: '' },
    provider: { type: String, enum: ['cloudinary', 'local', 'static', 'external'], default: 'local' },
  },
  { _id: true }
);

const submissionSchema = new mongoose.Schema(
  {
    referenceCode: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    ownerName: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120,
    },
    mobileNumber: {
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
    location: {
      type: String,
      enum: LOCATIONS,
      required: true,
    },
    fullAddress: {
      type: String,
      default: '',
      trim: true,
      maxlength: 400,
    },
    category: {
      type: String,
      enum: CATEGORIES,
      required: true,
    },
    listingType: {
      type: String,
      enum: LISTING_TYPES,
      required: true,
    },
    expectedPrice: {
      type: Number,
      required: true,
      min: 0,
    },
    propertyArea: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },
    description: {
      type: String,
      required: true,
      trim: true,
      maxlength: 4000,
    },
    images: {
      type: [submissionImageSchema],
      default: [],
    },
    status: {
      type: String,
      enum: ['Pending', 'Approved', 'Rejected'],
      default: 'Pending',
      index: true,
    },
    adminNote: {
      type: String,
      default: '',
      trim: true,
      maxlength: 1000,
    },
    publishedProperty: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Property',
      default: null,
    },
    reviewedAt: {
      type: Date,
      default: null,
    },
    reviewedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Admin',
      default: null,
    },
  },
  { timestamps: true }
);

export const Submission = mongoose.model('Submission', submissionSchema);
