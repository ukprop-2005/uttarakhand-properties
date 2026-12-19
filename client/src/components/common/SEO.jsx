import { useEffect } from 'react';
import { COMPANY } from '../../utils/constants';

const setMetaTag = (attr, key, content) => {
  if (!content) return;
  let tag = document.querySelector(`meta[${attr}="${key}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
};

export const SEO = ({ title, description, image, canonicalPath, jsonLd }) => {
  useEffect(() => {
    const fullTitle = title
      ? `${title} | ${COMPANY.name}`
      : `${COMPANY.name} | ${COMPANY.tagline}`;
    document.title = fullTitle;

    const desc =
      description ||
      'Uttarakhand Properties — Established 2005 in Delhi. Explore residential plots, commercial plots, houses, flats, villas, agricultural land and rentals across Delhi, Dehradun and Gujarat.';

    setMetaTag('name', 'description', desc);
    setMetaTag('property', 'og:title', fullTitle);
    setMetaTag('property', 'og:description', desc);
    setMetaTag('property', 'og:type', 'website');
    if (image) {
      const absoluteImage = image.startsWith('http')
        ? image
        : `${window.location.origin}${image}`;
      setMetaTag('property', 'og:image', absoluteImage);
    }

    const canonicalUrl = `${window.location.origin}${canonicalPath || window.location.pathname}`;
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);
    setMetaTag('property', 'og:url', canonicalUrl);

    const scriptId = 'up-json-ld-schema';
    const existing = document.getElementById(scriptId);
    if (existing) existing.remove();

    const defaultSchema = {
      '@context': 'https://schema.org',
      '@type': 'RealEstateAgent',
      name: COMPANY.name,
      description: desc,
      foundingDate: '2005',
      areaServed: ['Delhi', 'Dehradun', 'Gujarat'],
      telephone: `+91-${COMPANY.phones[0]}`,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Delhi',
        addressCountry: 'IN',
      },
      url: window.location.origin,
    };

    const script = document.createElement('script');
    script.id = scriptId;
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(jsonLd || defaultSchema);
    document.head.appendChild(script);

    return () => {
      const el = document.getElementById(scriptId);
      if (el) el.remove();
    };
  }, [title, description, image, canonicalPath, jsonLd]);

  return null;
};
