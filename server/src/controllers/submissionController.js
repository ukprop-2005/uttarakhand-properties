import crypto from 'crypto';
import { Submission } from '../models/Submission.js';
import { Property } from '../models/Property.js';
import { createSlug } from '../utils/slugify.js';
import { deleteImageFile, uploadImageFile } from '../utils/storage.js';
import { submissionSchema } from '../utils/validators.js';

const generateReferenceCode = () =>
  `UP-${new Date().getFullYear()}-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;

export const createSubmission = async (req, res, next) => {
  try {
    const parsed = submissionSchema.parse(req.body);

    const images = [];
    if (req.files && req.files.length > 0) {
      for (const file of req.files) {
        const uploaded = await uploadImageFile(file, 'submissions');
        images.push(uploaded);
      }
    }

    const submission = await Submission.create({
      ...parsed,
      referenceCode: generateReferenceCode(),
      images,
      status: 'Pending',
    });

    res.status(201).json({
      success: true,
      message:
        'Thank you! Your property details have been submitted for verification. Our team will contact you shortly.',
      referenceCode: submission.referenceCode,
      submissionId: submission._id,
    });
  } catch (err) {
    next(err);
  }
};

export const listSubmissions = async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.status && req.query.status !== 'All') {
      filter.status = req.query.status;
    }
    const submissions = await Submission.find(filter)
      .populate('publishedProperty', 'title slug status')
      .sort({ createdAt: -1 })
      .lean();

    res.json({ success: true, submissions });
  } catch (err) {
    next(err);
  }
};

export const approveSubmission = async (req, res, next) => {
  try {
    const submission = await Submission.findById(req.params.id);
    if (!submission) {
      return res.status(404).json({ success: false, message: 'Submission not found.' });
    }
    if (submission.status === 'Approved' && submission.publishedProperty) {
      return res.status(400).json({
        success: false,
        message: 'This submission has already been approved and published.',
      });
    }

    const title =
      req.body.title?.trim() ||
      `${submission.category} in ${submission.location}`;
    const fullAddress =
      req.body.fullAddress?.trim() || submission.fullAddress || `${submission.location}, India`;

    const isLand =
      submission.category.toLowerCase().includes('plot') ||
      submission.category.toLowerCase().includes('land');

    const property = await Property.create({
      title,
      slug: createSlug(`${title}-${submission.location}`),
      location: submission.location,
      locality: req.body.locality?.trim() || '',
      fullAddress,
      category: submission.category,
      listingType: submission.listingType,
      status: 'Available',
      price: Number(req.body.price) || submission.expectedPrice,
      priceUnit: submission.listingType === 'Rent' ? 'Per Month' : 'Total',
      plotArea: isLand ? submission.propertyArea : '',
      builtUpArea: isLand ? '' : submission.propertyArea,
      bedrooms: Number(req.body.bedrooms) || 0,
      bathrooms: Number(req.body.bathrooms) || 0,
      description: submission.description,
      shortDescription:
        submission.description.length > 155
          ? `${submission.description.slice(0, 152).trim()}...`
          : submission.description,
      features: ['Owner Verified Submission'],
      nearbyFacilities: [],
      images: submission.images.map((img) => ({
        url: img.url,
        publicId: img.publicId,
        provider: img.provider,
      })),
      featured: Boolean(req.body.featured),
      isDemo: false,
      sourceSubmission: submission._id,
      createdBy: req.admin._id,
    });

    submission.status = 'Approved';
    submission.adminNote = req.body.adminNote?.trim() || 'Approved and published.';
    submission.publishedProperty = property._id;
    submission.reviewedAt = new Date();
    submission.reviewedBy = req.admin._id;
    await submission.save();

    res.json({
      success: true,
      message: 'Submission approved and published as a live property.',
      submission,
      property,
    });
  } catch (err) {
    next(err);
  }
};

export const rejectSubmission = async (req, res, next) => {
  try {
    const submission = await Submission.findById(req.params.id);
    if (!submission) {
      return res.status(404).json({ success: false, message: 'Submission not found.' });
    }

    submission.status = 'Rejected';
    submission.adminNote = req.body.adminNote?.trim() || 'Rejected by administrator.';
    submission.reviewedAt = new Date();
    submission.reviewedBy = req.admin._id;
    await submission.save();

    res.json({
      success: true,
      message: 'Submission marked as rejected.',
      submission,
    });
  } catch (err) {
    next(err);
  }
};

export const deleteSubmission = async (req, res, next) => {
  try {
    const submission = await Submission.findById(req.params.id);
    if (!submission) {
      return res.status(404).json({ success: false, message: 'Submission not found.' });
    }

    // Only delete image files if the submission was NOT published to a live Property
    if (!submission.publishedProperty) {
      for (const img of submission.images) {
        await deleteImageFile(img);
      }
    }

    await submission.deleteOne();
    res.json({ success: true, message: 'Submission deleted.' });
  } catch (err) {
    next(err);
  }
};
