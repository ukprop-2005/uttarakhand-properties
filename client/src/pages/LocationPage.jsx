import { useCallback, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Loader2, MapPin } from 'lucide-react';
import { api } from '../api/client';
import { SEO } from '../components/common/SEO';
import { PropertyCard } from '../components/property/PropertyCard';
import { PropertyFilters } from '../components/property/PropertyFilters';
import { EmptyState } from '../components/common/EmptyState';
import { LOCATION_CONFIG } from '../utils/constants';

export const LocationPage = ({ locationName }) => {
  const cfg = LOCATION_CONFIG[locationName];
  const [properties, setProperties] = useState([]);
  const [pagination, setPagination] = useState({ total: 0, page: 1, totalPages: 1 });
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    search: '',
    location: locationName,
    category: 'All',
    listingType: 'All',
    status: 'All',
    minPrice: '',
    maxPrice: '',
    sort: 'newest',
  });

  // Reset filters when switching between Delhi / Dehradun / Gujarat routes
  useEffect(() => {
    setFilters({
      search: '',
      location: locationName,
      category: 'All',
      listingType: 'All',
      status: 'All',
      minPrice: '',
      maxPrice: '',
      sort: 'newest',
    });
  }, [locationName]);

  const fetchProperties = useCallback(async (activeFilters, page = 1) => {
    setLoading(true);
    try {
      const params = {
        location: locationName,
        sort: activeFilters.sort,
        page,
        limit: 12,
      };
      if (activeFilters.search.trim()) params.search = activeFilters.search.trim();
      if (activeFilters.category !== 'All') params.category = activeFilters.category;
      if (activeFilters.listingType !== 'All') params.listingType = activeFilters.listingType;
      if (activeFilters.status !== 'All') params.status = activeFilters.status;
      if (activeFilters.minPrice) params.minPrice = activeFilters.minPrice;
      if (activeFilters.maxPrice) params.maxPrice = activeFilters.maxPrice;

      const { data } = await api.get('/properties', { params });
      setProperties(data.properties || []);
      setPagination(data.pagination || { total: 0, page: 1, totalPages: 1 });
    } catch {
      setProperties([]);
    } finally {
      setLoading(false);
    }
  }, [locationName]);

  useEffect(() => {
    const t = setTimeout(() => fetchProperties(filters, 1), 180);
    return () => clearTimeout(t);
  }, [filters, fetchProperties]);

  const handleFilterChange = (patch) => {
    setFilters((prev) => ({ ...prev, ...patch }));
  };

  const resetFilters = () => {
    setFilters({
      search: '',
      location: locationName,
      category: 'All',
      listingType: 'All',
      status: 'All',
      minPrice: '',
      maxPrice: '',
      sort: 'newest',
    });
  };

  const applyHighlight = (hl) => {
    setFilters((prev) => ({
      ...prev,
      category: hl.category || 'All',
      listingType: hl.listingType || 'All',
    }));
  };

  return (
    <>
      <SEO
        title={cfg.title}
        description={cfg.metaDescription}
        image={cfg.banner}
      />

      {/* Location Hero Banner */}
      <section className="relative flex min-h-[440px] items-end overflow-hidden bg-navy-950 pt-32 pb-14">
        <img
          src={cfg.banner}
          alt={cfg.title}
          className="absolute inset-0 h-full w-full object-cover animate-hero-zoom"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/92 via-navy-950/55 to-navy-950/45" />
        <div className="container-lux relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl"
          >
            <p className="eyebrow-light">{cfg.eyebrow}</p>
            <h1 className="mt-3 font-serif text-4xl font-bold text-white sm:text-5xl">
              {cfg.title}
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base">
              {cfg.subtitle}
            </p>
          </motion.div>

          {/* City-specific category quick pills */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.15 }}
            className="mt-7 flex flex-wrap gap-2"
          >
            <button
              type="button"
              onClick={resetFilters}
              className={`rounded-sm border px-3.5 py-2 text-xs font-semibold uppercase tracking-wider transition ${
                filters.category === 'All' && filters.listingType === 'All'
                  ? 'border-gold-400 bg-gold-500 text-navy-950'
                  : 'border-white/30 bg-navy-950/50 text-white backdrop-blur-sm hover:border-gold-400 hover:text-gold-200'
              }`}
            >
              All {locationName}
            </button>
            {cfg.highlights.map((hl) => {
              const isSelected =
                (hl.category && filters.category === hl.category) ||
                (!hl.category && hl.listingType && filters.listingType === hl.listingType);
              return (
                <button
                  key={hl.label}
                  type="button"
                  onClick={() => applyHighlight(hl)}
                  className={`rounded-sm border px-3.5 py-2 text-xs font-semibold uppercase tracking-wider transition ${
                    isSelected
                      ? 'border-gold-400 bg-gold-500 text-navy-950'
                      : 'border-white/30 bg-navy-950/50 text-white backdrop-blur-sm hover:border-gold-400 hover:text-gold-200'
                  }`}
                >
                  {hl.label}
                </button>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Listings Section */}
      <section className="bg-white py-14 lg:py-16">
        <div className="container-lux">
          <PropertyFilters
            filters={filters}
            onChange={handleFilterChange}
            onReset={resetFilters}
            hideLocation
          />

          <div className="mt-6 flex items-center justify-between text-sm text-slateink">
            <p className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-gold-600" />
              Showing <strong className="text-navy-900">{properties.length}</strong> of{' '}
              <strong className="text-navy-900">{pagination.total}</strong> properties in{' '}
              {locationName}
            </p>
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-24">
              <Loader2 className="h-7 w-7 animate-spin text-gold-600" />
            </div>
          ) : properties.length === 0 ? (
            <div className="mt-8">
              <EmptyState
                title={`No matching properties in ${locationName}`}
                message="Try widening your budget range, clearing a category filter, or contact us directly for off-market options."
                action={
                  <button type="button" onClick={resetFilters} className="btn-navy">
                    Show All {locationName} Listings
                  </button>
                }
              />
            </div>
          ) : (
            <div className="mt-8 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
              {properties.map((property, idx) => (
                <PropertyCard key={property._id} property={property} index={idx} />
              ))}
            </div>
          )}

          {pagination.totalPages > 1 && (
            <div className="mt-12 flex justify-center gap-2">
              {Array.from({ length: pagination.totalPages }, (_, i) => i + 1).map((pageNum) => (
                <button
                  key={pageNum}
                  type="button"
                  onClick={() => fetchProperties(filters, pageNum)}
                  className={`h-10 w-10 rounded-sm border text-sm font-semibold transition ${
                    pagination.page === pageNum
                      ? 'border-navy-900 bg-navy-900 text-gold-300'
                      : 'border-slate-200 bg-white text-navy-900 hover:border-navy-900'
                  }`}
                >
                  {pageNum}
                </button>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
};
