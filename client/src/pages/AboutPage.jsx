import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Building2, Calendar, MapPin, User } from 'lucide-react';
import { SEO } from '../components/common/SEO';
import { Reveal } from '../components/common/Reveal';
import { COMPANY } from '../utils/constants';

const TIMELINE = [
  {
    year: '2005',
    title: 'Foundation in Delhi',
    description:
      'Uttarakhand Properties was established by Pushkar Singh Karasi in Delhi with a focus on straightforward, transparent property assistance for families and buyers.',
  },
  {
    year: '2008 – 2012',
    title: 'Expanding Property Categories',
    description:
      'Broadened assistance across residential plots, independent houses, flats, commercial plots, and rental properties throughout Delhi.',
  },
  {
    year: '2013 – 2018',
    title: 'Growth Into Dehradun',
    description:
      'Began helping clients explore residential plots, agricultural land, villas, and investment opportunities across Dehradun and the Himalayan foothills.',
  },
  {
    year: '2019 – Present',
    title: 'Presence Across Delhi, Dehradun & Gujarat',
    description:
      'Continued serving buyers, sellers and property owners across Delhi, Dehradun and Gujarat while modernising property discovery with digital listings.',
  },
];

export const AboutPage = () => (
  <>
    <SEO
      title="About Uttarakhand Properties"
      description="Uttarakhand Properties has been providing real estate services since 2005. Head office in Delhi, serving Delhi, Dehradun and Gujarat."
    />

    {/* Hero Banner */}
    <section className="relative overflow-hidden bg-navy-950 pt-32 pb-20 text-white">
      <img
        src="/images/hero-villa.jpg"
        alt="Uttarakhand Properties"
        className="absolute inset-0 h-full w-full object-cover opacity-20"
      />
      <div className="container-lux relative z-10 max-w-4xl">
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          className="eyebrow-light"
        >
          {COMPANY.tagline}
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mt-4 font-serif text-4xl font-bold sm:text-5xl"
        >
          About Uttarakhand Properties
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.18 }}
          className="mt-6 text-base leading-relaxed text-slate-200 sm:text-lg"
        >
          Uttarakhand Properties has been providing real estate services since 2005. With our main
          office in Delhi, we help clients explore property opportunities across Delhi, Dehradun and
          Gujarat.
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="mt-4 text-base leading-relaxed text-slate-200 sm:text-lg"
        >
          Our focus is to provide professional property assistance, transparent communication and
          suitable real estate options for our customers.
        </motion.p>
      </div>
    </section>

    {/* Company Profile Cards */}
    <section className="bg-ivory py-14">
      <div className="container-lux">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: User, label: 'Owner', value: COMPANY.owner },
            { icon: Calendar, label: 'Established', value: String(COMPANY.established) },
            { icon: Building2, label: 'Main Office', value: 'Delhi, India' },
            { icon: MapPin, label: 'Areas Served', value: 'Delhi, Dehradun & Gujarat' },
          ].map((item, idx) => (
            <Reveal
              key={item.label}
              delay={idx * 0.08}
              className="rounded-sm border border-slate-200 bg-white p-6 shadow-card"
            >
              <item.icon className="h-6 w-6 text-gold-600" />
              <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-slateink">
                {item.label}
              </p>
              <p className="mt-1 font-serif text-xl font-bold text-navy-900">{item.value}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>

    {/* Story & Approach */}
    <section className="bg-white py-20">
      <div className="container-lux grid gap-12 lg:grid-cols-12 lg:items-center">
        <Reveal className="lg:col-span-6">
          <div className="relative overflow-hidden rounded-sm shadow-luxury">
            <img
              src="/images/banner-dehradun.jpg"
              alt="Dehradun hillside residence"
              className="aspect-[4/3] w-full object-cover"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-navy-950/90 to-transparent p-6 text-white">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-300">
                Established 2005
              </p>
              <p className="mt-1 font-serif text-xl font-semibold">
                Practical Guidance Across Three Real Estate Markets
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.12} className="lg:col-span-6">
          <p className="eyebrow">Our Story</p>
          <h2 className="mt-3 font-serif text-3xl font-bold text-navy-900 sm:text-4xl">
            Dedicated Real Estate Assistance Without Unnecessary Complexity
          </h2>
          <p className="mt-5 text-sm leading-relaxed text-slate-700 sm:text-base">
            Since starting in 2005, Uttarakhand Properties has worked with individuals, families,
            landowners and investors looking for residential plots, commercial plots, independent
            houses, flats, villas, agricultural land and rental properties.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-slate-700 sm:text-base">
            Every property requirement is different—whether it is finding a family residence in
            Delhi, a quiet plot or villa near the hills of Dehradun, or a growing commercial or
            residential opportunity in Gujarat. We prioritize honest details, responsive support, and
            clear step-by-step coordination.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link to="/properties" className="btn-navy">
              Browse Properties
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/contact" className="btn-outline-navy">
              Contact Our Office
            </Link>
          </div>
        </Reveal>
      </div>
    </section>

    {/* Animated Timeline Starting From 2005 */}
    <section className="bg-ivory py-20">
      <div className="container-lux max-w-4xl">
        <Reveal className="text-center">
          <p className="eyebrow justify-center">Our Journey</p>
          <h2 className="mt-3 font-serif text-3xl font-bold text-navy-900 sm:text-4xl">
            Milestones Since 2005
          </h2>
        </Reveal>

        <div className="relative mt-14 border-l-2 border-gold-400/50 pl-8 sm:pl-12">
          {TIMELINE.map((item, idx) => (
            <motion.div
              key={item.year}
              initial={{ opacity: 0, x: -18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
              className="relative mb-10 last:mb-0"
            >
              <span className="absolute -left-[41px] top-1 flex h-5 w-5 items-center justify-center rounded-full border-2 border-gold-500 bg-navy-950 sm:-left-[57px]">
                <span className="h-2 w-2 rounded-full bg-gold-400" />
              </span>
              <div className="rounded-sm border border-slate-200 bg-white p-6 shadow-card">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-600">
                  {item.year}
                </p>
                <h3 className="mt-2 font-serif text-2xl font-bold text-navy-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slateink">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  </>
);
