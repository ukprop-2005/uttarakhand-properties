import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';
import {
  BUDGET_OPTIONS_RENT,
  BUDGET_OPTIONS_SALE,
  CATEGORIES,
  LOCATIONS,
} from '../../utils/constants';

export const SearchBar = ({ compact = false, initialValues = {} }) => {
  const navigate = useNavigate();
  const [location, setLocation] = useState(initialValues.location || 'All');
  const [category, setCategory] = useState(initialValues.category || 'All');
  const [listingType, setListingType] = useState(initialValues.listingType || 'Sale');
  const [minPrice, setMinPrice] = useState(initialValues.minPrice || '');
  const [maxPrice, setMaxPrice] = useState(initialValues.maxPrice || '');

  const budgetOptions = listingType === 'Rent' ? BUDGET_OPTIONS_RENT : BUDGET_OPTIONS_SALE;

  const handleSubmit = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (location && location !== 'All') params.set('location', location);
    if (category && category !== 'All') params.set('category', category);
    if (listingType && listingType !== 'All') params.set('listingType', listingType);
    if (minPrice) params.set('minPrice', minPrice);
    if (maxPrice) params.set('maxPrice', maxPrice);
    navigate(`/properties?${params.toString()}`);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={`rounded-sm border border-white/20 bg-white p-4 shadow-luxury sm:p-5 ${
        compact ? '' : 'lg:p-6'
      }`}
    >
      {/* Top Buy / Rent / All segmented toggle */}
      <div className="mb-4 flex flex-wrap items-center gap-2 border-b border-slate-100 pb-3">
        {[
          { label: 'Buy', value: 'Sale' },
          { label: 'Rent', value: 'Rent' },
          { label: 'All Listings', value: 'All' },
        ].map((tab) => (
          <button
            key={tab.value}
            type="button"
            onClick={() => {
              setListingType(tab.value);
              setMinPrice('');
              setMaxPrice('');
            }}
            className={`rounded-sm px-4 py-1.5 text-xs font-semibold uppercase tracking-wider transition-all ${
              listingType === tab.value
                ? 'bg-navy-900 text-gold-300 shadow-sm'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-navy-900'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5 lg:items-end">
        <div>
          <label htmlFor="hero-location" className="label-lux">
            Location
          </label>
          <select
            id="hero-location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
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

        <div>
          <label htmlFor="hero-category" className="label-lux">
            Property Category
          </label>
          <select
            id="hero-category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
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
          <label htmlFor="hero-min-price" className="label-lux">
            Min Budget
          </label>
          <select
            id="hero-min-price"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            className="input-lux"
          >
            <option value="">No Minimum</option>
            {budgetOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="hero-max-price" className="label-lux">
            Max Budget
          </label>
          <select
            id="hero-max-price"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            className="input-lux"
          >
            <option value="">No Maximum</option>
            {budgetOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <button
            type="submit"
            className="btn-gold h-[42px] w-full justify-center whitespace-nowrap"
          >
            <Search className="h-4 w-4" />
            Search Properties
          </button>
        </div>
      </div>
    </form>
  );
};
