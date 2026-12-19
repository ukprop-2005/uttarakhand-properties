import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ImagePlus, Loader2, Trash2, X } from 'lucide-react';
import { api, getErrorMessage } from '../../api/client';
import { useToast } from '../../context/ToastContext';
import {
  CATEGORIES,
  LISTING_TYPES,
  LOCATIONS,
  PRICE_UNITS,
  PROPERTY_STATUSES,
} from '../../utils/constants';

export const PropertyFormModal = ({ property, onClose, onSaved }) => {
  const isEditing = Boolean(property);
  const { showToast } = useToast();

  const [form, setForm] = useState({
    title: property?.title || '',
    location: property?.location || 'Delhi',
    locality: property?.locality || '',
    fullAddress: property?.fullAddress || '',
    category: property?.category || 'Residential Plot',
    listingType: property?.listingType || 'Sale',
    status: property?.status || 'Available',
    price: property?.price ?? '',
    priceUnit: property?.priceUnit || 'Total',
    plotArea: property?.plotArea || '',
    builtUpArea: property?.builtUpArea || '',
    dimensions: property?.dimensions || '',
    bedrooms: property?.bedrooms ?? 0,
    bathrooms: property?.bathrooms ?? 0,
    description: property?.description || '',
    featuresText: (property?.features || []).join(', '),
    nearbyText: (property?.nearbyFacilities || []).join(', '),
    featured: Boolean(property?.featured),
    isDemo: Boolean(property?.isDemo),
  });

  const [existingImages, setExistingImages] = useState(property?.images || []);
  const [removedImageIds, setRemovedImageIds] = useState([]);
  const [newFiles, setNewFiles] = useState([]);
  const [newPreviews, setNewPreviews] = useState([]);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    return () => {
      newPreviews.forEach((p) => URL.revokeObjectURL(p.url));
    };
  }, [newPreviews]);

  const handleFilePick = (e) => {
    const picked = Array.from(e.target.files || []);
    const remaining = Math.max(0, 12 - (existingImages.length + newFiles.length));
    const slice = picked.slice(0, remaining);

    if (picked.length > remaining) {
      showToast('Maximum 12 photos allowed per property.', 'info');
    }

    setNewFiles((prev) => [...prev, ...slice]);
    setNewPreviews((prev) => [
      ...prev,
      ...slice.map((file) => ({ name: file.name, url: URL.createObjectURL(file) })),
    ]);
    e.target.value = '';
  };

  const removeExisting = (img) => {
    const key = img._id || img.url;
    setRemovedImageIds((prev) => [...prev, key]);
    setExistingImages((prev) => prev.filter((item) => (item._id || item.url) !== key));
  };

  const removeNew = (idx) => {
    URL.revokeObjectURL(newPreviews[idx]?.url);
    setNewFiles((prev) => prev.filter((_, i) => i !== idx));
    setNewPreviews((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const fd = new FormData();
      fd.append('title', form.title);
      fd.append('location', form.location);
      fd.append('locality', form.locality);
      fd.append('fullAddress', form.fullAddress);
      fd.append('category', form.category);
      fd.append('listingType', form.listingType);
      fd.append('status', form.status);
      fd.append('price', form.price);
      fd.append('priceUnit', form.priceUnit);
      fd.append('plotArea', form.plotArea);
      fd.append('builtUpArea', form.builtUpArea);
      fd.append('dimensions', form.dimensions);
      fd.append('bedrooms', form.bedrooms || 0);
      fd.append('bathrooms', form.bathrooms || 0);
      fd.append('description', form.description);
      fd.append('features', form.featuresText);
      fd.append('nearbyFacilities', form.nearbyText);
      fd.append('featured', String(form.featured));
      fd.append('isDemo', String(form.isDemo));

      if (removedImageIds.length > 0) {
        fd.append('removedImageIds', JSON.stringify(removedImageIds));
      }
      newFiles.forEach((file) => fd.append('images', file));

      if (isEditing) {
        await api.put(`/properties/${property._id}`, fd, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
        showToast('Property updated and synced to the public website.', 'success');
      } else {
        await api.post('/properties', fd, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
        showToast('New property added and published!', 'success');
      }

      onSaved();
    } catch (err) {
      showToast(getErrorMessage(err), 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[90] flex items-start justify-center overflow-y-auto bg-navy-950/75 p-4 backdrop-blur-sm sm:p-6">
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 12 }}
        className="relative my-4 w-full max-w-4xl rounded-sm bg-white shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <div>
            <h2 className="font-serif text-2xl font-bold text-navy-900">
              {isEditing ? 'Edit Property' : 'Add New Property'}
            </h2>
            <p className="text-xs text-slateink">
              Changes are saved to the database and immediately reflect on the website.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-sm p-2 text-slate-500 hover:bg-slate-100 hover:text-navy-900"
            aria-label="Close modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 p-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className="label-lux">Property Title *</label>
              <input
                type="text"
                required
                value={form.title}
                onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
                placeholder="e.g. Prime Residential Plot in Sahastradhara Road"
                className="input-lux"
              />
            </div>

            <div>
              <label className="label-lux">Location *</label>
              <select
                value={form.location}
                onChange={(e) => setForm((p) => ({ ...p, location: e.target.value }))}
                className="input-lux"
              >
                {LOCATIONS.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="label-lux">Locality / Sector</label>
              <input
                type="text"
                value={form.locality}
                onChange={(e) => setForm((p) => ({ ...p, locality: e.target.value }))}
                placeholder="e.g. South Delhi / Rajpur Road / SG Highway"
                className="input-lux"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="label-lux">Full Address *</label>
              <input
                type="text"
                required
                value={form.fullAddress}
                onChange={(e) => setForm((p) => ({ ...p, fullAddress: e.target.value }))}
                placeholder="Complete street, area, city, state, pin"
                className="input-lux"
              />
            </div>

            <div>
              <label className="label-lux">Property Category *</label>
              <select
                value={form.category}
                onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}
                className="input-lux"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="label-lux">Listing Type *</label>
                <select
                  value={form.listingType}
                  onChange={(e) =>
                    setForm((p) => ({
                      ...p,
                      listingType: e.target.value,
                      priceUnit: e.target.value === 'Rent' ? 'Per Month' : 'Total',
                    }))
                  }
                  className="input-lux"
                >
                  {LISTING_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="label-lux">Status</label>
                <select
                  value={form.status}
                  onChange={(e) => setForm((p) => ({ ...p, status: e.target.value }))}
                  className="input-lux"
                >
                  {PROPERTY_STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="label-lux">Price (INR) *</label>
              <input
                type="number"
                required
                min="0"
                value={form.price}
                onChange={(e) => setForm((p) => ({ ...p, price: e.target.value }))}
                placeholder="e.g. 12500000 or 45000"
                className="input-lux"
              />
            </div>

            <div>
              <label className="label-lux">Price Unit</label>
              <select
                value={form.priceUnit}
                onChange={(e) => setForm((p) => ({ ...p, priceUnit: e.target.value }))}
                className="input-lux"
              >
                {PRICE_UNITS.map((u) => (
                  <option key={u} value={u}>
                    {u}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="label-lux">Plot Area</label>
              <input
                type="text"
                value={form.plotArea}
                onChange={(e) => setForm((p) => ({ ...p, plotArea: e.target.value }))}
                placeholder="e.g. 250 Sq.Yd / 2 Acres"
                className="input-lux"
              />
            </div>

            <div>
              <label className="label-lux">Built-up Area</label>
              <input
                type="text"
                value={form.builtUpArea}
                onChange={(e) => setForm((p) => ({ ...p, builtUpArea: e.target.value }))}
                placeholder="e.g. 3,400 Sq.Ft"
                className="input-lux"
              />
            </div>

            <div>
              <label className="label-lux">Dimensions</label>
              <input
                type="text"
                value={form.dimensions}
                onChange={(e) => setForm((p) => ({ ...p, dimensions: e.target.value }))}
                placeholder="e.g. 45 ft × 50 ft"
                className="input-lux"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="label-lux">Bedrooms</label>
                <input
                  type="number"
                  min="0"
                  max="50"
                  value={form.bedrooms}
                  onChange={(e) => setForm((p) => ({ ...p, bedrooms: e.target.value }))}
                  className="input-lux"
                />
              </div>
              <div>
                <label className="label-lux">Bathrooms</label>
                <input
                  type="number"
                  min="0"
                  max="50"
                  value={form.bathrooms}
                  onChange={(e) => setForm((p) => ({ ...p, bathrooms: e.target.value }))}
                  className="input-lux"
                />
              </div>
            </div>

            <div className="sm:col-span-2">
              <label className="label-lux">Property Description *</label>
              <textarea
                required
                rows={4}
                value={form.description}
                onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
                placeholder="Write a detailed, clear description of the property…"
                className="input-lux"
              />
            </div>

            <div>
              <label className="label-lux">Property Features (comma-separated)</label>
              <input
                type="text"
                value={form.featuresText}
                onChange={(e) => setForm((p) => ({ ...p, featuresText: e.target.value }))}
                placeholder="Corner Plot, Gated Security, Freehold Title"
                className="input-lux"
              />
            </div>

            <div>
              <label className="label-lux">Nearby Facilities (comma-separated)</label>
              <input
                type="text"
                value={form.nearbyText}
                onChange={(e) => setForm((p) => ({ ...p, nearbyText: e.target.value }))}
                placeholder="Metro (1 km), School (1.5 km), Hospital (2 km)"
                className="input-lux"
              />
            </div>
          </div>

          {/* Toggles */}
          <div className="flex flex-wrap gap-6 rounded-sm bg-ivory px-4 py-3">
            <label className="flex cursor-pointer items-center gap-2.5 text-sm font-medium text-navy-900">
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(e) => setForm((p) => ({ ...p, featured: e.target.checked }))}
                className="h-4 w-4 accent-gold-600"
              />
              Mark as Featured Property
            </label>
            <label className="flex cursor-pointer items-center gap-2.5 text-sm font-medium text-slateink">
              <input
                type="checkbox"
                checked={form.isDemo}
                onChange={(e) => setForm((p) => ({ ...p, isDemo: e.target.checked }))}
                className="h-4 w-4 accent-navy-900"
              />
              Label as Demo Property
            </label>
          </div>

          {/* Image Upload & Existing Photos */}
          <div>
            <label className="label-lux">Property Photos (Max 12)</label>
            <label className="flex cursor-pointer flex-col items-center justify-center rounded-sm border-2 border-dashed border-slate-300 bg-ivory px-4 py-6 text-center transition hover:border-gold-500">
              <ImagePlus className="h-7 w-7 text-gold-600" />
              <span className="mt-1.5 text-sm font-semibold text-navy-900">
                Upload Multiple Photos
              </span>
              <span className="text-xs text-slateink">JPG, PNG, WEBP · Max 6 MB each</span>
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                multiple
                onChange={handleFilePick}
                className="sr-only"
              />
            </label>

            {(existingImages.length > 0 || newPreviews.length > 0) && (
              <div className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-5">
                {existingImages.map((img, i) => (
                  <div
                    key={img._id || `${img.url}-${i}`}
                    className="relative aspect-[4/3] overflow-hidden rounded-sm border border-slate-200"
                  >
                    <img src={img.url} alt="" className="h-full w-full object-cover" />
                    <button
                      type="button"
                      onClick={() => removeExisting(img)}
                      className="absolute right-1 top-1 rounded-sm bg-red-600 p-1 text-white hover:bg-red-700"
                      title="Remove photo"
                    >
                      <Trash2 className="h-3 w-3" />
                    </button>
                  </div>
                ))}
                {newPreviews.map((img, i) => (
                  <div
                    key={img.url}
                    className="relative aspect-[4/3] overflow-hidden rounded-sm border-2 border-gold-400"
                  >
                    <img src={img.url} alt={img.name} className="h-full w-full object-cover" />
                    <span className="absolute left-1 top-1 rounded-sm bg-gold-500 px-1.5 py-0.5 text-[9px] font-bold uppercase text-navy-950">
                      New
                    </span>
                    <button
                      type="button"
                      onClick={() => removeNew(i)}
                      className="absolute right-1 top-1 rounded-sm bg-red-600 p-1 text-white hover:bg-red-700"
                      title="Remove photo"
                    >
                      <Trash2 className="h-3 w-3" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Modal Footer */}
          <div className="flex items-center justify-end gap-3 border-t border-slate-200 pt-5">
            <button type="button" onClick={onClose} className="btn-outline-navy px-5 py-2.5">
              Cancel
            </button>
            <button type="submit" disabled={saving} className="btn-gold px-7 py-2.5">
              {saving && <Loader2 className="h-4 w-4 animate-spin" />}
              {saving
                ? 'Saving…'
                : isEditing
                  ? 'Save Changes'
                  : 'Publish Property'}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};
