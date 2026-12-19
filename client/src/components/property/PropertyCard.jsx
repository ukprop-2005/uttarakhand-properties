import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Bath,
  BedDouble,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Maximize2,
  MessageCircle,
  Star,
} from 'lucide-react';
import {
  buildPropertyWhatsAppMessage,
  buildWhatsAppUrl,
  formatPriceINR,
  getPropertyImageList,
} from '../../utils/format';
import { useSettings } from '../../context/SettingsContext';
import { FALLBACK_PROPERTY_IMAGE } from '../../utils/constants';

export const PropertyCard = ({ property, index = 0 }) => {
  const images = getPropertyImageList(property);
  const [imgIdx, setImgIdx] = useState(0);
  const { settings } = useSettings();

  const areaText = property.builtUpArea || property.plotArea || 'Area on Request';
  const showBedsBaths = property.bedrooms > 0 || property.bathrooms > 0;

  const prevImage = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setImgIdx((prev) => (prev - 1 + images.length) % images.length);
  };

  const nextImage = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setImgIdx((prev) => (prev + 1) % images.length);
  };

  const whatsappHref = buildWhatsAppUrl(
    settings.primaryPhone,
    buildPropertyWhatsAppMessage(property)
  );

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55, delay: Math.min(index * 0.06, 0.3), ease: [0.22, 1, 0.36, 1] }}
      className="group flex flex-col overflow-hidden rounded-sm border border-slate-200/80 bg-white shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:border-gold-400/50 hover:shadow-cardHover"
    >
      {/* Image Carousel */}
      <div className="relative aspect-[16/10] overflow-hidden bg-navy-900">
        <Link to={`/properties/${property.slug}`} className="block h-full w-full">
          <img
            src={images[imgIdx]?.url || FALLBACK_PROPERTY_IMAGE}
            alt={images[imgIdx]?.caption || property.title}
            loading="lazy"
            onError={(e) => {
              e.currentTarget.src = FALLBACK_PROPERTY_IMAGE;
            }}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-950/65 via-transparent to-navy-950/20" />
        </Link>

        {/* Top Badges */}
        <div className="pointer-events-none absolute left-3 top-3 flex flex-wrap gap-1.5">
          <span
            className={`rounded-sm px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${
              property.listingType === 'Rent'
                ? 'bg-gold-500 text-navy-950'
                : 'bg-navy-900 text-white'
            }`}
          >
            For {property.listingType}
          </span>
          {property.status !== 'Available' && (
            <span className="rounded-sm bg-red-600 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
              {property.status}
            </span>
          )}
          {property.featured && property.status === 'Available' && (
            <span className="inline-flex items-center gap-1 rounded-sm bg-white/95 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-navy-900">
              <Star className="h-2.5 w-2.5 fill-gold-500 text-gold-500" />
              Featured
            </span>
          )}
        </div>

        {/* Demo label when applicable */}
        {property.isDemo && (
          <span className="pointer-events-none absolute right-3 top-3 rounded-sm border border-white/30 bg-navy-950/75 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-gold-200 backdrop-blur-sm">
            Demo
          </span>
        )}

        {/* Slider Controls if multiple images */}
        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={prevImage}
              aria-label="Previous image"
              className="absolute left-2.5 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-navy-950/65 text-white opacity-0 backdrop-blur-sm transition hover:bg-gold-500 hover:text-navy-950 group-hover:opacity-100"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={nextImage}
              aria-label="Next image"
              className="absolute right-2.5 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-navy-950/65 text-white opacity-0 backdrop-blur-sm transition hover:bg-gold-500 hover:text-navy-950 group-hover:opacity-100"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
            <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
              {images.map((_, dotIdx) => (
                <button
                  key={dotIdx}
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setImgIdx(dotIdx);
                  }}
                  aria-label={`View photo ${dotIdx + 1}`}
                  className={`h-1.5 rounded-full transition-all ${
                    dotIdx === imgIdx ? 'w-5 bg-gold-400' : 'w-1.5 bg-white/60 hover:bg-white'
                  }`}
                />
              ))}
            </div>
          </>
        )}

        {/* Price Overlay */}
        <div className="pointer-events-none absolute bottom-3 left-3">
          <p className="font-serif text-xl font-bold tracking-tight text-white drop-shadow">
            {formatPriceINR(property.price, property.priceUnit, property.listingType)}
          </p>
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-wider text-gold-600">
          <span>{property.category}</span>
          <span className="inline-flex items-center gap-1 text-slateink">
            <MapPin className="h-3.5 w-3.5 text-gold-500" />
            {property.location}
          </span>
        </div>

        <h3 className="mt-2 font-serif text-lg font-semibold leading-snug text-navy-900 transition-colors group-hover:text-navy-700">
          <Link to={`/properties/${property.slug}`} className="line-clamp-2">
            {property.title}
          </Link>
        </h3>

        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slateink">
          {property.shortDescription || property.description}
        </p>

        {/* Key Specs */}
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-y border-slate-100 py-3 text-xs font-medium text-navy-800">
          <span className="inline-flex items-center gap-1.5">
            <Maximize2 className="h-3.5 w-3.5 text-gold-600" />
            {areaText}
          </span>
          {showBedsBaths && (
            <>
              <span className="inline-flex items-center gap-1.5">
                <BedDouble className="h-3.5 w-3.5 text-gold-600" />
                {property.bedrooms} Bed
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Bath className="h-3.5 w-3.5 text-gold-600" />
                {property.bathrooms} Bath
              </span>
            </>
          )}
        </div>

        {/* Actions */}
        <div className="mt-4 flex items-center gap-2.5 pt-1">
          <Link
            to={`/properties/${property.slug}`}
            className="btn-navy flex-1 px-4 py-2.5 text-xs uppercase tracking-wider"
          >
            View Details
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-[38px] items-center justify-center gap-1.5 rounded-sm border border-emerald-600/30 bg-emerald-50 px-3.5 text-xs font-semibold text-emerald-700 transition hover:bg-emerald-600 hover:text-white"
            title="Enquire on WhatsApp"
          >
            <MessageCircle className="h-4 w-4" />
            <span className="hidden sm:inline">WhatsApp</span>
          </a>
        </div>
      </div>
    </motion.article>
  );
};
