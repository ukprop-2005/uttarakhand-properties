import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Bath,
  BedDouble,
  CheckCircle2,
  Compass,
  Loader2,
  MapPin,
  Maximize2,
  MessageCircle,
  Phone,
  Ruler,
  Send,
} from 'lucide-react';
import { api, getErrorMessage } from '../api/client';
import { SEO } from '../components/common/SEO';
import { PropertyGallery } from '../components/property/PropertyGallery';
import { PropertyCard } from '../components/property/PropertyCard';
import { StatusBadge } from '../components/common/StatusBadge';
import { useSettings } from '../context/SettingsContext';
import { useToast } from '../context/ToastContext';
import {
  buildPropertyWhatsAppMessage,
  buildWhatsAppUrl,
  formatPriceINR,
} from '../utils/format';

export const PropertyDetailsPage = () => {
  const { slug } = useParams();
  const { settings } = useSettings();
  const { showToast } = useToast();

  const [property, setProperty] = useState(null);
  const [similar, setSimilar] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [enquiry, setEnquiry] = useState({ name: '', phone: '', email: '', message: '' });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    let active = true;
    const load = async () => {
      setLoading(true);
      setError('');
      try {
        const { data } = await api.get(`/properties/${slug}`);
        if (!active) return;
        setProperty(data.property);
        setSimilar(data.similar || []);
        setEnquiry((prev) => ({
          ...prev,
          message: `Hello, I am interested in "${data.property.title}" in ${data.property.location}. Please share more details.`,
        }));
      } catch (err) {
        if (!active) return;
        setError(getErrorMessage(err));
      } finally {
        if (active) setLoading(false);
      }
    };
    load();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return () => {
      active = false;
    };
  }, [slug]);

  const handleEnquirySubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await api.post('/enquiries', {
        ...enquiry,
        preferredLocation: property.location,
        subject: `Enquiry: ${property.title}`,
        propertyId: property._id,
        source: 'Property Details',
      });
      showToast('Enquiry sent successfully! Our team will contact you shortly.', 'success');
      setEnquiry({ name: '', phone: '', email: '', message: '' });
    } catch (err) {
      showToast(getErrorMessage(err), 'error');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center pt-28">
        <Loader2 className="h-8 w-8 animate-spin text-gold-600" />
      </div>
    );
  }

  if (error || !property) {
    return (
      <div className="container-lux flex min-h-[70vh] flex-col items-center justify-center pt-28 pb-20 text-center">
        <h1 className="font-serif text-3xl font-bold text-navy-900">Property Not Found</h1>
        <p className="mt-3 max-w-md text-sm text-slateink">
          {error || 'This property listing may have been removed or relocated.'}
        </p>
        <Link to="/properties" className="btn-navy mt-6">
          <ArrowLeft className="h-4 w-4" />
          Browse All Properties
        </Link>
      </div>
    );
  }

  const priceFormatted = formatPriceINR(property.price, property.priceUnit, property.listingType);
  const waMsg = buildPropertyWhatsAppMessage(property);

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'RealEstateListing',
    name: property.title,
    description: property.description,
    url: window.location.href,
    offers: {
      '@type': 'Offer',
      price: property.price,
      priceCurrency: 'INR',
      availability:
        property.status === 'Available'
          ? 'https://schema.org/InStock'
          : 'https://schema.org/SoldOut',
    },
  };

  return (
    <>
      <SEO
        title={`${property.title} — ${property.location}`}
        description={property.shortDescription || property.description.slice(0, 155)}
        image={property.images?.[0]?.url}
        jsonLd={schema}
      />

      <div className="bg-ivory pt-28 pb-20">
        <div className="container-lux">
          {/* Breadcrumb */}
          <div className="mb-6 flex flex-wrap items-center gap-2 text-xs font-medium text-slateink">
            <Link to="/" className="hover:text-navy-900">
              Home
            </Link>
            <span>/</span>
            <Link to={`/${property.location.toLowerCase()}`} className="hover:text-navy-900">
              {property.location}
            </Link>
            <span>/</span>
            <span className="truncate text-navy-900">{property.title}</span>
          </div>

          {/* Demo Notice */}
          {property.isDemo && (
            <div className="mb-6 rounded-sm border border-gold-300 bg-gold-50 px-4 py-3 text-xs font-medium text-navy-900">
              <strong>Demo Property Listing:</strong> This listing is clearly labelled for initial
              display and testing. Administrators can edit or delete it anytime from the Admin
              Dashboard.
            </div>
          )}

          {/* Header Summary */}
          <div className="mb-8 flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 lg:flex-row lg:items-end">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-sm bg-navy-900 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-gold-300">
                  For {property.listingType}
                </span>
                <span className="rounded-sm border border-slate-200 bg-white px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-navy-800">
                  {property.category}
                </span>
                <StatusBadge status={property.status} />
              </div>
              <h1 className="mt-3 font-serif text-3xl font-bold text-navy-900 sm:text-4xl">
                {property.title}
              </h1>
              <p className="mt-2 inline-flex items-start gap-1.5 text-sm text-slateink">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
                {property.fullAddress}
              </p>
            </div>
            <div className="lg:text-right">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slateink">
                Listed Price
              </p>
              <p className="mt-1 font-serif text-3xl font-bold text-navy-900 sm:text-4xl">
                {priceFormatted}
              </p>
            </div>
          </div>

          <div className="grid gap-10 lg:grid-cols-12">
            {/* Left Main Content */}
            <div className="space-y-8 lg:col-span-8">
              <PropertyGallery images={property.images} title={property.title} />

              {/* Key Specifications Grid */}
              <div className="grid grid-cols-2 gap-4 rounded-sm border border-slate-200 bg-white p-5 sm:grid-cols-4">
                <div>
                  <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slateink">
                    <Maximize2 className="h-3.5 w-3.5 text-gold-600" />
                    Plot Area
                  </p>
                  <p className="mt-1.5 text-sm font-bold text-navy-900">
                    {property.plotArea || '—'}
                  </p>
                </div>
                <div>
                  <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slateink">
                    <Compass className="h-3.5 w-3.5 text-gold-600" />
                    Built-up Area
                  </p>
                  <p className="mt-1.5 text-sm font-bold text-navy-900">
                    {property.builtUpArea || '—'}
                  </p>
                </div>
                <div>
                  <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slateink">
                    <Ruler className="h-3.5 w-3.5 text-gold-600" />
                    Dimensions
                  </p>
                  <p className="mt-1.5 text-sm font-bold text-navy-900">
                    {property.dimensions || '—'}
                  </p>
                </div>
                <div>
                  <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slateink">
                    <BedDouble className="h-3.5 w-3.5 text-gold-600" />
                    Rooms
                  </p>
                  <p className="mt-1.5 flex items-center gap-2 text-sm font-bold text-navy-900">
                    {property.bedrooms > 0 || property.bathrooms > 0 ? (
                      <>
                        <span>{property.bedrooms} Bed</span>
                        <span className="text-slate-300">|</span>
                        <span className="inline-flex items-center gap-1">
                          <Bath className="h-3.5 w-3.5 text-gold-600" />
                          {property.bathrooms} Bath
                        </span>
                      </>
                    ) : (
                      'N/A'
                    )}
                  </p>
                </div>
              </div>

              {/* Description */}
              <div className="rounded-sm border border-slate-200 bg-white p-6 sm:p-8">
                <h2 className="font-serif text-2xl font-bold text-navy-900">Property Overview</h2>
                <div className="mt-4 whitespace-pre-line text-sm leading-relaxed text-slate-700 sm:text-base">
                  {property.description}
                </div>
              </div>

              {/* Features */}
              {property.features?.length > 0 && (
                <div className="rounded-sm border border-slate-200 bg-white p-6 sm:p-8">
                  <h2 className="font-serif text-2xl font-bold text-navy-900">
                    Property Features
                  </h2>
                  <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                    {property.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-center gap-2.5 rounded-sm bg-ivory px-3.5 py-2.5 text-sm font-medium text-navy-800"
                      >
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-gold-600" />
                        {feat}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Nearby Facilities */}
              {property.nearbyFacilities?.length > 0 && (
                <div className="rounded-sm border border-slate-200 bg-white p-6 sm:p-8">
                  <h2 className="font-serif text-2xl font-bold text-navy-900">
                    Nearby Facilities
                  </h2>
                  <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                    {property.nearbyFacilities.map((fac) => (
                      <li
                        key={fac}
                        className="flex items-center gap-2.5 border-b border-slate-100 pb-2 text-sm text-slate-700"
                      >
                        <MapPin className="h-4 w-4 shrink-0 text-gold-600" />
                        {fac}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Right Sticky Contact Sidebar */}
            <aside className="space-y-6 lg:col-span-4">
              <div className="sticky top-28 space-y-6">
                {/* Direct Contact Card */}
                <div className="rounded-sm bg-navy-950 p-6 text-white shadow-luxury">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-300">
                    Enquire With Us
                  </p>
                  <h3 className="mt-2 font-serif text-2xl font-bold">{settings.companyName}</h3>
                  <p className="mt-1 text-sm text-slate-300">Owner: {settings.ownerName}</p>
                  <p className="text-xs text-slate-400">Office: {settings.officeAddress}</p>

                  <div className="mt-5 space-y-2.5">
                    <a
                      href={buildWhatsAppUrl(settings.primaryPhone, waMsg)}
                      target="_blank"
                      rel="noreferrer"
                      className="flex w-full items-center justify-center gap-2 rounded-sm bg-emerald-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-emerald-500"
                    >
                      <MessageCircle className="h-4 w-4" />
                      WhatsApp ({settings.primaryPhone})
                    </a>
                    {settings.secondaryPhone && (
                      <a
                        href={buildWhatsAppUrl(settings.secondaryPhone, waMsg)}
                        target="_blank"
                        rel="noreferrer"
                        className="flex w-full items-center justify-center gap-2 rounded-sm border border-emerald-500/50 bg-emerald-500/10 px-4 py-2.5 text-xs font-semibold text-emerald-300 transition hover:bg-emerald-600 hover:text-white"
                      >
                        <MessageCircle className="h-4 w-4" />
                        WhatsApp ({settings.secondaryPhone})
                      </a>
                    )}
                    <div className="grid grid-cols-2 gap-2 pt-1">
                      <a
                        href={`tel:+91${settings.primaryPhone}`}
                        className="flex items-center justify-center gap-1.5 rounded-sm bg-gold-500 px-3 py-2.5 text-xs font-semibold text-navy-950 transition hover:bg-gold-400"
                      >
                        <Phone className="h-3.5 w-3.5" />
                        Call 1
                      </a>
                      {settings.secondaryPhone && (
                        <a
                          href={`tel:+91${settings.secondaryPhone}`}
                          className="flex items-center justify-center gap-1.5 rounded-sm border border-gold-400/50 px-3 py-2.5 text-xs font-semibold text-gold-200 transition hover:bg-gold-500 hover:text-navy-950"
                        >
                          <Phone className="h-3.5 w-3.5" />
                          Call 2
                        </a>
                      )}
                    </div>
                  </div>
                </div>

                {/* Enquiry Form */}
                <div className="rounded-sm border border-slate-200 bg-white p-6 shadow-card">
                  <h3 className="font-serif text-xl font-bold text-navy-900">
                    Request a Callback
                  </h3>
                  <p className="mt-1 text-xs text-slateink">
                    Your details are saved securely and shared only with our team.
                  </p>
                  <form onSubmit={handleEnquirySubmit} className="mt-4 space-y-3.5">
                    <div>
                      <label className="label-lux">Full Name *</label>
                      <input
                        type="text"
                        required
                        value={enquiry.name}
                        onChange={(e) => setEnquiry((p) => ({ ...p, name: e.target.value }))}
                        placeholder="Your full name"
                        className="input-lux"
                      />
                    </div>
                    <div>
                      <label className="label-lux">Mobile Number *</label>
                      <input
                        type="tel"
                        required
                        value={enquiry.phone}
                        onChange={(e) => setEnquiry((p) => ({ ...p, phone: e.target.value }))}
                        placeholder="10-digit mobile number"
                        className="input-lux"
                      />
                    </div>
                    <div>
                      <label className="label-lux">Email (Optional)</label>
                      <input
                        type="email"
                        value={enquiry.email}
                        onChange={(e) => setEnquiry((p) => ({ ...p, email: e.target.value }))}
                        placeholder="you@example.com"
                        className="input-lux"
                      />
                    </div>
                    <div>
                      <label className="label-lux">Message *</label>
                      <textarea
                        required
                        rows={3}
                        value={enquiry.message}
                        onChange={(e) => setEnquiry((p) => ({ ...p, message: e.target.value }))}
                        className="input-lux resize-none"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="btn-navy w-full justify-center"
                    >
                      {submitting ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <Send className="h-4 w-4" />
                      )}
                      {submitting ? 'Sending…' : 'Send Enquiry'}
                    </button>
                  </form>
                </div>
              </div>
            </aside>
          </div>

          {/* Similar Properties */}
          {similar.length > 0 && (
            <section className="mt-20 border-t border-slate-200 pt-14">
              <p className="eyebrow">You May Also Like</p>
              <h2 className="mt-2 font-serif text-3xl font-bold text-navy-900">
                Similar Properties
              </h2>
              <div className="mt-8 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
                {similar.map((item, idx) => (
                  <PropertyCard key={item._id} property={item} index={idx} />
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </>
  );
};
