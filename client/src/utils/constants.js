export const COMPANY = {
  name: 'UTTARAKHAND PROPERTIES',
  owner: 'Pushkar Singh Karasi',
  established: 2005,
  office: 'Delhi, India',
  tagline: 'Your Trusted Real Estate Partner Since 2005',
  phones: ['9999709744', '8178556212'],
  areasServed: ['Delhi', 'Dehradun', 'Gujarat'],
};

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

export const BUDGET_OPTIONS_SALE = [
  { label: '₹25 Lakh', value: '2500000' },
  { label: '₹50 Lakh', value: '5000000' },
  { label: '₹1 Crore', value: '10000000' },
  { label: '₹2 Crore', value: '20000000' },
  { label: '₹3 Crore', value: '30000000' },
  { label: '₹5 Crore', value: '50000000' },
  { label: '₹10 Crore', value: '100000000' },
];

export const BUDGET_OPTIONS_RENT = [
  { label: '₹15,000', value: '15000' },
  { label: '₹25,000', value: '25000' },
  { label: '₹50,000', value: '50000' },
  { label: '₹75,000', value: '75000' },
  { label: '₹1 Lakh', value: '100000' },
  { label: '₹2 Lakh', value: '200000' },
];

export const LOCATION_CONFIG = {
  Delhi: {
    name: 'Delhi',
    slug: 'delhi',
    eyebrow: 'Capital Region Portfolio',
    title: 'Properties in Delhi',
    subtitle:
      'Explore residential plots, commercial plots, independent houses, flats, villas, and rental properties across prime Delhi neighbourhoods.',
    banner: '/images/banner-delhi.jpg',
    metaDescription:
      'Properties in Delhi by Uttarakhand Properties. Buy or rent residential plots, commercial plots, independent houses, flats, apartments and villas in Delhi.',
    highlights: [
      { label: 'Residential Plots', category: 'Residential Plot', listingType: '' },
      { label: 'Commercial Plots', category: 'Commercial Plot', listingType: '' },
      { label: 'Independent Houses', category: 'Independent House', listingType: '' },
      { label: 'Flats & Apartments', category: 'Flat / Apartment', listingType: '' },
      { label: 'Villas', category: 'Villa', listingType: '' },
      { label: 'For Rent', category: '', listingType: 'Rent' },
    ],
  },
  Dehradun: {
    name: 'Dehradun',
    slug: 'dehradun',
    eyebrow: 'Himalayan Foothills Portfolio',
    title: 'Plots & Properties in Dehradun',
    subtitle:
      'Discover plots for sale in Dehradun, fertile agricultural land, luxury hillside houses, villas, commercial spaces, and investment properties.',
    banner: '/images/banner-dehradun.jpg',
    metaDescription:
      'Plots for sale in Dehradun, agricultural land, luxury houses, villas and investment properties assisted by Uttarakhand Properties since 2005.',
    highlights: [
      { label: 'Residential Plots', category: 'Residential Plot', listingType: '' },
      { label: 'Agricultural Land', category: 'Agricultural Land', listingType: '' },
      { label: 'Luxury Houses', category: 'Independent House', listingType: '' },
      { label: 'Villas', category: 'Villa', listingType: '' },
      { label: 'Commercial Properties', category: 'Commercial Property', listingType: '' },
      { label: 'Investment Properties', category: 'Investment Property', listingType: '' },
    ],
  },
  Gujarat: {
    name: 'Gujarat',
    slug: 'gujarat',
    eyebrow: 'Western Growth Corridor',
    title: 'Houses & Plots in Gujarat',
    subtitle:
      'Browse houses for sale in Gujarat, gated residential plots, commercial land, contemporary villas, flats, and strategic investment opportunities.',
    banner: '/images/banner-gujarat.jpg',
    metaDescription:
      'Houses for sale in Gujarat, residential plots, commercial land, villas and investment opportunities with Uttarakhand Properties.',
    highlights: [
      { label: 'Residential Plots', category: 'Residential Plot', listingType: '' },
      { label: 'Commercial Land', category: 'Commercial Plot', listingType: '' },
      { label: 'Houses', category: 'Independent House', listingType: '' },
      { label: 'Villas', category: 'Villa', listingType: '' },
      { label: 'Flats', category: 'Flat / Apartment', listingType: '' },
      { label: 'Investment Opportunities', category: 'Investment Property', listingType: '' },
    ],
  },
};

export const FALLBACK_PROPERTY_IMAGE = '/images/hero-villa.jpg';
