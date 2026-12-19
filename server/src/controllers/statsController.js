import { Property } from '../models/Property.js';
import { Enquiry } from '../models/Enquiry.js';
import { Submission } from '../models/Submission.js';

export const getPublicStats = async (_req, res, next) => {
  try {
    const [totalProperties, delhiCount, dehradunCount, gujaratCount] = await Promise.all([
      Property.countDocuments({ status: 'Available' }),
      Property.countDocuments({ location: 'Delhi', status: 'Available' }),
      Property.countDocuments({ location: 'Dehradun', status: 'Available' }),
      Property.countDocuments({ location: 'Gujarat', status: 'Available' }),
    ]);

    res.json({
      success: true,
      stats: {
        yearsExperience: Math.max(20, new Date().getFullYear() - 2005),
        citiesServed: 3,
        activeListings: totalProperties,
        byLocation: {
          Delhi: delhiCount,
          Dehradun: dehradunCount,
          Gujarat: gujaratCount,
        },
      },
    });
  } catch (err) {
    next(err);
  }
};

export const getAdminDashboardStats = async (_req, res, next) => {
  try {
    const [
      totalProperties,
      activeListings,
      soldProperties,
      rentedProperties,
      featuredProperties,
      totalEnquiries,
      newEnquiries,
      totalSubmissions,
      newSubmissions,
      locationBreakdown,
      recentProperties,
      recentEnquiries,
      recentSubmissions,
    ] = await Promise.all([
      Property.countDocuments(),
      Property.countDocuments({ status: 'Available' }),
      Property.countDocuments({ status: 'Sold' }),
      Property.countDocuments({ status: 'Rented' }),
      Property.countDocuments({ featured: true }),
      Enquiry.countDocuments(),
      Enquiry.countDocuments({ status: 'New' }),
      Submission.countDocuments(),
      Submission.countDocuments({ status: 'Pending' }),
      Property.aggregate([
        { $group: { _id: '$location', count: { $sum: 1 } } },
      ]),
      Property.find().sort({ createdAt: -1 }).limit(5).select('title location category price listingType status featured createdAt isDemo').lean(),
      Enquiry.find().sort({ createdAt: -1 }).limit(5).lean(),
      Submission.find().sort({ createdAt: -1 }).limit(5).lean(),
    ]);

    res.json({
      success: true,
      stats: {
        totalProperties,
        activeListings,
        soldProperties,
        rentedProperties,
        featuredProperties,
        totalEnquiries,
        newEnquiries,
        totalSubmissions,
        newSubmissions,
        locationBreakdown: locationBreakdown.reduce((acc, row) => {
          acc[row._id] = row.count;
          return acc;
        }, { Delhi: 0, Dehradun: 0, Gujarat: 0 }),
      },
      recent: {
        properties: recentProperties,
        enquiries: recentEnquiries,
        submissions: recentSubmissions,
      },
    });
  } catch (err) {
    next(err);
  }
};
