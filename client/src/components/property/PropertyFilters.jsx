import { RotateCcw, Search } from 'lucide-react';
import {
  BUDGET_OPTIONS_RENT,
  BUDGET_OPTIONS_SALE,
  CATEGORIES,
  LOCATIONS,
} from '../../utils/constants';

export const PropertyFilters = ({
  filters,
  onChange,
  onReset,
  hideLocation = false,
}) => {
  const budgetOptions =
    filters.listingType === 'Rent' ? BUDGET_OPTIONS_RENT : BUDGET_OPTIONS_SALE;

  return (
    <div className="rounded-sm border border-slate-200 bg-ivory p-4 sm:p-5">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
        <div className="sm:col-span-2 lg:col-span-2">
          <label className="label-lux">Search Keyword</label>
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={filters.search}
              onChange={(e) => onChange({ search: e.target.value })}
              placeholder="Title, locality, road, sector…"
              className="input-lux pl-9"
            />
          </div>
        </div>

        {!hideLocation && (
          <div>
            <label className="label-lux">Location</label>
            <select
              value={filters.location}
              onChange={(e) => onChange({ location: e.target.value })}
              className="input-lux"
            >
              <option value="All">All Locations</option>
              {LOCATIONS.map((loc) => (
                <option key={loc} value={loc}>
                  {loc}
                </option>
              ))}
            </select>
          </div>
        )}

        <div>
          <label className="label-lux">Category</label>
          <select
            value={filters.category}
            onChange={(e) => onChange({ category: e.target.value })}
            className="input-lux"
          >
            <option value="All">All Categories</option>
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="label-lux">Buy / Rent</label>
          <select
            value={filters.listingType}
            onChange={(e) => onChange({ listingType: e.target.value, minPrice: '', maxPrice: '' })}
            className="input-lux"
          >
            <option value="All">All Types</option>
            <option value="Sale">Buy (Sale)</option>
            <option value="Rent">Rent</option>
          </select>
        </div>

        <div>
          <label className="label-lux">Sort By</label>
          <select
            value={filters.sort}
            onChange={(e) => onChange({ sort: e.target.value })}
            className="input-lux"
          >
            <option value="newest">Newest First</option>
            <option value="featured">Featured First</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-end justify-between gap-3 border-t border-slate-200/80 pt-3">
        <div className="flex flex-wrap items-end gap-3">
          <div className="w-36">
            <label className="label-lux">Min Budget</label>
            <select
              value={filters.minPrice}
              onChange={(e) => onChange({ minPrice: e.target.value })}
              className="input-lux py-2 text-xs"
            >
              <option value="">Any</option>
              {budgetOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
          <div className="w-36">
            <label className="label-lux">Max Budget</label>
            <select
              value={filters.maxPrice}
              onChange={(e) => onChange({ maxPrice: e.target.value })}
              className="input-lux py-2 text-xs"
            >
              <option value="">Any</option>
              {budgetOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
          <div className="w-36">
            <label className="label-lux">Status</label>
            <select
              value={filters.status}
              onChange={(e) => onChange({ status: e.target.value })}
              className="input-lux py-2 text-xs"
            >
              <option value="All">All Statuses</option>
              <option value="Available">Available</option>
              <option value="Sold">Sold</option>
              <option value="Rented">Rented</option>
            </select>
          </div>
        </div>

        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1.5 rounded-sm border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-navy-800 transition hover:border-navy-900 hover:bg-navy-900 hover:text-white"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset Filters
        </button>
      </div>
    </div>
  );
};
