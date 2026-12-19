import mongoose from 'mongoose';
import { Property } from '../models/Property.js';
import { createSlug, escapeRegex } from '../utils/slugify.js';
import { deleteImageFile, uploadImageFile } from '../utils/storage.js';
import { parseStringList, propertySchema } from '../utils/validators.js';

const buildFilterQuery = (query, includeAllStatuses = false) => {
  const filter = {};

  if (query.location && query.location !== 'All') {
    filter.location = query.location;
  }
  if (query.category && query.category !== 'All') {
    filter.category = query.category;
  }
  if (query.listingType && query.listingType !== 'All') {
    filter.listingType = query.listingType;
  }
  if (query.status && query.status !== 'All') {
    filter.status = query.status;
  } else if (!includeAllStatuses) {
    // Public listings show Available by default unless visitor requests all
    if (query.includeUnavailable !== 'true') {
      filter.status = { $in: ['Available', 'Sold', 'Rented'] };
    }
  }
  if (query.featured === 'true') {
    filter.featured = true;
  }

  const minPrice = Number(query.minPrice);
  const maxPrice = Number(query.maxPrice);
  if (Number.isFinite(minPrice) && minPrice > 0) {
    filter.price = { ...(filter.price || {}), $gte: minPrice };
  }
  if (Number.isFinite(maxPrice) && maxPrice > 0) {
    filter.price = { ...(filter.price || {}), $lte: maxPrice };
  }

  if (query.bedrooms) {
    const beds = Number(query.bedrooms);
    if (Number.isFinite(beds) && beds > 0) {
      filter.bedrooms = { $gte: beds };
    }
  }

  if (query.search && query.search.trim()) {
    const rx = new RegExp(escapeRegex(query.search.trim()), 'i');
    filter.$or = [
      { title: rx },
      { location: rx },
      { locality: rx },
      { fullAddress: rx },
      { category: rx },
      { description: rx },
    ];
  }

  return filter;
};

const getSortOption = (sortParam) => {
  switch (sortParam) {
    case 'price_asc':
      return { price: 1, createdAt: -1 };
    case 'price_desc':
      return { price: -1, createdAt: -1 };
    case 'oldest':
      return { createdAt: 1 };
    case 'popular':
      return { views: -1, createdAt: -1 };
    case 'featured':
      return { featured: -1, createdAt: -1 };
    case 'newest':
    default:
      return { createdAt: -1 };
  }
};

export const listProperties = async (req, res, next) => {
  try {
    const page = Math.max(1, Number(req.query.page) || 1);
    const limit = Math.min(60, Math.max(1, Number(req.query.limit) || 12));
    const filter = buildFilterQuery(req.query, Boolean(req.admin));
    const sort = getSortOption(req.query.sort);

    const [properties, total] = await Promise.all([
      Property.find(filter)
        .sort(sort)
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),
      Property.countDocuments(filter),
    ]);

    res.json({
      success: true,
      properties,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit) || 1,
      },
    });
  } catch (err) {
    next(err);
  }
};

export const getPropertyBySlugOrId = async (req, res, next) => {
  try {
    const { identifier } = req.params;
    let property = null;

    if (mongoose.Types.ObjectId.isValid(identifier)) {
      property = await Property.findById(identifier);
    }
    if (!property) {
      property = await Property.findOne({ slug: identifier.toLowerCase() });
    }

    if (!property) {
      return res.status(404).json({
        success: false,
        message: 'Property not found.',
      });
    }

    // Increment view counter without blocking response
    Property.updateOne({ _id: property._id }, { $inc: { views: 1 } }).catch(() => {});

    const similar = await Property.find({
      _id: { $ne: property._id },
      $or: [{ location: property.location }, { category: property.category }],
      status: 'Available',
    })
      .sort({ featured: -1, createdAt: -1 })
      .limit(3)
      .lean();

    res.json({
      success: true,
      property,
      similar,
    });
  } catch (err) {
    next(err);
  }
};

export const createProperty = async (req, res, next) => {
  try {
    const payload = {
      ...req.body,
      features: parseStringList(req.body.features),
      nearbyFacilities: parseStringList(req.body.nearbyFacilities),
    };
    const parsed = propertySchema.parse(payload);

    const uploadedImages = [];
    if (req.files && req.files.length > 0) {
      for (const file of req.files) {
        const uploaded = await uploadImageFile(file, 'properties');
        uploadedImages.push(uploaded);
      }
    }

    // Allow optional static/existing image URLs submitted as JSON array (e.g. when approving or importing)
    let extraImages = [];
    if (req.body.imageUrls) {
      try {
        const raw = typeof req.body.imageUrls === 'string' ? JSON.parse(req.body.imageUrls) : req.body.imageUrls;
        if (Array.isArray(raw)) {
          extraImages = raw
            .filter((item) => typeof item === 'string' && item.trim())
            .map((url) => ({
              url: url.trim(),
              publicId: '',
              provider: url.startsWith('/images/') ? 'static' : 'external',
            }));
        }
      } catch {
        // ignore invalid json
      }
    }

    const shortDescription =
      parsed.shortDescription?.trim() ||
      (parsed.description.length > 155
        ? `${parsed.description.slice(0, 152).trim()}...`
        : parsed.description);

    const property = await Property.create({
      ...parsed,
      shortDescription,
      slug: createSlug(`${parsed.title}-${parsed.location}`),
      images: [...uploadedImages, ...extraImages],
      createdBy: req.admin._id,
    });

    res.status(201).json({
      success: true,
      message: 'Property created and published successfully.',
      property,
    });
  } catch (err) {
    next(err);
  }
};

export const updateProperty = async (req, res, next) => {
  try {
    const property = await Property.findById(req.params.id);
    if (!property) {
      return res.status(404).json({
        success: false,
        message: 'Property not found.',
      });
    }

    const payload = {
      ...req.body,
      features: req.body.features !== undefined ? parseStringList(req.body.features) : property.features,
      nearbyFacilities:
        req.body.nearbyFacilities !== undefined
          ? parseStringList(req.body.nearbyFacilities)
          : property.nearbyFacilities,
    };

    const parsed = propertySchema.partial().parse(payload);

    // Handle explicit image removals
    let removeIds = [];
    if (req.body.removedImageIds) {
      try {
        const parsedIds =
          typeof req.body.removedImageIds === 'string'
            ? JSON.parse(req.body.removedImageIds)
            : req.body.removedImageIds;
        if (Array.isArray(parsedIds)) removeIds = parsedIds.map(String);
      } catch {
        removeIds = [];
      }
    }

    if (removeIds.length > 0) {
      const toRemove = property.images.filter(
        (img) => removeIds.includes(String(img._id)) || removeIds.includes(img.url)
      );
      for (const img of toRemove) {
        await deleteImageFile(img);
      }
      property.images = property.images.filter(
        (img) => !removeIds.includes(String(img._id)) && !removeIds.includes(img.url)
      );
    }

    // Upload any new images
    if (req.files && req.files.length > 0) {
      for (const file of req.files) {
        const uploaded = await uploadImageFile(file, 'properties');
        property.images.push(uploaded);
      }
    }

    Object.assign(property, parsed);

    if (!parsed.shortDescription && parsed.description) {
      property.shortDescription =
        parsed.description.length > 155
          ? `${parsed.description.slice(0, 152).trim()}...`
          : parsed.description;
    }

    await property.save();

    res.json({
      success: true,
      message: 'Property updated successfully.',
      property,
    });
  } catch (err) {
    next(err);
  }
};

export const quickUpdateProperty = async (req, res, next) => {
  try {
    const allowed = {};
    if (['Available', 'Sold', 'Rented'].includes(req.body.status)) {
      allowed.status = req.body.status;
    }
    if (typeof req.body.featured === 'boolean') {
      allowed.featured = req.body.featured;
    }
    if (req.body.price !== undefined && Number.isFinite(Number(req.body.price)) && Number(req.body.price) >= 0) {
      allowed.price = Number(req.body.price);
    }

    const property = await Property.findByIdAndUpdate(
      req.params.id,
      { $set: allowed },
      { new: true, runValidators: true }
    );

    if (!property) {
      return res.status(404).json({ success: false, message: 'Property not found.' });
    }

    res.json({
      success: true,
      message: 'Property updated.',
      property,
    });
  } catch (err) {
    next(err);
  }
};

export const deleteProperty = async (req, res, next) => {
  try {
    const property = await Property.findById(req.params.id);
    if (!property) {
      return res.status(404).json({ success: false, message: 'Property not found.' });
    }

    for (const img of property.images) {
      await deleteImageFile(img);
    }

    await property.deleteOne();

    res.json({
      success: true,
      message: 'Property deleted permanently.',
    });
  } catch (err) {
    next(err);
  }
};
