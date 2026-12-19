import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Building2,
  Compass,
  Handshake,
  Loader2,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { api } from '../api/client';
import { SEO } from '../components/common/SEO';
import { Reveal } from '../components/common/Reveal';
import { AnimatedCounter } from '../components/common/AnimatedCounter';
import { SearchBar } from '../components/property/SearchBar';
import { PropertyCard } from '../components/property/PropertyCard';
import { useSettings } from '../context/SettingsContext';
import { COMPANY, LOCATIONS, LOCATION_CONFIG } from '../utils/constants';
import { buildWhatsAppUrl } from '../utils/format';

export const HomePage = () => {
  const { settings } = useSettings();
  const [featured, setFeatured] = useState([]);
  const [recent, setRecent] = useState([]);
  const [stats, setStats] = useState({
    yearsExperience: new Date().getFullYear() - 2005,
    citiesServed: 3,
    activeListings: 0,
    byLocation: { Delhi: 0, Dehradun: 0, Gujarat: 0 },
  });
  const [loading, setLoading] = useState(true);
  const [filterType, setFilterType] = useState('All');
  const [sortBy, setSortBy] = useState('newest');

  useEffect(() => {
    let active = true;
    const loadHomeData = async () => {
      setLoading(true);
      try {
        const recentParams = { limit: 6, sort: sortBy };
        if (filterType !== 'All') recentParams.listingType = filterType;

        const [featRes, recRes, statsRes] = await Promise.all([
          api.get('/properties', { params: { featured: 'true', limit: 6, sort: 'newest' } }),
          api.get('/properties', { params: recentParams }),
          api.get('/stats/public'),
        ]);

        if (!active) return;
        setFeatured(featRes.data.properties || []);
        setRecent(recRes.data.properties || []);
        if (statsRes.data.stats) setStats(statsRes.data.stats);
      } catch {
        if (!active) return;
        setFeatured([]);
        setRecent([]);
      } finally {
        if (active) setLoading(false);
      }
    };
    loadHomeData();
    return () => {
      active = false;
    };
  }, [filterType, sortBy]);

  return (
    <>
      <SEO
        title="Find Your Perfect Property in Delhi, Dehradun & Gujarat"
        description="Uttarakhand Properties — Your Trusted Real Estate Partner Since 2005. Browse residential plots, commercial plots, houses, flats, villas, agricultural land and rentals across Delhi, Dehradun and Gujarat."
        image="/images/hero-villa.jpg"
      />

      {/* ================= HERO SECTION ================= */}
      <section className="relative flex min-h-[92vh] items-center overflow-hidden bg-navy-950 pt-28 pb-16">
        {/* Background Image with slow zoom */}
        <div className="absolute inset-0 overflow-hidden">
          <img
            src="/images/hero-villa.jpg"
            alt="Luxury contemporary villa estate at twilight"
            className="h-full w-full object-cover animate-hero-zoom"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-navy-950/80 via-navy-950/60 to-navy-950/90" />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-950/85 via-navy-950/40 to-transparent" />
        </div>

        <div className="container-lux relative z-10 w-full">
          <div className="max-w-3xl">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="eyebrow-light"
            >
              {settings.tagline}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 font-serif text-4xl font-bold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-6xl"
            >
              Find Your Perfect Property
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg"
            >
              Discover Premium Plots, Houses &amp; Investment Opportunities Across Delhi, Dehradun
              and Gujarat.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 flex flex-wrap gap-3"
            >
              <Link to="/properties" className="btn-gold">
                Explore All Listings
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/list-property" className="btn-outline-gold">
                List Your Property
              </Link>
            </motion.div>
          </div>

          {/* Search Bar Slide-Up */}
          <motion.div
            initial={{ opacity: 0, y: 34 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="mt-12"
          >
            <SearchBar />
          </motion.div>
        </div>
      </section>

      {/* ================= STATS STRIP ================= */}
      <section className="border-b border-slate-200 bg-navy-900 text-white">
        <div className="container-lux py-10">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            <Reveal className="border-l border-gold-500/40 pl-5">
              <p className="font-serif text-3xl font-bold text-gold-300 sm:text-4xl">
                <AnimatedCounter value={stats.yearsExperience} suffix="+" />
              </p>
              <p className="mt-1 text-xs uppercase tracking-[0.18em] text-slate-300">
                Years Since 2005
              </p>
            </Reveal>
            <Reveal delay={0.08} className="border-l border-gold-500/40 pl-5">
              <p className="font-serif text-3xl font-bold text-gold-300 sm:text-4xl">
                <AnimatedCounter value={stats.citiesServed} />
              </p>
              <p className="mt-1 text-xs uppercase tracking-[0.18em] text-slate-300">
                Major Markets
              </p>
            </Reveal>
            <Reveal delay={0.16} className="border-l border-gold-500/40 pl-5">
              <p className="font-serif text-3xl font-bold text-gold-300 sm:text-4xl">
                <AnimatedCounter value={stats.activeListings} />
              </p>
              <p className="mt-1 text-xs uppercase tracking-[0.18em] text-slate-300">
                Active Listings
              </p>
            </Reveal>
            <Reveal delay={0.24} className="border-l border-gold-500/40 pl-5">
              <p className="font-serif text-3xl font-bold text-gold-300 sm:text-4xl">2005</p>
              <p className="mt-1 text-xs uppercase tracking-[0.18em] text-slate-300">
                Established in Delhi
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ================= FEATURED PROPERTIES ================= */}
      <section className="bg-white py-20 lg:py-24">
        <div className="container-lux">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <Reveal>
              <p className="eyebrow">Curated Portfolio</p>
              <h2 className="mt-3 font-serif text-3xl font-bold text-navy-900 sm:text-4xl">
                Featured Properties
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-slateink sm:text-base">
                Handpicked residential plots, independent houses, luxury villas and commercial
                opportunities across Delhi, Dehradun and Gujarat.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <Link to="/properties?featured=true" className="btn-outline-navy whitespace-nowrap">
                View All Featured
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-20">
              <Loader2 className="h-7 w-7 animate-spin text-gold-600" />
            </div>
          ) : featured.length === 0 ? (
            <div className="mt-10 rounded-sm border border-dashed border-slate-300 bg-ivory p-12 text-center text-sm text-slateink">
              No featured properties are currently marked. Check our recently added listings below
              or browse all available options.
            </div>
          ) : (
            <div className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
              {featured.map((property, idx) => (
                <PropertyCard key={property._id} property={property} index={idx} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ================= EXPLORE BY LOCATION ================= */}
      <section className="bg-ivory py-20 lg:py-24">
        <div className="container-lux">
          <Reveal className="text-center">
            <p className="eyebrow justify-center">Regional Presence</p>
            <h2 className="mt-3 font-serif text-3xl font-bold text-navy-900 sm:text-4xl">
              Explore Our Key Markets
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm text-slateink sm:text-base">
              With our head office in Delhi, we assist buyers, sellers and investors across three
              promising real estate destinations.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {LOCATIONS.map((locName, idx) => {
              const cfg = LOCATION_CONFIG[locName];
              const count = stats.byLocation?.[locName] || 0;
              return (
                <Reveal key={locName} delay={idx * 0.1}>
                  <Link
                    to={`/${cfg.slug}`}
                    className="group relative flex h-[410px] flex-col justify-end overflow-hidden rounded-sm bg-navy-950 p-7 shadow-card transition-all duration-500 hover:-translate-y-1.5 hover:shadow-cardHover"
                  >
                    <img
                      src={cfg.banner}
                      alt={`Properties in ${locName}`}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-950/92 via-navy-950/40 to-transparent" />
                    <div className="relative z-10">
                      <span className="inline-flex items-center gap-1.5 rounded-sm bg-gold-500/95 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-navy-950">
                        <MapPin className="h-3 w-3" />
                        {count} Active {count === 1 ? 'Listing' : 'Listings'}
                      </span>
                      <h3 className="mt-3 font-serif text-3xl font-bold text-white">{locName}</h3>
                      <p className="mt-2 line-clamp-2 text-sm text-slate-200">{cfg.subtitle}</p>
                      <span className="mt-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-gold-300 transition-transform duration-300 group-hover:translate-x-1.5">
                        Explore {locName}
                        <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= RECENTLY ADDED PROPERTIES ================= */}
      <section className="bg-white py-20 lg:py-24">
        <div className="container-lux">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <Reveal>
              <p className="eyebrow">Latest Additions</p>
              <h2 className="mt-3 font-serif text-3xl font-bold text-navy-900 sm:text-4xl">
                Recently Added Properties
              </h2>
            </Reveal>

            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex rounded-sm border border-slate-200 bg-ivory p-1">
                {['All', 'Sale', 'Rent'].map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setFilterType(type)}
                    className={`rounded-sm px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider transition ${
                      filterType === type
                        ? 'bg-navy-900 text-gold-300'
                        : 'text-slate-600 hover:text-navy-900'
                    }`}
                  >
                    {type === 'Sale' ? 'Buy' : type}
                  </button>
                ))}
              </div>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort recently added properties"
                className="input-lux w-auto py-2 text-xs font-medium"
              >
                <option value="newest">Newest First</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
              </select>
            </div>
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-20">
              <Loader2 className="h-7 w-7 animate-spin text-gold-600" />
            </div>
          ) : recent.length === 0 ? (
            <div className="mt-10 rounded-sm border border-dashed border-slate-300 bg-ivory p-12 text-center text-sm text-slateink">
              No properties match the selected filter.
            </div>
          ) : (
            <div className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
              {recent.map((property, idx) => (
                <PropertyCard key={property._id} property={property} index={idx} />
              ))}
            </div>
          )}

          <div className="mt-12 text-center">
            <Link to="/properties" className="btn-navy">
              Browse Full Property Catalogue
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ================= WHY CHOOSE US ================= */}
      <section className="bg-navy-950 py-20 text-white lg:py-24">
        <div className="container-lux">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <Reveal className="lg:col-span-5">
              <p className="eyebrow-light">Since 2005</p>
              <h2 className="mt-3 font-serif text-3xl font-bold leading-tight text-white sm:text-4xl">
                Built on Trust, Clarity &amp; Local Market Experience
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-slate-300 sm:text-base">
                Led by <span className="font-semibold text-white">{COMPANY.owner}</span> from our
                Delhi office, {COMPANY.name} assists clients in navigating residential plots,
                commercial plots, independent houses, flats, villas, agricultural land and rentals.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/about" className="btn-gold">
                  Our Story
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link to="/contact" className="btn-outline-gold">
                  Get in Touch
                </Link>
              </div>
            </Reveal>

            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
              {[
                {
                  icon: ShieldCheck,
                  title: 'Transparent Communication',
                  desc: 'Straightforward property details, clear pricing discussions, and direct coordination without unnecessary complexity.',
                },
                {
                  icon: Compass,
                  title: 'Multi-City Coverage',
                  desc: 'Active assistance across Delhi, Dehradun and Gujarat covering urban homes, plots, commercial spaces and farmland.',
                },
                {
                  icon: Building2,
                  title: 'Diverse Property Categories',
                  desc: 'From residential and commercial plots to villas, flats, agricultural land and rental apartments.',
                },
                {
                  icon: Handshake,
                  title: 'Direct Owner Assistance',
                  desc: 'Dedicated support whether you are purchasing a property, renting a home, or listing your property through us.',
                },
              ].map((item, idx) => (
                <Reveal
                  key={item.title}
                  delay={idx * 0.08}
                  className="rounded-sm border border-white/10 bg-white/5 p-6 transition-colors hover:border-gold-400/40"
                >
                  <item.icon className="h-6 w-6 text-gold-400" />
                  <h3 className="mt-4 font-serif text-xl font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">{item.desc}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= CTA SECTION ================= */}
      <section className="bg-ivory py-20">
        <div className="container-lux">
          <Reveal className="overflow-hidden rounded-sm border border-gold-400/40 bg-white p-8 shadow-luxury sm:p-12 lg:flex lg:items-center lg:justify-between lg:gap-10">
            <div className="max-w-2xl">
              <p className="eyebrow">Have a Property to Sell or Rent?</p>
              <h2 className="mt-3 font-serif text-3xl font-bold text-navy-900 sm:text-4xl">
                Connect With Our Delhi Office Today
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slateink sm:text-base">
                Submit your plot, house, flat or commercial space for review, or speak directly with{' '}
                {settings.ownerName} on phone or WhatsApp.
              </p>
            </div>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row lg:mt-0 lg:shrink-0 lg:flex-col">
              <Link to="/list-property" className="btn-navy justify-center">
                List Your Property
                <ArrowRight className="h-4 w-4" />
              </Link>
              <div className="flex gap-2">
                <a
                  href={`tel:+91${settings.primaryPhone}`}
                  className="btn-outline-navy flex-1 px-4 py-2.5 text-xs"
                >
                  <Phone className="h-3.5 w-3.5" />
                  {settings.primaryPhone}
                </a>
                <a
                  href={buildWhatsAppUrl(settings.primaryPhone)}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-sm bg-emerald-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-emerald-700"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  WhatsApp
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
};
