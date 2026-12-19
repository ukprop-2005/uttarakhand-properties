import { Link } from 'react-router-dom';
import { MapPin, MessageCircle, Phone, ShieldCheck } from 'lucide-react';
import { Logo } from './Logo';
import { useSettings } from '../../context/SettingsContext';
import { buildWhatsAppUrl } from '../../utils/format';

export const Footer = () => {
  const { settings } = useSettings();

  return (
    <footer className="bg-navy-950 text-white">
      <div className="border-t border-gold-500/30">
        <div className="container-lux py-16">
          <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
            {/* Brand Column */}
            <div className="lg:col-span-1">
              <Logo light size="md" />
              <p className="mt-5 text-sm leading-relaxed text-slate-300">
                {settings.tagline}. Providing transparent real estate assistance across Delhi,
                Dehradun and Gujarat for plots, houses, flats, villas, agricultural land and
                rentals.
              </p>
              <p className="mt-4 text-xs uppercase tracking-widest text-gold-300">
                Owner: {settings.ownerName}
              </p>
            </div>

            {/* Quick Navigation */}
            <div>
              <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-gold-300">
                Quick Links
              </h3>
              <ul className="mt-5 space-y-3 text-sm text-slate-300">
                {[
                  { label: 'Home', to: '/' },
                  { label: 'All Properties', to: '/properties' },
                  { label: 'List Your Property', to: '/list-property' },
                  { label: 'About Us', to: '/about' },
                  { label: 'Contact Us', to: '/contact' },
                ].map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="transition-colors hover:text-gold-300"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Locations */}
            <div>
              <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-gold-300">
                Operating Regions
              </h3>
              <ul className="mt-5 space-y-3 text-sm text-slate-300">
                <li>
                  <Link to="/delhi" className="transition-colors hover:text-gold-300">
                    Properties in Delhi
                  </Link>
                </li>
                <li>
                  <Link to="/dehradun" className="transition-colors hover:text-gold-300">
                    Plots & Homes in Dehradun
                  </Link>
                </li>
                <li>
                  <Link to="/gujarat" className="transition-colors hover:text-gold-300">
                    Properties in Gujarat
                  </Link>
                </li>
                <li className="pt-2">
                  <Link
                    to="/admin/login"
                    className="inline-flex items-center gap-1.5 text-xs text-slate-400 transition-colors hover:text-gold-300"
                  >
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Admin Portal
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-gold-300">
                Contact Office
              </h3>
              <ul className="mt-5 space-y-4 text-sm text-slate-300">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                  <span>{settings.officeAddress || 'Delhi, India'}</span>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                  <div className="flex flex-col gap-1">
                    <a
                      href={`tel:+91${settings.primaryPhone}`}
                      className="font-medium text-white transition-colors hover:text-gold-300"
                    >
                      +91 {settings.primaryPhone}
                    </a>
                    {settings.secondaryPhone && (
                      <a
                        href={`tel:+91${settings.secondaryPhone}`}
                        className="font-medium text-white transition-colors hover:text-gold-300"
                      >
                        +91 {settings.secondaryPhone}
                      </a>
                    )}
                  </div>
                </li>
                <li className="flex flex-wrap gap-2 pt-1">
                  <a
                    href={buildWhatsAppUrl(settings.primaryPhone)}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-sm border border-emerald-500/40 bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-300 transition hover:bg-emerald-500 hover:text-white"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    WhatsApp {settings.primaryPhone}
                  </a>
                  {settings.secondaryPhone && (
                    <a
                      href={buildWhatsAppUrl(settings.secondaryPhone)}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-sm border border-emerald-500/40 bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-300 transition hover:bg-emerald-500 hover:text-white"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      WhatsApp {settings.secondaryPhone}
                    </a>
                  )}
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-white/10 bg-navy-950">
        <div className="container-lux flex flex-col items-center justify-between gap-4 py-6 text-xs text-slate-400 sm:flex-row">
          <p>© 2026 UTTARAKHAND PROPERTIES. All Rights Reserved.</p>
          <div className="flex items-center gap-6">
            <Link to="/about" className="hover:text-gold-300">
              About Us
            </Link>
            <Link to="/privacy-policy" className="hover:text-gold-300">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-gold-300">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
