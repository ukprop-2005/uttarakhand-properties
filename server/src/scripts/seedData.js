import { Admin } from '../models/Admin.js';
import { Property } from '../models/Property.js';
import { SiteSettings } from '../models/SiteSettings.js';
import { Submission } from '../models/Submission.js';
import { Enquiry } from '../models/Enquiry.js';
import { env } from '../config/env.js';

const DEMO_PROPERTIES = [
  // ======================== DELHI (5 listings) ========================
  {
    title: 'Contemporary South Delhi Independent Villa',
    slug: 'contemporary-south-delhi-independent-villa-demo',
    location: 'Delhi',
    locality: 'South Delhi',
    fullAddress: 'Demo Listing — South Delhi Enclave, New Delhi, Delhi 110016',
    category: 'Villa',
    listingType: 'Sale',
    status: 'Available',
    price: 48500000,
    priceUnit: 'Total',
    plotArea: '320 Sq.Yd',
    builtUpArea: '5,400 Sq.Ft',
    dimensions: '48 ft × 60 ft',
    bedrooms: 5,
    bathrooms: 6,
    description:
      'DEMO PROPERTY: A newly constructed multi-level independent villa in a quiet, tree-lined South Delhi enclave. Features natural ivory stone cladding, double-height drawing room, private terrace lounge, modular kitchen, servant quarters, and covered parking for three cars.',
    shortDescription:
      'DEMO: 5 BHK newly constructed independent villa with ivory stone facade, private garden and terrace lounge in South Delhi.',
    features: [
      'Freehold Title',
      'Private Lawn & Courtyard',
      'Lift Provision',
      'Modular Kitchen',
      '3-Car Covered Parking',
      '24×7 Security Gate',
    ],
    nearbyFacilities: [
      'Metro Station (1.2 km)',
      'Multi-Speciality Hospital (2.5 km)',
      'International School (1.8 km)',
      'Premium Shopping Complex (2 km)',
    ],
    images: [
      { url: '/images/banner-delhi.jpg', publicId: '', provider: 'static', caption: 'Front Exterior Elevation' },
      { url: '/images/hero-villa.jpg', publicId: '', provider: 'static', caption: 'Evening Twilight View' },
    ],
    featured: true,
    isDemo: true,
  },
  {
    title: 'Prime Gated Residential Plot — Dwarka Sector 23',
    slug: 'prime-gated-residential-plot-dwarka-delhi-demo',
    location: 'Delhi',
    locality: 'Dwarka',
    fullAddress: 'Demo Listing — Block B, Dwarka Sector 23, New Delhi, Delhi 110077',
    category: 'Residential Plot',
    listingType: 'Sale',
    status: 'Available',
    price: 22500000,
    priceUnit: 'Total',
    plotArea: '250 Sq.Yd',
    builtUpArea: '',
    dimensions: '45 ft × 50 ft',
    bedrooms: 0,
    bathrooms: 0,
    description:
      'DEMO PROPERTY: Clear-title corner residential plot located in a well-planned gated neighbourhood in Dwarka. Positioned on a wide paved avenue with immediate access to underground electricity, water supply, and drainage lines — ideal for constructing a bespoke family residence.',
    shortDescription:
      'DEMO: Clear-title 250 Sq.Yd corner residential plot on a wide paved avenue in a gated Dwarka locality.',
    features: [
      'Corner Plot',
      'Park-Facing Orientation',
      'Clear Freehold Papers',
      'Wide 40-ft Approach Road',
      'Gated Boundary Wall',
    ],
    nearbyFacilities: [
      'Airport Express Line Metro (3 km)',
      'Indira Gandhi Intl. Airport (9 km)',
      'Central Park & Walking Track (0.4 km)',
      'Schools & Banks (1 km)',
    ],
    images: [
      { url: '/images/prop-residential-plot.jpg', publicId: '', provider: 'static', caption: 'Plot & Wide Approach Road' },
      { url: '/images/banner-delhi.jpg', publicId: '', provider: 'static', caption: 'Surrounding Neighbourhood Style' },
    ],
    featured: true,
    isDemo: true,
  },
  {
    title: 'Executive Commercial Office Floor — Central Delhi',
    slug: 'executive-commercial-office-central-delhi-demo',
    location: 'Delhi',
    locality: 'Connaught Place Vicinity',
    fullAddress: 'Demo Listing — Business Plaza Corridor, Central Delhi, New Delhi 110001',
    category: 'Commercial Plot',
    listingType: 'Sale',
    status: 'Available',
    price: 36000000,
    priceUnit: 'Total',
    plotArea: '200 Sq.Yd',
    builtUpArea: '3,200 Sq.Ft',
    dimensions: '36 ft × 50 ft',
    bedrooms: 0,
    bathrooms: 3,
    description:
      'DEMO PROPERTY: High-visibility commercial plot and modern glass-sandstone office building opportunity in a bustling business district of Central Delhi. Suitable for corporate headquarters, boutique showroom, consultancy offices, or long-term rental yield.',
    shortDescription:
      'DEMO: High-visibility commercial asset with modern glass & sandstone facade ideal for corporate offices or showrooms.',
    features: [
      'Main Road Frontage',
      'High-Speed Elevator',
      'Full Power Backup',
      'Basement Visitor Parking',
      'Fire Safety Compliant',
    ],
    nearbyFacilities: [
      'Major Metro Interchange (0.6 km)',
      'Public & Private Banks (0.2 km)',
      'Business Hotels (1.5 km)',
      'Main Arterial Highway (0.5 km)',
    ],
    images: [
      { url: '/images/prop-commercial.jpg', publicId: '', provider: 'static', caption: 'Commercial Plaza Elevation' },
    ],
    featured: false,
    isDemo: true,
  },
  {
    title: 'Spacious 3 BHK Builder Floor for Rent — South Delhi',
    slug: 'spacious-3bhk-builder-floor-rent-south-delhi-demo',
    location: 'Delhi',
    locality: 'Greater Kailash Vicinity',
    fullAddress: 'Demo Listing — Park Lane, South Delhi, New Delhi 110048',
    category: 'Flat / Apartment',
    listingType: 'Rent',
    status: 'Available',
    price: 85000,
    priceUnit: 'Per Month',
    plotArea: '',
    builtUpArea: '2,100 Sq.Ft',
    dimensions: '',
    bedrooms: 3,
    bathrooms: 3,
    description:
      'DEMO PROPERTY: Well-ventilated 3 BHK luxury builder floor apartment available on immediate lease in a peaceful South Delhi colony. Comes with modular kitchen, wide front balcony, split AC fittings, lift access, and dedicated stilt parking.',
    shortDescription:
      'DEMO: Well-appointed 3 BHK floor apartment for rent featuring wide balconies, lift access, and dedicated parking.',
    features: [
      'Semi-Furnished',
      'Modular Kitchen',
      'Elevator Access',
      'Stilt Car Parking',
      'Park-Facing Balcony',
    ],
    nearbyFacilities: [
      'Local Market & Cafes (0.5 km)',
      'Metro Station (1 km)',
      'Hospital & Pharmacy (1.4 km)',
    ],
    images: [
      { url: '/images/banner-delhi.jpg', publicId: '', provider: 'static', caption: 'Exterior Architecture' },
      { url: '/images/hero-villa.jpg', publicId: '', provider: 'static', caption: 'Evening Lighting' },
    ],
    featured: false,
    isDemo: true,
  },
  {
    title: 'Modern Independent House — West Delhi',
    slug: 'modern-independent-house-west-delhi-demo',
    location: 'Delhi',
    locality: 'Punjabi Bagh Vicinity',
    fullAddress: 'Demo Listing — Avenue Road, West Delhi, New Delhi 110026',
    category: 'Independent House',
    listingType: 'Sale',
    status: 'Sold',
    price: 31000000,
    priceUnit: 'Total',
    plotArea: '200 Sq.Yd',
    builtUpArea: '3,800 Sq.Ft',
    dimensions: '30 ft × 60 ft',
    bedrooms: 4,
    bathrooms: 4,
    description:
      'DEMO PROPERTY: Recently sold independent residence in a well-established West Delhi neighbourhood showcasing the calibre of residential transactions handled by Uttarakhand Properties.',
    shortDescription:
      'DEMO: 4 BHK independent residence in West Delhi (sample sold listing for dashboard demonstration).',
    features: ['Freehold House', 'Dual Balconies', 'Covered Parking', 'Modular Kitchen'],
    nearbyFacilities: ['Metro Station (0.9 km)', 'Market Complex (0.6 km)'],
    images: [
      { url: '/images/hero-villa.jpg', publicId: '', provider: 'static', caption: 'Villa Elevation' },
    ],
    featured: false,
    isDemo: true,
  },

  // ======================== DEHRADUN (4 listings) ========================
  {
    title: 'Hillside Luxury Villa Overlooking Mussoorie Foothills',
    slug: 'hillside-luxury-villa-dehradun-demo',
    location: 'Dehradun',
    locality: 'Rajpur Road Corridor',
    fullAddress: 'Demo Listing — Foothills View Estate, Rajpur Road, Dehradun, Uttarakhand 248009',
    category: 'Villa',
    listingType: 'Sale',
    status: 'Available',
    price: 32500000,
    priceUnit: 'Total',
    plotArea: '400 Sq.Yd',
    builtUpArea: '4,200 Sq.Ft',
    dimensions: '60 ft × 60 ft',
    bedrooms: 4,
    bathrooms: 5,
    description:
      'DEMO PROPERTY: Architectural hillside villa perched along the tranquil Rajpur Road belt with uninterrupted panoramic views of the Mussoorie hills. Crafted with warm cedar accents, white stucco elevations, glass-railed wraparound terraces, and landscaped pine gardens.',
    shortDescription:
      'DEMO: Scenic 4 BHK hillside villa with cedar accents, glass terraces, and sweeping Mussoorie foothill views.',
    features: [
      'Unobstructed Hill Views',
      'Wraparound Glass Terrace',
      'Private Pine Garden',
      'Solar Water Heating',
      'Gated Community',
      '2-Car Driveway',
    ],
    nearbyFacilities: [
      'Rajpur Road Market (2 km)',
      'Reputed Boarding Schools (4 km)',
      'Multi-Speciality Hospital (3.5 km)',
      'Dehradun Railway Station (9 km)',
    ],
    images: [
      { url: '/images/banner-dehradun.jpg', publicId: '', provider: 'static', caption: 'Hillside Villa & Valley View' },
      { url: '/images/hero-villa.jpg', publicId: '', provider: 'static', caption: 'Twilight Architectural View' },
    ],
    featured: true,
    isDemo: true,
  },
  {
    title: 'Scenic Residential Plot — Sahastradhara Road',
    slug: 'scenic-residential-plot-sahastradhara-dehradun-demo',
    location: 'Dehradun',
    locality: 'Sahastradhara Road',
    fullAddress: 'Demo Listing — Green Valley Enclave, Sahastradhara Road, Dehradun, Uttarakhand 248001',
    category: 'Residential Plot',
    listingType: 'Sale',
    status: 'Available',
    price: 7800000,
    priceUnit: 'Total',
    plotArea: '240 Sq.Yd',
    builtUpArea: '',
    dimensions: '40 ft × 54 ft',
    bedrooms: 0,
    bathrooms: 0,
    description:
      'DEMO PROPERTY: Ready-to-construct residential plot set within a lush gated enclave off Sahastradhara Road. Surrounded by green mountain air, wide paved roads, stone boundary walls, and clear registry documentation.',
    shortDescription:
      'DEMO: 240 Sq.Yd ready-to-build residential plot with stone boundary wall and foothill views off Sahastradhara Road.',
    features: [
      'MDDA Area Locality',
      'Wide Paved Internal Roads',
      'Boundary Wall Included',
      'Electricity & Water Available',
      'Peaceful Mountain Breeze',
    ],
    nearbyFacilities: [
      'IT Park Dehradun (3 km)',
      'Sahastradhara Springs (6 km)',
      'Reputed Schools (2.5 km)',
    ],
    images: [
      { url: '/images/prop-residential-plot.jpg', publicId: '', provider: 'static', caption: 'Gated Plot View' },
      { url: '/images/banner-dehradun.jpg', publicId: '', provider: 'static', caption: 'Dehradun Foothill Context' },
    ],
    featured: true,
    isDemo: true,
  },
  {
    title: 'Fertile Agricultural Land Estate — Doon Valley',
    slug: 'fertile-agricultural-land-doon-valley-dehradun-demo',
    location: 'Dehradun',
    locality: 'Vikasnagar / Doon Valley Belt',
    fullAddress: 'Demo Listing — Valley Road Estate, Dehradun, Uttarakhand 248198',
    category: 'Agricultural Land',
    listingType: 'Sale',
    status: 'Available',
    price: 14500000,
    priceUnit: 'Total',
    plotArea: '2.5 Acres',
    builtUpArea: '',
    dimensions: 'Irregular Contiguous Parcel',
    bedrooms: 0,
    bathrooms: 0,
    description:
      'DEMO PROPERTY: Contiguous fertile agricultural farmland parcel with direct motorable approach road, natural drainage, and clear revenue records. Excellent opportunity for organic farming, orchard development, or long-term land investment in Uttarakhand.',
    shortDescription:
      'DEMO: 2.5-acre contiguous agricultural parcel in Doon Valley with road access and clear revenue records.',
    features: [
      'Contiguous Single Parcel',
      'Road-Facing Access',
      'Fertile Loamy Soil',
      'Borewell Feasibility',
      'Investment Friendly',
    ],
    nearbyFacilities: [
      'State Highway Access (1.5 km)',
      'Local Town Market (4 km)',
      'Jolly Grant Airport (38 km)',
    ],
    images: [
      { url: '/images/prop-residential-plot.jpg', publicId: '', provider: 'static', caption: 'Open Land & Foothills' },
      { url: '/images/banner-dehradun.jpg', publicId: '', provider: 'static', caption: 'Valley Surroundings' },
    ],
    featured: false,
    isDemo: true,
  },
  {
    title: 'Modern Commercial Investment Space — GMS Road',
    slug: 'modern-commercial-investment-gms-road-dehradun-demo',
    location: 'Dehradun',
    locality: 'GMS Road',
    fullAddress: 'Demo Listing — Commercial Avenue, GMS Road, Dehradun, Uttarakhand 248001',
    category: 'Commercial Property',
    listingType: 'Sale',
    status: 'Available',
    price: 18500000,
    priceUnit: 'Total',
    plotArea: '180 Sq.Yd',
    builtUpArea: '2,600 Sq.Ft',
    dimensions: '32 ft × 50 ft',
    bedrooms: 0,
    bathrooms: 2,
    description:
      'DEMO PROPERTY: Well-located commercial building unit on GMS Road, one of Dehradun’s fastest-growing retail and office corridors. Ideal for investors seeking steady appreciation and tenant demand.',
    shortDescription:
      'DEMO: High-growth commercial unit on GMS Road suitable for retail showrooms, offices, or long-term investment.',
    features: [
      'High Footfall Corridor',
      'Dedicated Front Parking',
      'Modern Glass Frontage',
      'Three-Phase Power Connection',
    ],
    nearbyFacilities: ['ISBT Dehradun (4.5 km)', 'Ballupur Chowk (2.5 km)', 'Banks & ATMs (0.3 km)'],
    images: [
      { url: '/images/prop-commercial.jpg', publicId: '', provider: 'static', caption: 'Commercial Facade' },
    ],
    featured: false,
    isDemo: true,
  },

  // ======================== GUJARAT (4 listings) ========================
  {
    title: 'Contemporary Sandstone Residence — Ahmedabad West',
    slug: 'contemporary-sandstone-residence-ahmedabad-gujarat-demo',
    location: 'Gujarat',
    locality: 'SG Highway Belt, Ahmedabad',
    fullAddress: 'Demo Listing — Serenity Avenue, Near SG Highway, Ahmedabad, Gujarat 380054',
    category: 'Villa',
    listingType: 'Sale',
    status: 'Available',
    price: 26500000,
    priceUnit: 'Total',
    plotArea: '350 Sq.Yd',
    builtUpArea: '4,100 Sq.Ft',
    dimensions: '52 ft × 60 ft',
    bedrooms: 4,
    bathrooms: 5,
    description:
      'DEMO PROPERTY: Architect-designed sandstone, concrete, and glass residence located off SG Highway in Ahmedabad. Set along a landscaped gated avenue with shaded courtyard greenery, spacious living zones, and sustainable cross-ventilation.',
    shortDescription:
      'DEMO: 4 BHK contemporary sandstone and glass villa in a landscaped gated enclave near SG Highway, Ahmedabad.',
    features: [
      'Gated Premium Society',
      'Landscaped Private Courtyard',
      'Home Office Study',
      'Vastu-Aligned Layout',
      'Covered Carport',
      'CCTV Perimeter Security',
    ],
    nearbyFacilities: [
      'SG Highway Corridor (1.2 km)',
      'Corporate Business Hubs (3 km)',
      'Multi-Speciality Hospital (2.8 km)',
      'International Airport (18 km)',
    ],
    images: [
      { url: '/images/banner-gujarat.jpg', publicId: '', provider: 'static', caption: 'Sandstone Villa Exterior' },
      { url: '/images/hero-villa.jpg', publicId: '', provider: 'static', caption: 'Evening Residence Lighting' },
    ],
    featured: true,
    isDemo: true,
  },
  {
    title: 'Gated Residential Plot — Gandhinagar Growth Corridor',
    slug: 'gated-residential-plot-gandhinagar-gujarat-demo',
    location: 'Gujarat',
    locality: 'Gandhinagar / GIFT Vicinity',
    fullAddress: 'Demo Listing — Sector Avenue, Gandhinagar, Gujarat 382010',
    category: 'Investment Property',
    listingType: 'Sale',
    status: 'Available',
    price: 9200000,
    priceUnit: 'Total',
    plotArea: '300 Sq.Yd',
    builtUpArea: '',
    dimensions: '45 ft × 60 ft',
    bedrooms: 0,
    bathrooms: 0,
    description:
      'DEMO PROPERTY: Strategic residential investment plot situated in the high-growth corridor linking Ahmedabad and Gandhinagar. Clean title, wide internal avenues, and strong medium-to-long-term appreciation fundamentals.',
    shortDescription:
      'DEMO: 300 Sq.Yd strategic plot near Gandhinagar–GIFT growth corridor with clean title and wide roads.',
    features: [
      'Clear Title Deed',
      'NA / NOC Ready Zone',
      'Wide Internal Paved Avenue',
      'Strong Infrastructure Growth',
    ],
    nearbyFacilities: [
      'GIFT City Access (8 km)',
      'National Highway (1.5 km)',
      'Universities & Institutes (5 km)',
    ],
    images: [
      { url: '/images/prop-residential-plot.jpg', publicId: '', provider: 'static', caption: 'Residential Plot Avenue' },
      { url: '/images/banner-gujarat.jpg', publicId: '', provider: 'static', caption: 'Surrounding Development Aesthetic' },
    ],
    featured: true,
    isDemo: true,
  },
  {
    title: 'Commercial Land & Plaza Opportunity — Vadodara',
    slug: 'commercial-land-plaza-vadodara-gujarat-demo',
    location: 'Gujarat',
    locality: 'Alkapuri Corridor, Vadodara',
    fullAddress: 'Demo Listing — Main Ring Road, Vadodara, Gujarat 390007',
    category: 'Commercial Plot',
    listingType: 'Sale',
    status: 'Available',
    price: 21000000,
    priceUnit: 'Total',
    plotArea: '420 Sq.Yd',
    builtUpArea: '',
    dimensions: '60 ft × 63 ft',
    bedrooms: 0,
    bathrooms: 0,
    description:
      'DEMO PROPERTY: Main-road commercial land parcel ideal for boutique retail centres, healthcare clinics, banks, or corporate office construction in Vadodara’s thriving commercial belt.',
    shortDescription:
      'DEMO: 420 Sq.Yd main-road commercial parcel in Vadodara ideal for retail, clinic, or office development.',
    features: [
      'Main Road Corner Access',
      'Commercial Zoning',
      'High Visibility Frontage',
      'Easy Heavy-Vehicle Access',
    ],
    nearbyFacilities: ['Railway Station (4 km)', 'Business District (1.8 km)', 'Highway Link (3.5 km)'],
    images: [
      { url: '/images/prop-commercial.jpg', publicId: '', provider: 'static', caption: 'Representative Commercial Plaza' },
    ],
    featured: false,
    isDemo: true,
  },
  {
    title: 'Executive Flat for Rent — Surat Ring Road',
    slug: 'executive-flat-rent-surat-gujarat-demo',
    location: 'Gujarat',
    locality: 'Vesu, Surat',
    fullAddress: 'Demo Listing — Palm Court Residency, Vesu, Surat, Gujarat 395007',
    category: 'Flat / Apartment',
    listingType: 'Rent',
    status: 'Rented',
    price: 42000,
    priceUnit: 'Per Month',
    plotArea: '',
    builtUpArea: '1,850 Sq.Ft',
    dimensions: '',
    bedrooms: 3,
    bathrooms: 3,
    description:
      'DEMO PROPERTY: Sample rented executive apartment listing in Vesu, Surat, showcasing how rented properties are tracked and displayed across the platform.',
    shortDescription:
      'DEMO: 3 BHK executive apartment in Vesu, Surat (sample rented status for admin dashboard testing).',
    features: ['Gated Residency', 'Clubhouse Access', 'Reserved Parking', 'Security Intercom'],
    nearbyFacilities: ['Surat Airport (7 km)', 'Shopping Malls (2 km)'],
    images: [
      { url: '/images/banner-gujarat.jpg', publicId: '', provider: 'static', caption: 'Residence Facade' },
    ],
    featured: false,
    isDemo: true,
  },
];

export const seedDatabase = async ({ quiet = false } = {}) => {
  // 1. Admin account (only create if email does not already exist)
  let admin = await Admin.findOne({ email: env.adminEmail });
  if (!admin) {
    admin = await Admin.create({
      name: env.adminName,
      email: env.adminEmail,
      password: env.adminPassword,
      role: 'superadmin',
    });
    if (!quiet) console.log(`Admin account created: ${admin.email}`);
  } else if (!quiet) {
    console.log(`Admin account already exists: ${admin.email}`);
  }

  // 2. Site settings
  const existingSettings = await SiteSettings.findOne({ singletonKey: 'main' });
  if (!existingSettings) {
    await SiteSettings.create({ singletonKey: 'main' });
    if (!quiet) console.log('Default site settings created.');
  }

  // 3. Clearly labelled demo properties (only if DB has 0 properties)
  const propCount = await Property.countDocuments();
  if (propCount === 0) {
    await Property.insertMany(
      DEMO_PROPERTIES.map((item) => ({
        ...item,
        createdBy: admin._id,
      }))
    );
    if (!quiet) console.log(`Seeded ${DEMO_PROPERTIES.length} clearly labelled DEMO properties.`);
  } else if (!quiet) {
    console.log(`Skipped property seeding (${propCount} properties already exist).`);
  }

  // 4. Sample pending owner submission (only if 0 submissions)
  const subCount = await Submission.countDocuments();
  if (subCount === 0) {
    await Submission.create({
      referenceCode: 'UP-2026-DEMO01',
      ownerName: 'Demo Owner Entry',
      mobileNumber: '9800000000',
      email: '',
      location: 'Dehradun',
      fullAddress: 'Demo Submission — Near Canal Road, Dehradun, Uttarakhand',
      category: 'Residential Plot',
      listingType: 'Sale',
      expectedPrice: 6500000,
      propertyArea: '200 Sq.Yd',
      description:
        'DEMO SUBMISSION: Sample owner listing submission for testing the Approve / Reject workflow inside the Admin Dashboard.',
      images: [
        { url: '/images/prop-residential-plot.jpg', publicId: '', provider: 'static' },
      ],
      status: 'Pending',
    });
  }

  // 5. Sample contact enquiry (only if 0 enquiries)
  const enqCount = await Enquiry.countDocuments();
  if (enqCount === 0) {
    await Enquiry.create({
      name: 'Demo Visitor Enquiry',
      phone: '9800000001',
      email: '',
      subject: 'Plot Enquiry in Dehradun',
      preferredLocation: 'Dehradun',
      message:
        'DEMO ENQUIRY: Interested in viewing residential plot options along Sahastradhara Road and Rajpur Road.',
      source: 'Contact Page',
      status: 'New',
    });
  }
};
