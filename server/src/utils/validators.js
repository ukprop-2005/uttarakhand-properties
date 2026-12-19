import { z } from 'zod';
import { CATEGORIES, LISTING_TYPES, LOCATIONS, PRICE_UNITS, PROPERTY_STATUSES } from '../models/Property.js';

export const loginSchema = z.object({
  email: z.string().trim().email('Please enter a valid email address.'),
  password: z.string().min(6, 'Password must be at least 6 characters.'),
});

export const changePasswordSchema = z.object({
  currentPassword: z.string().min(1, 'Current password is required.'),
  newPassword: z.string().min(8, 'New password must be at least 8 characters.'),
});

const parseNumberOrZero = (val) => {
  if (val === '' || val === null || val === undefined) return 0;
  const num = Number(val);
  return Number.isFinite(num) && num >= 0 ? num : NaN;
};

export const propertySchema = z.object({
  title: z.string().trim().min(3, 'Property title must be at least 3 characters.').max(160),
  location: z.enum(LOCATIONS, { message: 'Location must be Delhi, Dehradun, or Gujarat.' }),
  locality: z.string().trim().max(120).optional().default(''),
  fullAddress: z.string().trim().min(5, 'Full address is required.').max(400),
  category: z.enum(CATEGORIES, { message: 'Please select a valid property category.' }),
  listingType: z.enum(LISTING_TYPES, { message: 'Listing type must be Sale or Rent.' }),
  status: z.enum(PROPERTY_STATUSES).optional().default('Available'),
  price: z.preprocess(
    (v) => Number(v),
    z.number({ invalid_type_error: 'Price must be a valid number.' }).min(0, 'Price cannot be negative.')
  ),
  priceUnit: z.enum(PRICE_UNITS).optional().default('Total'),
  plotArea: z.string().trim().max(80).optional().default(''),
  builtUpArea: z.string().trim().max(80).optional().default(''),
  dimensions: z.string().trim().max(100).optional().default(''),
  bedrooms: z.preprocess(parseNumberOrZero, z.number().int().min(0).max(50)).optional().default(0),
  bathrooms: z.preprocess(parseNumberOrZero, z.number().int().min(0).max(50)).optional().default(0),
  description: z.string().trim().min(10, 'Property description must be at least 10 characters.').max(5000),
  shortDescription: z.string().trim().max(280).optional().default(''),
  features: z.array(z.string().trim().min(1).max(100)).optional().default([]),
  nearbyFacilities: z.array(z.string().trim().min(1).max(100)).optional().default([]),
  featured: z.preprocess(
    (v) => v === true || v === 'true' || v === '1' || v === 'on',
    z.boolean()
  ).optional().default(false),
  isDemo: z.preprocess(
    (v) => v === true || v === 'true' || v === '1' || v === 'on',
    z.boolean()
  ).optional().default(false),
});

export const submissionSchema = z.object({
  ownerName: z.string().trim().min(2, 'Owner name is required.').max(120),
  mobileNumber: z
    .string()
    .trim()
    .regex(/^[6-9]\d{9}$|^\+?\d{10,14}$/, 'Please enter a valid 10-digit mobile number.'),
  email: z.string().trim().email('Please enter a valid email address.').or(z.literal('')).optional().default(''),
  location: z.enum(LOCATIONS, { message: 'Please select Delhi, Dehradun, or Gujarat.' }),
  fullAddress: z.string().trim().max(400).optional().default(''),
  category: z.enum(CATEGORIES, { message: 'Please select a property category.' }),
  listingType: z.enum(LISTING_TYPES, { message: 'Please select Sale or Rent.' }),
  expectedPrice: z.preprocess(
    (v) => Number(v),
    z.number({ invalid_type_error: 'Expected price must be a valid number.' }).min(0)
  ),
  propertyArea: z.string().trim().min(2, 'Property area is required.').max(100),
  description: z.string().trim().min(10, 'Please provide a brief property description (min 10 characters).').max(4000),
});

export const enquirySchema = z.object({
  name: z.string().trim().min(2, 'Your name is required.').max(120),
  phone: z
    .string()
    .trim()
    .regex(/^[6-9]\d{9}$|^\+?\d{10,14}$/, 'Please enter a valid mobile number.'),
  email: z.string().trim().email('Please enter a valid email address.').or(z.literal('')).optional().default(''),
  subject: z.string().trim().max(180).optional().default('General Enquiry'),
  preferredLocation: z.enum(['', ...LOCATIONS]).optional().default(''),
  message: z.string().trim().min(5, 'Please enter a short message (min 5 characters).').max(3000),
  propertyId: z.string().trim().optional().default(''),
  source: z.enum(['Contact Page', 'Property Details']).optional().default('Contact Page'),
});

export const settingsSchema = z.object({
  companyName: z.string().trim().min(2).max(120).optional(),
  ownerName: z.string().trim().min(2).max(120).optional(),
  tagline: z.string().trim().max(200).optional(),
  primaryPhone: z.string().trim().min(8).max(20).optional(),
  secondaryPhone: z.string().trim().max(20).optional(),
  email: z.string().trim().email().or(z.literal('')).optional(),
  officeAddress: z.string().trim().min(4).max(300).optional(),
  mapsEmbedQuery: z.string().trim().max(300).optional(),
  mapsEmbedUrl: z.string().trim().max(800).optional(),
  businessHours: z
    .array(
      z.object({
        day: z.string().trim().min(1).max(40),
        hours: z.string().trim().min(1).max(80),
        isClosed: z.boolean().optional().default(false),
      })
    )
    .optional(),
});

export const parseStringList = (input) => {
  if (!input) return [];
  if (Array.isArray(input)) {
    return input.map((item) => String(item).trim()).filter(Boolean);
  }
  const str = String(input).trim();
  if (!str) return [];
  if (str.startsWith('[')) {
    try {
      const parsed = JSON.parse(str);
      if (Array.isArray(parsed)) {
        return parsed.map((item) => String(item).trim()).filter(Boolean);
      }
    } catch {
      // fall through to comma split
    }
  }
  return str
    .split(/[\n,]/)
    .map((item) => item.trim())
    .filter(Boolean);
};
