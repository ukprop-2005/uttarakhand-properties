import mongoose from 'mongoose';

const businessHourSchema = new mongoose.Schema(
  {
    day: { type: String, required: true, trim: true, maxlength: 40 },
    hours: { type: String, required: true, trim: true, maxlength: 80 },
    isClosed: { type: Boolean, default: false },
  },
  { _id: false }
);

const siteSettingsSchema = new mongoose.Schema(
  {
    singletonKey: {
      type: String,
      default: 'main',
      unique: true,
      immutable: true,
    },
    companyName: { type: String, default: 'UTTARAKHAND PROPERTIES', trim: true },
    ownerName: { type: String, default: 'Pushkar Singh Karasi', trim: true },
    tagline: { type: String, default: 'Your Trusted Real Estate Partner Since 2005', trim: true },
    establishedYear: { type: Number, default: 2005 },
    primaryPhone: { type: String, default: '9999709744', trim: true },
    secondaryPhone: { type: String, default: '8178556212', trim: true },
    email: { type: String, default: '', trim: true, lowercase: true },
    officeAddress: {
      type: String,
      default: 'New Delhi, Delhi, India',
      trim: true,
      maxlength: 300,
    },
    mapsEmbedQuery: {
      type: String,
      default: 'New Delhi, India',
      trim: true,
      maxlength: 300,
    },
    mapsEmbedUrl: {
      type: String,
      default: '',
      trim: true,
      maxlength: 800,
    },
    businessHours: {
      type: [businessHourSchema],
      default: [
        { day: 'Monday – Saturday', hours: '9:30 AM – 7:00 PM', isClosed: false },
        { day: 'Sunday', hours: '10:30 AM – 5:00 PM (By Appointment)', isClosed: false },
      ],
    },
  },
  { timestamps: true }
);

export const SiteSettings = mongoose.model('SiteSettings', siteSettingsSchema);
