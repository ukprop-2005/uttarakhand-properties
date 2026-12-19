import mongoose from 'mongoose';
import { Enquiry } from '../models/Enquiry.js';
import { Property } from '../models/Property.js';
import { enquirySchema } from '../utils/validators.js';

export const createEnquiry = async (req, res, next) => {
  try {
    const parsed = enquirySchema.parse(req.body);

    let property = null;
    let propertyTitle = '';
    if (parsed.propertyId && mongoose.Types.ObjectId.isValid(parsed.propertyId)) {
      const found = await Property.findById(parsed.propertyId).select('title').lean();
      if (found) {
        property = found._id;
        propertyTitle = found.title;
      }
    }

    const enquiry = await Enquiry.create({
      name: parsed.name,
      phone: parsed.phone,
      email: parsed.email,
      subject: parsed.subject || (propertyTitle ? `Enquiry: ${propertyTitle}` : 'General Enquiry'),
      preferredLocation: parsed.preferredLocation,
      message: parsed.message,
      property,
      propertyTitle,
      source: property ? 'Property Details' : parsed.source,
    });

    res.status(201).json({
      success: true,
      message: 'Thank you for reaching out. Our team will get back to you shortly.',
      enquiryId: enquiry._id,
    });
  } catch (err) {
    next(err);
  }
};

export const listEnquiries = async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.status && req.query.status !== 'All') {
      filter.status = req.query.status;
    }

    const enquiries = await Enquiry.find(filter)
      .populate('property', 'title slug location')
      .sort({ createdAt: -1 })
      .lean();

    res.json({ success: true, enquiries });
  } catch (err) {
    next(err);
  }
};

export const updateEnquiry = async (req, res, next) => {
  try {
    const updates = {};
    if (['New', 'Contacted', 'Closed'].includes(req.body.status)) {
      updates.status = req.body.status;
    }
    if (typeof req.body.adminNote === 'string') {
      updates.adminNote = req.body.adminNote.trim().slice(0, 1000);
    }

    const enquiry = await Enquiry.findByIdAndUpdate(
      req.params.id,
      { $set: updates },
      { new: true }
    );

    if (!enquiry) {
      return res.status(404).json({ success: false, message: 'Enquiry not found.' });
    }

    res.json({ success: true, message: 'Enquiry updated.', enquiry });
  } catch (err) {
    next(err);
  }
};

export const deleteEnquiry = async (req, res, next) => {
  try {
    const enquiry = await Enquiry.findByIdAndDelete(req.params.id);
    if (!enquiry) {
      return res.status(404).json({ success: false, message: 'Enquiry not found.' });
    }
    res.json({ success: true, message: 'Enquiry deleted.' });
  } catch (err) {
    next(err);
  }
};
