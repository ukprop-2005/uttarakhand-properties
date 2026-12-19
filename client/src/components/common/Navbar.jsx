import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Phone, PlusCircle, X } from 'lucide-react';
import { Logo } from './Logo';
import { useSettings } from '../../context/SettingsContext';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Delhi', to: '/delhi' },
  { label: 'Dehradun', to: '/dehradun' },
  { label: 'Gujarat', to: '/gujarat' },
  { label: 'About Us', to: '/about' },
  { label: 'Contact Us', to: '/contact' },
];

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();
  const { settings } = useSettings();

  const isHeroRoute =
    pathname === '/' ||
    pathname === '/delhi' ||
    pathname === '/dehradun' ||
    pathname === '/gujarat';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const useSolid = scrolled || !isHeroRoute;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          useSolid
            ? 'border-b border-navy-900/10 bg-navy-950/95 py-3 shadow-lg backdrop-blur-md'
            : 'bg-gradient-to-b from-navy-950/85 via-navy-950/45 to-transparent py-5'
        }`}
      >
        <div className="container-lux flex items-center justify-between gap-4">
          <Logo light size={useSolid ? 'sm' : 'md'} />

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `group relative py-1 text-[13px] font-medium tracking-wide transition-colors ${
                    isActive ? 'text-gold-300' : 'text-white/90 hover:text-gold-200'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {item.label}
                    <span
                      className={`absolute inset-x-0 -bottom-0.5 h-[1.5px] origin-left bg-gold-400 transition-transform duration-300 ${
                        isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                      }`}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden items-center gap-3 lg:flex">
            <Link
              to="/list-property"
              className="inline-flex items-center gap-1.5 rounded-sm border border-gold-400/70 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-gold-200 transition-all duration-300 hover:bg-gold-500 hover:text-navy-950"
            >
              <PlusCircle className="h-3.5 w-3.5" />
              List Your Property
            </Link>
            <a
              href={`tel:+91${settings.primaryPhone}`}
              className="inline-flex items-center gap-1.5 rounded-sm bg-gold-500 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-navy-950 transition-all duration-300 hover:bg-gold-400"
            >
              <Phone className="h-3.5 w-3.5" />
              Contact
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/20 text-white transition hover:border-gold-400 hover:text-gold-300 lg:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-40 bg-navy-950/70 backdrop-blur-sm lg:hidden"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-y-0 right-0 z-50 flex w-[84%] max-w-sm flex-col bg-navy-950 text-white shadow-2xl lg:hidden"
            >
              <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
                <Logo light size="sm" />
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-sm p-2 text-white/75 hover:bg-white/10 hover:text-white"
                  aria-label="Close menu"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav className="flex-1 overflow-y-auto px-6 py-6" aria-label="Mobile">
                <ul className="space-y-1">
                  {NAV_LINKS.map((item, idx) => (
                    <motion.li
                      key={item.to}
                      initial={{ opacity: 0, x: 18 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.04 * idx }}
                    >
                      <NavLink
                        to={item.to}
                        end={item.to === '/'}
                        className={({ isActive }) =>
                          `block border-b border-white/5 py-3.5 text-base font-medium transition-colors ${
                            isActive ? 'text-gold-300' : 'text-white/90 hover:text-gold-200'
                          }`
                        }
                      >
                        {item.label}
                      </NavLink>
                    </motion.li>
                  ))}
                  <motion.li
                    initial={{ opacity: 0, x: 18 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.28 }}
                  >
                    <Link
                      to="/properties"
                      className="block border-b border-white/5 py-3.5 text-base font-medium text-white/90 hover:text-gold-200"
                    >
                      All Properties
                    </Link>
                  </motion.li>
                </ul>

                <div className="mt-8 space-y-3">
                  <Link to="/list-property" className="btn-outline-gold w-full justify-center">
                    <PlusCircle className="h-4 w-4" />
                    List Your Property
                  </Link>
                  <Link to="/contact" className="btn-gold w-full justify-center">
                    <Phone className="h-4 w-4" />
                    Contact Us
                  </Link>
                </div>

                <div className="mt-8 rounded-sm border border-white/10 bg-white/5 p-4 text-sm text-white/80">
                  <p className="text-[11px] font-semibold uppercase tracking-widest text-gold-300">
                    Direct Lines
                  </p>
                  <div className="mt-2 space-y-1.5 font-medium text-white">
                    <a href={`tel:+91${settings.primaryPhone}`} className="block hover:text-gold-300">
                      +91 {settings.primaryPhone}
                    </a>
                    {settings.secondaryPhone && (
                      <a
                        href={`tel:+91${settings.secondaryPhone}`}
                        className="block hover:text-gold-300"
                      >
                        +91 {settings.secondaryPhone}
                      </a>
                    )}
                  </div>
                </div>
              </nav>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
