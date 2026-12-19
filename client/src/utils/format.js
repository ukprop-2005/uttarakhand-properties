import { COMPANY } from './constants';

export const formatPriceINR = (amount, unit = 'Total', listingType = 'Sale') => {
  const num = Number(amount);
  if (!Number.isFinite(num) || num <= 0) return 'Price on Request';

  let formatted = '';
  if (num >= 10000000) {
    formatted = `₹${(num / 10000000).toFixed(num % 10000000 === 0 ? 0 : 2).replace(/\.00$/, '')} Cr`;
  } else if (num >= 100000) {
    formatted = `₹${(num / 100000).toFixed(num % 100000 === 0 ? 0 : 2).replace(/\.00$/, '')} Lakh`;
  } else {
    formatted = `₹${num.toLocaleString('en-IN')}`;
  }

  if (unit === 'Per Month' || (listingType === 'Rent' && unit === 'Total')) {
    return `${formatted} / mo`;
  }
  if (unit && unit !== 'Total') {
    return `${formatted} ${unit}`;
  }
  return formatted;
};

export const buildWhatsAppUrl = (phone, message) => {
  const digits = String(phone || COMPANY.phones[0]).replace(/\D/g, '');
  const fullPhone = digits.length === 10 ? `91${digits}` : digits;
  const text = encodeURIComponent(
    message || `Hello ${COMPANY.name}, I would like to enquire about a property.`
  );
  return `https://wa.me/${fullPhone}?text=${text}`;
};

export const buildPropertyWhatsAppMessage = (property) => {
  const price = formatPriceINR(property.price, property.priceUnit, property.listingType);
  const url = `${window.location.origin}/properties/${property.slug}`;
  return `Hello ${COMPANY.name}, I am interested in this property:\n\n• ${property.title}\n• Location: ${property.location}\n• Type: ${property.category} (${property.listingType})\n• Price: ${price}\n• Link: ${url}\n\nPlease share more details.`;
};

export const formatDate = (dateValue) => {
  if (!dateValue) return '—';
  return new Date(dateValue).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
};

export const getPropertyImageList = (property) => {
  if (property?.images && property.images.length > 0) {
    return property.images;
  }
  return [{ url: '/images/hero-villa.jpg', caption: property?.title || 'Property Image' }];
};
