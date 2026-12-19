import mongoose from 'mongoose';

export const LOCATIONS = ['Delhi', 'Dehradun', 'Gujarat'];
export const CATEGORIES = [
  'Residential Plot',
  'Commercial Plot',
  'Independent House',
  'Flat / Apartment',
  'Villa',
  'Agricultural Land',
  'Commercial Property',
  'Investment Property',
];
export const LISTING_TYPES = ['Sale', 'Rent'];
export const PROPERTY_STATUSES = ['Available', 'Sold', 'Rented'];
export const PRICE_UNITS = ['Total', 'Per Month', 'Per Sq.Yd', 'Per Sq.Ft', 'Per Acre'];

const imageSchema = new mongoose.Schema(
  {
    url: { type: String, required: true, trim: true },
    publicId: { type: String, default: '' },
    provider: { type: String, enum: ['cloudinary', 'local', 'static', 'external'], default: 'local' },
    caption: { type: String, default: '', trim: true, maxlength: 140 },
  },
  { _id: true }
);

const propertySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 160,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    location: {
      type: String,
      enum: LOCATIONS,
      required: true,
      index: true,
    },
    locality: {
      type: String,
      default: '',
      trim: true,
      maxlength: 120,
    },
    fullAddress: {
      type: String,
      required: true,
      trim: true,
      maxlength: 400,
    },
    category: {
      type: String,
      enum: CATEGORIES,
      required: true,
      index: true,
    },
    listingType: {
      type: String,
      enum: LISTING_TYPES,
      required: true,
      index: true,
    },
    status: {
      type: String,
      enum: PROPERTY_STATUSES,
      default: 'Available',
      index: true,
    },
    price: {
      type: Number,
      required: true,
      min: 0,
      index: true,
    },
    priceUnit: {
      type: String,
      enum: PRICE_UNITS,
      default: 'Total',
    },
    plotArea: {
      type: String,
      default: '',
      trim: true,
      maxlength: 80,
    },
    builtUpArea: {
      type: String,
      default: '',
      trim: true,
      maxlength: 80,
    },
    dimensions: {
      type: String,
      default: '',
      trim: true,
      maxlength: 100,
    },
    bedrooms: {
      type: Number,
      min: 0,
      max: 50,
      default: 0,
    },
    bathrooms: {
      type: Number,
      min: 0,
      max: 50,
      default: 0,
    },
    description: {
      type: String,
      required: true,
      trim: true,
      maxlength: 5000,
    },
    shortDescription: {
      type: String,
      default: '',
      trim: true,
      maxlength: 280,
    },
    features: {
      type: [String],
      default: [],
    },
    nearbyFacilities: {
      type: [String],
      default: [],
    },
    images: {
      type: [imageSchema],
      default: [],
    },
    featured: {
      type: Boolean,
      default: false,
      index: true,
    },
    isDemo: {
      type: Boolean,
      default: false,
    },
    views: {
      type: Number,
      default: 0,
    },
    sourceSubmission: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Submission',
      default: null,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Admin',
      default: null,
    },
  },
  { timestamps: true }
);

propertySchema.index({ title: 'text', locality: 'text', fullAddress: 'text', description: 'text' });

export const Property = mongoose.model('Property', propertySchema);
