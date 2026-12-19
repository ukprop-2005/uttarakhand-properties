import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  ImagePlus,
  Loader2,
  ShieldCheck,
  Trash2,
  Upload,
} from 'lucide-react';
import { api, getErrorMessage } from '../api/client';
import { SEO } from '../components/common/SEO';
import { useToast } from '../context/ToastContext';
import { CATEGORIES, LISTING_TYPES, LOCATIONS } from '../utils/constants';

export const ListPropertyPage = () => {
  const { showToast } = useToast();

  const [form, setForm] = useState({
    ownerName: '',
    mobileNumber: '',
    email: '',
    location: 'Delhi',
    fullAddress: '',
    category: 'Residential Plot',
    listingType: 'Sale',
    expectedPrice: '',
    propertyArea: '',
    description: '',
  });
  const [files, setFiles] = useState([]);
  const [previews, setPreviews] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const [successInfo, setSuccessInfo] = useState(null);

  const handleFileChange = (e) => {
    const selected = Array.from(e.target.files || []);
    const remainingSlots = Math.max(0, 12 - files.length);
    const toAdd = selected.slice(0, remainingSlots);

    if (selected.length > remainingSlots) {
      showToast('You can upload a maximum of 12 photos.', 'info');
    }

    const nextFiles = [...files, ...toAdd];
    const nextPreviews = [
      ...previews,
      ...toAdd.map((file) => ({
        name: file.name,
        url: URL.createObjectURL(file),
      })),
    ];

    setFiles(nextFiles);
    setPreviews(nextPreviews);
    e.target.value = '';
  };

  const removeFile = (index) => {
    URL.revokeObjectURL(previews[index]?.url);
    setFiles((prev) => prev.filter((_, i) => i !== index));
    setPreviews((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const formData = new FormData();
      Object.entries(form).forEach(([key, val]) => {
        formData.append(key, val);
      });
      files.forEach((file) => formData.append('images', file));

      const { data } = await api.post('/submissions', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      setSuccessInfo({
        referenceCode: data.referenceCode,
        message: data.message,
      });
      showToast('Your property has been submitted for review!', 'success');
      previews.forEach((p) => URL.revokeObjectURL(p.url));
      setFiles([]);
      setPreviews([]);
    } catch (err) {
      showToast(getErrorMessage(err), 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <SEO
        title="List Your Property"
        description="Property owners can submit houses, flats, plots, villas, agricultural land and commercial spaces across Delhi, Dehradun and Gujarat to list with Uttarakhand Properties."
      />

      <section className="bg-navy-950 pt-32 pb-14 text-white">
        <div className="container-lux">
          <p className="eyebrow-light">For Property Owners</p>
          <h1 className="mt-3 font-serif text-4xl font-bold sm:text-5xl">List Your Property</h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            Want to sell or rent your house, flat, plot, villa or commercial space through
            Uttarakhand Properties? Submit the details below. Every submission is reviewed by our
            team before publishing.
          </p>
        </div>
      </section>

      <section className="bg-ivory py-14 lg:py-20">
        <div className="container-lux">
          {successInfo ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mx-auto max-w-2xl rounded-sm border border-gold-300 bg-white p-8 text-center shadow-luxury sm:p-12"
            >
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                <CheckCircle2 className="h-9 w-9" />
              </div>
              <h2 className="mt-6 font-serif text-3xl font-bold text-navy-900">
                Submission Received
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slateink sm:text-base">
                {successInfo.message}
              </p>
              <div className="mt-6 inline-block rounded-sm border border-gold-300 bg-gold-50 px-6 py-3">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-700">
                  Reference ID
                </p>
                <p className="mt-1 font-mono text-lg font-bold text-navy-900">
                  {successInfo.referenceCode}
                </p>
              </div>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Link to="/" className="btn-navy">
                  Return Home
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setSuccessInfo(null);
                    setForm({
                      ownerName: '',
                      mobileNumber: '',
                      email: '',
                      location: 'Delhi',
                      fullAddress: '',
                      category: 'Residential Plot',
                      listingType: 'Sale',
                      expectedPrice: '',
                      propertyArea: '',
                      description: '',
                    });
                  }}
                  className="btn-outline-navy"
                >
                  Submit Another Property
                </button>
              </div>
            </motion.div>
          ) : (
            <div className="grid gap-10 lg:grid-cols-12">
              <form
                onSubmit={handleSubmit}
                className="space-y-6 rounded-sm border border-slate-200 bg-white p-6 shadow-card sm:p-10 lg:col-span-8"
              >
                <div>
                  <h2 className="font-serif text-2xl font-bold text-navy-900">
                    Property &amp; Owner Details
                  </h2>
                  <p className="mt-1 text-sm text-slateink">
                    Fields marked with * are required. Only approved submissions appear publicly.
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="label-lux">Owner Name *</label>
                    <input
                      type="text"
                      required
                      value={form.ownerName}
                      onChange={(e) => setForm((p) => ({ ...p, ownerName: e.target.value }))}
                      placeholder="Full name"
                      className="input-lux"
                    />
                  </div>
                  <div>
                    <label className="label-lux">Mobile Number *</label>
                    <input
                      type="tel"
                      required
                      value={form.mobileNumber}
                      onChange={(e) => setForm((p) => ({ ...p, mobileNumber: e.target.value }))}
                      placeholder="10-digit mobile number"
                      className="input-lux"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="label-lux">Email (Optional)</label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                      placeholder="owner@example.com"
                      className="input-lux"
                    />
                  </div>
                  <div>
                    <label className="label-lux">Property Location *</label>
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
                </div>

                <div>
                  <label className="label-lux">Locality / Full Address</label>
                  <input
                    type="text"
                    value={form.fullAddress}
                    onChange={(e) => setForm((p) => ({ ...p, fullAddress: e.target.value }))}
                    placeholder="Street, sector, landmark, city"
                    className="input-lux"
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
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
                  <div>
                    <label className="label-lux">Sale or Rent *</label>
                    <select
                      value={form.listingType}
                      onChange={(e) => setForm((p) => ({ ...p, listingType: e.target.value }))}
                      className="input-lux"
                    >
                      {LISTING_TYPES.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="label-lux">
                      Expected Price (INR) * {form.listingType === 'Rent' ? '(Per Month)' : ''}
                    </label>
                    <input
                      type="number"
                      required
                      min="1"
                      value={form.expectedPrice}
                      onChange={(e) => setForm((p) => ({ ...p, expectedPrice: e.target.value }))}
                      placeholder={form.listingType === 'Rent' ? 'e.g. 45000' : 'e.g. 12500000'}
                      className="input-lux"
                    />
                  </div>
                  <div>
                    <label className="label-lux">Property Area *</label>
                    <input
                      type="text"
                      required
                      value={form.propertyArea}
                      onChange={(e) => setForm((p) => ({ ...p, propertyArea: e.target.value }))}
                      placeholder="e.g. 250 Sq.Yd or 2,200 Sq.Ft"
                      className="input-lux"
                    />
                  </div>
                </div>

                <div>
                  <label className="label-lux">Property Description *</label>
                  <textarea
                    required
                    rows={5}
                    value={form.description}
                    onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
                    placeholder="Describe facing, road width, number of rooms, amenities, ownership status, nearby landmarks…"
                    className="input-lux"
                  />
                </div>

                {/* Multiple Image Upload */}
                <div>
                  <label className="label-lux">Upload Property Photos (Up to 12)</label>
                  <label className="flex cursor-pointer flex-col items-center justify-center rounded-sm border-2 border-dashed border-slate-300 bg-ivory px-6 py-8 text-center transition hover:border-gold-500 hover:bg-gold-50/30">
                    <ImagePlus className="h-8 w-8 text-gold-600" />
                    <span className="mt-2 text-sm font-semibold text-navy-900">
                      Click to select photos
                    </span>
                    <span className="mt-1 text-xs text-slateink">
                      JPG, PNG or WEBP · Max 6 MB per image
                    </span>
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      multiple
                      onChange={handleFileChange}
                      className="sr-only"
                    />
                  </label>

                  {previews.length > 0 && (
                    <div className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-4">
                      {previews.map((img, idx) => (
                        <div
                          key={img.url}
                          className="group relative aspect-[4/3] overflow-hidden rounded-sm border border-slate-200"
                        >
                          <img
                            src={img.url}
                            alt={img.name}
                            className="h-full w-full object-cover"
                          />
                          <button
                            type="button"
                            onClick={() => removeFile(idx)}
                            className="absolute right-1.5 top-1.5 rounded-sm bg-red-600 p-1 text-white opacity-90 transition hover:bg-red-700"
                            aria-label="Remove photo"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-gold w-full justify-center py-3.5 text-sm uppercase tracking-wider sm:w-auto sm:px-10"
                >
                  {submitting ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Upload className="h-4 w-4" />
                  )}
                  {submitting ? 'Submitting Property…' : 'Submit Property For Review'}
                </button>
              </form>

              {/* Right Sidebar Process */}
              <aside className="space-y-6 lg:col-span-4">
                <div className="rounded-sm bg-navy-950 p-7 text-white">
                  <ShieldCheck className="h-7 w-7 text-gold-400" />
                  <h3 className="mt-4 font-serif text-2xl font-bold">How It Works</h3>
                  <ol className="mt-5 space-y-5 text-sm text-slate-300">
                    {[
                      {
                        step: '01',
                        title: 'Submit Property Details',
                        desc: 'Share accurate information, expected price, area and clear photos.',
                      },
                      {
                        step: '02',
                        title: 'Verification Call',
                        desc: 'Our team reviews your submission and contacts you to confirm details.',
                      },
                      {
                        step: '03',
                        title: 'Approval & Publishing',
                        desc: 'Only approved submissions are published on the Uttarakhand Properties website.',
                      },
                    ].map((item) => (
                      <li key={item.step} className="flex gap-3.5">
                        <span className="font-serif text-lg font-bold text-gold-400">
                          {item.step}
                        </span>
                        <div>
                          <p className="font-semibold text-white">{item.title}</p>
                          <p className="mt-1 text-xs leading-relaxed text-slate-300">{item.desc}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>
              </aside>
            </div>
          )}
        </div>
      </section>
    </>
  );
};
