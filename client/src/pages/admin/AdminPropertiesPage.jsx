import { useCallback, useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import {
  Edit3,
  ExternalLink,
  Loader2,
  Plus,
  Search,
  Star,
  Trash2,
} from 'lucide-react';
import { api, getErrorMessage } from '../../api/client';
import { PropertyFormModal } from '../../components/admin/PropertyFormModal';
import { SEO } from '../../components/common/SEO';
import { useToast } from '../../context/ToastContext';
import { CATEGORIES, FALLBACK_PROPERTY_IMAGE, LOCATIONS, PROPERTY_STATUSES } from '../../utils/constants';
import { formatPriceINR } from '../../utils/format';

export const AdminPropertiesPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { showToast } = useToast();

  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [location, setLocation] = useState(searchParams.get('location') || 'All');
  const [category, setCategory] = useState('All');
  const [status, setStatus] = useState('All');
  const [modalOpen, setModalOpen] = useState(searchParams.get('new') === '1');
  const [editingProperty, setEditingProperty] = useState(null);

  const loadProperties = useCallback(async () => {
    setLoading(true);
    try {
      const params = { limit: 60, sort: 'newest', includeUnavailable: 'true' };
      if (search.trim()) params.search = search.trim();
      if (location !== 'All') params.location = location;
      if (category !== 'All') params.category = category;
      if (status !== 'All') params.status = status;

      const { data } = await api.get('/properties', { params });
      setProperties(data.properties || []);
    } catch (err) {
      showToast(getErrorMessage(err), 'error');
    } finally {
      setLoading(false);
    }
  }, [search, location, category, status, showToast]);

  useEffect(() => {
    const t = setTimeout(loadProperties, 160);
    return () => clearTimeout(t);
  }, [loadProperties]);

  const handleQuickStatus = async (prop, newStatus) => {
    try {
      await api.patch(`/properties/${prop._id}`, { status: newStatus });
      setProperties((prev) =>
        prev.map((item) => (item._id === prop._id ? { ...item, status: newStatus } : item))
      );
      showToast(`Status changed to ${newStatus}.`, 'success');
    } catch (err) {
      showToast(getErrorMessage(err), 'error');
    }
  };

  const handleToggleFeatured = async (prop) => {
    const next = !prop.featured;
    try {
      await api.patch(`/properties/${prop._id}`, { featured: next });
      setProperties((prev) =>
        prev.map((item) => (item._id === prop._id ? { ...item, featured: next } : item))
      );
      showToast(next ? 'Marked as Featured.' : 'Removed from Featured.', 'success');
    } catch (err) {
      showToast(getErrorMessage(err), 'error');
    }
  };

  const handleDelete = async (prop) => {
    if (!window.confirm(`Permanently delete "${prop.title}"? This action cannot be undone.`)) {
      return;
    }
    try {
      await api.delete(`/properties/${prop._id}`);
      setProperties((prev) => prev.filter((item) => item._id !== prop._id));
      showToast('Property deleted permanently.', 'success');
    } catch (err) {
      showToast(getErrorMessage(err), 'error');
    }
  };

  const openAddModal = () => {
    setEditingProperty(null);
    setModalOpen(true);
  };

  const openEditModal = (prop) => {
    setEditingProperty(prop);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setEditingProperty(null);
    if (searchParams.get('new')) {
      const next = new URLSearchParams(searchParams);
      next.delete('new');
      setSearchParams(next, { replace: true });
    }
  };

  return (
    <>
      <SEO title="Manage Properties | Admin" />
      <div className="space-y-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
              Inventory Control
            </p>
            <h1 className="mt-1 font-serif text-3xl font-bold text-navy-900">
              Manage Properties
            </h1>
          </div>
          <button type="button" onClick={openAddModal} className="btn-gold">
            <Plus className="h-4 w-4" />
            Add Property
          </button>
        </div>

        {/* Filter Bar */}
        <div className="grid gap-3 rounded-sm border border-slate-200 bg-white p-4 sm:grid-cols-2 lg:grid-cols-5">
          <div className="relative lg:col-span-2">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search title, locality, address…"
              className="input-lux pl-9"
            />
          </div>
          <select value={location} onChange={(e) => setLocation(e.target.value)} className="input-lux">
            <option value="All">All Locations</option>
            {LOCATIONS.map((loc) => (
              <option key={loc} value={loc}>{loc}</option>
            ))}
          </select>
          <select value={category} onChange={(e) => setCategory(e.target.value)} className="input-lux">
            <option value="All">All Categories</option>
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
          <select value={status} onChange={(e) => setStatus(e.target.value)} className="input-lux">
            <option value="All">All Statuses</option>
            {PROPERTY_STATUSES.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>

        {/* Table */}
        <div className="overflow-hidden rounded-sm border border-slate-200 bg-white shadow-card">
          {loading ? (
            <div className="flex items-center justify-center py-20">
              <Loader2 className="h-7 w-7 animate-spin text-gold-600" />
            </div>
          ) : properties.length === 0 ? (
            <div className="p-12 text-center text-sm text-slateink">
              No properties match your filter criteria.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[900px] text-left text-sm">
                <thead className="bg-ivory text-[11px] uppercase tracking-wider text-slateink">
                  <tr>
                    <th className="px-5 py-3.5 font-semibold">Property</th>
                    <th className="px-4 py-3.5 font-semibold">Location / Category</th>
                    <th className="px-4 py-3.5 font-semibold">Price</th>
                    <th className="px-4 py-3.5 font-semibold">Status</th>
                    <th className="px-4 py-3.5 text-center font-semibold">Featured</th>
                    <th className="px-5 py-3.5 text-right font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {properties.map((prop) => (
                    <tr key={prop._id} className="hover:bg-ivory/60">
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-3">
                          <img
                            src={prop.images?.[0]?.url || FALLBACK_PROPERTY_IMAGE}
                            alt=""
                            className="h-12 w-16 shrink-0 rounded-sm object-cover"
                          />
                          <div className="min-w-0">
                            <p className="max-w-[260px] truncate font-semibold text-navy-900">
                              {prop.title}
                            </p>
                            <p className="mt-0.5 text-xs text-slateink">
                              For {prop.listingType}
                              {prop.isDemo ? ' · Demo Listing' : ''}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3.5">
                        <p className="font-medium text-navy-900">{prop.location}</p>
                        <p className="text-xs text-slateink">{prop.category}</p>
                      </td>
                      <td className="px-4 py-3.5 font-semibold text-navy-900">
                        {formatPriceINR(prop.price, prop.priceUnit, prop.listingType)}
                      </td>
                      <td className="px-4 py-3.5">
                        <select
                          value={prop.status}
                          onChange={(e) => handleQuickStatus(prop, e.target.value)}
                          className={`rounded-sm border px-2.5 py-1 text-xs font-semibold focus:outline-none ${
                            prop.status === 'Available'
                              ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                              : prop.status === 'Sold'
                                ? 'border-red-200 bg-red-50 text-red-800'
                                : 'border-amber-200 bg-amber-50 text-amber-800'
                          }`}
                        >
                          {PROPERTY_STATUSES.map((st) => (
                            <option key={st} value={st}>
                              {st}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="px-4 py-3.5 text-center">
                        <button
                          type="button"
                          onClick={() => handleToggleFeatured(prop)}
                          className={`inline-flex h-8 w-8 items-center justify-center rounded-sm border transition ${
                            prop.featured
                              ? 'border-gold-400 bg-gold-50 text-gold-600'
                              : 'border-slate-200 text-slate-400 hover:border-gold-400 hover:text-gold-600'
                          }`}
                          title={prop.featured ? 'Remove from Featured' : 'Mark as Featured'}
                        >
                          <Star className={`h-4 w-4 ${prop.featured ? 'fill-gold-500' : ''}`} />
                        </button>
                      </td>
                      <td className="px-5 py-3.5">
                        <div className="flex items-center justify-end gap-1.5">
                          <Link
                            to={`/properties/${prop.slug}`}
                            target="_blank"
                            className="rounded-sm border border-slate-200 p-2 text-slate-600 hover:border-navy-900 hover:text-navy-900"
                            title="View Live"
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                          </Link>
                          <button
                            type="button"
                            onClick={() => openEditModal(prop)}
                            className="rounded-sm border border-slate-200 p-2 text-navy-900 hover:border-gold-500 hover:bg-gold-50"
                            title="Edit Property"
                          >
                            <Edit3 className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDelete(prop)}
                            className="rounded-sm border border-slate-200 p-2 text-red-600 hover:border-red-500 hover:bg-red-50"
                            title="Delete Property"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      <AnimatePresence>
        {modalOpen && (
          <PropertyFormModal
            property={editingProperty}
            onClose={closeModal}
            onSaved={() => {
              closeModal();
              loadProperties();
            }}
          />
        )}
      </AnimatePresence>
    </>
  );
};
