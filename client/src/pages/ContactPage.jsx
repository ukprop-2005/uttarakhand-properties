import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Clock,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  User,
} from 'lucide-react';
import { api, getErrorMessage } from '../api/client';
import { SEO } from '../components/common/SEO';
import { Reveal } from '../components/common/Reveal';
import { useSettings } from '../context/SettingsContext';
import { useToast } from '../context/ToastContext';
import { LOCATIONS } from '../utils/constants';
import { buildWhatsAppUrl } from '../utils/format';

export const ContactPage = () => {
  const { settings } = useSettings();
  const { showToast } = useToast();

  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    preferredLocation: '',
    subject: 'Property Enquiry',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const mapSrc =
    settings.mapsEmbedUrl && settings.mapsEmbedUrl.startsWith('https://')
      ? settings.mapsEmbedUrl
      : `https://maps.google.com/maps?q=${encodeURIComponent(
          settings.mapsEmbedQuery || settings.officeAddress || 'New Delhi, India'
        )}&t=&z=13&ie=UTF8&iwloc=&output=embed`;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await api.post('/enquiries', {
        ...form,
        source: 'Contact Page',
      });
      setSubmitted(true);
      showToast('Enquiry sent! We will contact you shortly.', 'success');
      setForm({
        name: '',
        phone: '',
        email: '',
        preferredLocation: '',
        subject: 'Property Enquiry',
        message: '',
      });
    } catch (err) {
      showToast(getErrorMessage(err), 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <SEO
        title="Contact Us — Delhi Office"
        description="Contact Uttarakhand Properties (Owner: Pushkar Singh Karasi) in Delhi. Call or WhatsApp 9999709744 / 8178556212 for properties in Delhi, Dehradun and Gujarat."
      />

      <section className="bg-navy-950 pt-32 pb-14 text-white">
        <div className="container-lux">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="eyebrow-light"
          >
            Get In Touch
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 }}
            className="mt-3 font-serif text-4xl font-bold sm:text-5xl"
          >
            Contact Uttarakhand Properties
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16 }}
            className="mt-3 max-w-2xl text-sm text-slate-300 sm:text-base"
          >
            Speak directly with our Delhi office regarding plots, houses, flats, villas,
            agricultural land or rentals in Delhi, Dehradun and Gujarat.
          </motion.p>
        </div>
      </section>

      <section className="bg-ivory py-16 lg:py-20">
        <div className="container-lux">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Contact Details Card */}
            <Reveal className="space-y-6 lg:col-span-5">
              <div className="rounded-sm bg-navy-950 p-7 text-white shadow-luxury sm:p-8">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-300">
                  Head Office
                </p>
                <h2 className="mt-2 font-serif text-2xl font-bold">{settings.companyName}</h2>

                <div className="mt-6 space-y-5 text-sm">
                  <div className="flex items-start gap-3.5">
                    <User className="mt-0.5 h-5 w-5 shrink-0 text-gold-400" />
                    <div>
                      <p className="text-xs uppercase tracking-wider text-slate-400">Owner</p>
                      <p className="mt-0.5 font-semibold text-white">{settings.ownerName}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold-400" />
                    <div>
                      <p className="text-xs uppercase tracking-wider text-slate-400">
                        Office Location
                      </p>
                      <p className="mt-0.5 font-medium text-white">
                        {settings.officeAddress || 'Delhi, India'}
                      </p>
                    </div>
                  </div>

                  {settings.email && (
                    <div className="flex items-start gap-3.5">
                      <Mail className="mt-0.5 h-5 w-5 shrink-0 text-gold-400" />
                      <div>
                        <p className="text-xs uppercase tracking-wider text-slate-400">Email</p>
                        <a
                          href={`mailto:${settings.email}`}
                          className="mt-0.5 block font-medium text-white hover:text-gold-300"
                        >
                          {settings.email}
                        </a>
                      </div>
                    </div>
                  )}

                  <div className="flex items-start gap-3.5">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-gold-400" />
                    <div className="w-full">
                      <p className="text-xs uppercase tracking-wider text-slate-400">
                        Direct Numbers
                      </p>
                      <div className="mt-2 space-y-2.5">
                        {[settings.primaryPhone, settings.secondaryPhone]
                          .filter(Boolean)
                          .map((phone) => (
                            <div
                              key={phone}
                              className="flex flex-wrap items-center justify-between gap-2 rounded-sm border border-white/10 bg-white/5 px-3.5 py-2.5"
                            >
                              <a
                                href={`tel:+91${phone}`}
                                className="font-mono text-sm font-semibold text-white hover:text-gold-300"
                              >
                                +91 {phone}
                              </a>
                              <div className="flex items-center gap-2">
                                <a
                                  href={`tel:+91${phone}`}
                                  className="inline-flex items-center gap-1 rounded-sm bg-gold-500 px-2.5 py-1 text-[11px] font-semibold text-navy-950 transition hover:bg-gold-400"
                                >
                                  <Phone className="h-3 w-3" />
                                  Call
                                </a>
                                <a
                                  href={buildWhatsAppUrl(phone)}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="inline-flex items-center gap-1 rounded-sm bg-emerald-600 px-2.5 py-1 text-[11px] font-semibold text-white transition hover:bg-emerald-500"
                                >
                                  <MessageCircle className="h-3 w-3" />
                                  WhatsApp
                                </a>
                              </div>
                            </div>
                          ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Editable Business Hours */}
              <div className="rounded-sm border border-slate-200 bg-white p-6 shadow-card">
                <div className="flex items-center gap-2.5">
                  <Clock className="h-5 w-5 text-gold-600" />
                  <h3 className="font-serif text-xl font-bold text-navy-900">Business Hours</h3>
                </div>
                <ul className="mt-4 divide-y divide-slate-100 text-sm">
                  {(settings.businessHours || []).map((row, idx) => (
                    <li key={idx} className="flex items-center justify-between gap-4 py-2.5">
                      <span className="font-medium text-navy-800">{row.day}</span>
                      <span className={row.isClosed ? 'text-red-600' : 'text-slateink'}>
                        {row.isClosed ? 'Closed' : row.hours}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            {/* Contact Enquiry Form */}
            <Reveal delay={0.1} className="lg:col-span-7">
              <div className="rounded-sm border border-slate-200 bg-white p-6 shadow-card sm:p-10">
                <p className="eyebrow">Send a Message</p>
                <h2 className="mt-2 font-serif text-3xl font-bold text-navy-900">
                  Property Enquiry Form
                </h2>
                <p className="mt-2 text-sm text-slateink">
                  Tell us what you are looking for and our team will reach out promptly.
                </p>

                {submitted && (
                  <div className="mt-5 rounded-sm border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
                    Thank you! Your enquiry has been saved. Our office will contact you soon.
                  </div>
                )}

                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="label-lux">Your Name *</label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                        placeholder="Full name"
                        className="input-lux"
                      />
                    </div>
                    <div>
                      <label className="label-lux">Mobile Number *</label>
                      <input
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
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
                        placeholder="you@example.com"
                        className="input-lux"
                      />
                    </div>
                    <div>
                      <label className="label-lux">Preferred Location</label>
                      <select
                        value={form.preferredLocation}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, preferredLocation: e.target.value }))
                        }
                        className="input-lux"
                      >
                        <option value="">Any Location</option>
                        {LOCATIONS.map((loc) => (
                          <option key={loc} value={loc}>
                            {loc}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="label-lux">Subject</label>
                    <input
                      type="text"
                      value={form.subject}
                      onChange={(e) => setForm((p) => ({ ...p, subject: e.target.value }))}
                      placeholder="e.g. Residential Plot Enquiry"
                      className="input-lux"
                    />
                  </div>

                  <div>
                    <label className="label-lux">Message *</label>
                    <textarea
                      required
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
                      placeholder="Share your preferred area, property type, approximate budget or questions…"
                      className="input-lux"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn-gold w-full justify-center py-3.5 text-sm uppercase tracking-wider sm:w-auto sm:px-10"
                  >
                    {submitting ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Send className="h-4 w-4" />
                    )}
                    {submitting ? 'Sending Enquiry…' : 'Send Enquiry'}
                  </button>
                </form>
              </div>
            </Reveal>
          </div>

          {/* Google Maps Section */}
          <Reveal className="mt-14 overflow-hidden rounded-sm border border-slate-200 bg-white shadow-card">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 px-6 py-4">
              <div>
                <h3 className="font-serif text-xl font-bold text-navy-900">Office Location Map</h3>
                <p className="text-xs text-slateink">{settings.officeAddress || 'Delhi, India'}</p>
              </div>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                  settings.mapsEmbedQuery || settings.officeAddress || 'New Delhi, India'
                )}`}
                target="_blank"
                rel="noreferrer"
                className="text-xs font-semibold uppercase tracking-wider text-gold-600 hover:underline"
              >
                Open in Google Maps
              </a>
            </div>
            <div className="aspect-[16/7] min-h-[300px] w-full bg-mist">
              <iframe
                title="Uttarakhand Properties Office Location"
                src={mapSrc}
                className="h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
};
