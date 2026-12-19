import { useCallback, useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { api } from '../api/client';
import { SEO } from '../components/common/SEO';
import { PropertyCard } from '../components/property/PropertyCard';
import { PropertyFilters } from '../components/property/PropertyFilters';
import { EmptyState } from '../components/common/EmptyState';

export const PropertiesPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const [filters, setFilters] = useState({
    search: searchParams.get('search') || '',
    location: searchParams.get('location') || 'All',
    category: searchParams.get('category') || 'All',
    listingType: searchParams.get('listingType') || 'All',
    status: searchParams.get('status') || 'All',
    minPrice: searchParams.get('minPrice') || '',
    maxPrice: searchParams.get('maxPrice') || '',
    featured: searchParams.get('featured') || '',
    sort: searchParams.get('sort') || 'newest',
  });

  const [properties, setProperties] = useState([]);
  const [pagination, setPagination] = useState({ total: 0, page: 1, totalPages: 1 });
  const [loading, setLoading] = useState(true);

  const syncUrl = useCallback(
    (nextFilters) => {
      const next = new URLSearchParams();
      Object.entries(nextFilters).forEach(([key, val]) => {
        if (val && val !== 'All' && !(key === 'sort' && val === 'newest')) {
          next.set(key, val);
        }
      });
      setSearchParams(next, { replace: true });
    },
    [setSearchParams]
  );

  const fetchProperties = useCallback(async (activeFilters, page = 1) => {
    setLoading(true);
    try {
      const params = { page, limit: 12, sort: activeFilters.sort || 'newest' };
      if (activeFilters.search.trim()) params.search = activeFilters.search.trim();
      if (activeFilters.location !== 'All') params.location = activeFilters.location;
      if (activeFilters.category !== 'All') params.category = activeFilters.category;
      if (activeFilters.listingType !== 'All') params.listingType = activeFilters.listingType;
      if (activeFilters.status !== 'All') params.status = activeFilters.status;
      if (activeFilters.minPrice) params.minPrice = activeFilters.minPrice;
      if (activeFilters.maxPrice) params.maxPrice = activeFilters.maxPrice;
      if (activeFilters.featured === 'true') params.featured = 'true';

      const { data } = await api.get('/properties', { params });
      setProperties(data.properties || []);
      setPagination(data.pagination || { total: 0, page: 1, totalPages: 1 });
    } catch {
      setProperties([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const t = setTimeout(() => {
      fetchProperties(filters, 1);
    }, 180);
    return () => clearTimeout(t);
  }, [filters, fetchProperties]);

  const handleChange = (patch) => {
    setFilters((prev) => {
      const next = { ...prev, ...patch };
      syncUrl(next);
      return next;
    });
  };

  const resetFilters = () => {
    const empty = {
      search: '',
      location: 'All',
      category: 'All',
      listingType: 'All',
      status: 'All',
      minPrice: '',
      maxPrice: '',
      featured: '',
      sort: 'newest',
    };
    setFilters(empty);
    syncUrl(empty);
  };

  return (
    <>
      <SEO
        title="All Properties — Delhi, Dehradun & Gujarat"
        description="Search residential plots, commercial plots, houses, flats, villas, agricultural land and rentals across Delhi, Dehradun and Gujarat."
      />

      <section className="bg-navy-950 pt-32 pb-12 text-white">
        <div className="container-lux">
          <p className="eyebrow-light">Complete Catalogue</p>
          <h1 className="mt-3 font-serif text-4xl font-bold sm:text-5xl">
            {filters.featured === 'true' ? 'Featured Properties' : 'Explore All Properties'}
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-slate-300 sm:text-base">
            Filter listings by city, category, sale or rent status, and budget across Delhi,
            Dehradun and Gujarat.
          </p>
        </div>
      </section>

      <section className="bg-white py-12 lg:py-16">
        <div className="container-lux">
          <PropertyFilters filters={filters} onChange={handleChange} onReset={resetFilters} />

          <div className="mt-6 flex flex-wrap items-center justify-between gap-2 text-sm text-slateink">
            <p>
              Showing <strong className="text-navy-900">{properties.length}</strong> of{' '}
              <strong className="text-navy-900">{pagination.total}</strong> properties
            </p>
            {filters.featured === 'true' && (
              <button
                type="button"
                onClick={() => handleChange({ featured: '' })}
                className="text-xs font-semibold uppercase tracking-wider text-gold-600 hover:underline"
              >
                Show non-featured too
              </button>
            )}
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-24">
              <Loader2 className="h-7 w-7 animate-spin text-gold-600" />
            </div>
          ) : properties.length === 0 ? (
            <div className="mt-8">
              <EmptyState
                title="No properties match your filters"
                message="Try resetting your filters or searching with broader keywords."
                action={
                  <button type="button" onClick={resetFilters} className="btn-navy">
                    Reset All Filters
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
