import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Bed, Ruler, MapPin, ArrowUpRight, Heart } from "lucide-react";
import { useState, type PointerEvent } from "react";

type Property = {
  title: string; location: string; price: string; beds: number; area: string;
  tag: string; gradient: string;
};

const PROPERTIES: Property[] = [
  { title: "Signature Sky Apartment", location: "Dwarka, Delhi", price: "₹ 3.4 Cr", beds: 4, area: "2,850 sq.ft", tag: "Apartment", gradient: "from-amber-500/30 via-neutral-900 to-black" },
  { title: "Aurora Sky Villa", location: "Golf Course Rd, Gurgaon", price: "₹ 8.9 Cr", beds: 5, area: "5,200 sq.ft", tag: "Villa", gradient: "from-yellow-400/25 via-neutral-900 to-black" },
  { title: "Verse Modern Flat", location: "Sector 128, Noida", price: "₹ 1.8 Cr", beds: 3, area: "1,940 sq.ft", tag: "Flat", gradient: "from-orange-500/25 via-neutral-900 to-black" },
  { title: "Hillcrest View Villa", location: "Rajpur Rd, Dehradun", price: "₹ 4.2 Cr", beds: 4, area: "4,100 sq.ft", tag: "Hill Villa", gradient: "from-emerald-500/20 via-neutral-900 to-black" },
  { title: "Naukuchia Lake Plot", location: "Nainital", price: "₹ 95 L", beds: 0, area: "8,712 sq.ft", tag: "Plot", gradient: "from-teal-500/25 via-neutral-900 to-black" },
  { title: "Ganga Riverside Estate", location: "Rishikesh", price: "₹ 6.5 Cr", beds: 6, area: "12,000 sq.ft", tag: "Resort Land", gradient: "from-cyan-500/25 via-neutral-900 to-black" },
];

function Card({ p, i }: { p: Property; i: number }) {
  const mx = useMotionValue(0), my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 200, damping: 20 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), { stiffness: 200, damping: 20 });
  const [fav, setFav] = useState(false);

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => { mx.set(0); my.set(0); };

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ delay: i * 0.08, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={{ perspective: 1000 }}
      className="group relative"
    >
      <motion.div
        style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
        className="glass rounded-2xl overflow-hidden hover:gold-glow transition-shadow duration-500"
      >
        {/* Visual header */}
        <div className={`relative aspect-[4/3] overflow-hidden bg-gradient-to-br ${p.gradient}`}>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(233,196,106,0.35),transparent_60%)]" />
          {/* stylized architecture */}
          <svg viewBox="0 0 400 300" className="absolute inset-0 h-full w-full opacity-70" preserveAspectRatio="xMidYMid slice">
            <defs>
              <linearGradient id={`g${i}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#E9C46A" stopOpacity="0.6" />
                <stop offset="1" stopColor="#E9C46A" stopOpacity="0" />
              </linearGradient>
            </defs>
            <g stroke="rgba(233,196,106,0.5)" strokeWidth="0.8" fill="none">
              {Array.from({ length: 8 }).map((_, k) => (
                <rect key={k} x={60 + k * 34} y={140 - k * 8} width="30" height={160 + k * 8} fill={`url(#g${i})`} />
              ))}
              <line x1="0" y1="300" x2="400" y2="300" strokeWidth="1.2" />
            </g>
            <circle cx="320" cy="70" r="30" fill="#E9C46A" opacity="0.15" />
            <circle cx="320" cy="70" r="14" fill="#E9C46A" opacity="0.4" />
          </svg>

          <div className="absolute top-4 left-4 rounded-full glass-gold px-3 py-1 text-[10px] tracking-[0.2em] uppercase text-gold">{p.tag}</div>
          <button
            onClick={() => setFav(!fav)}
            className="absolute top-4 right-4 grid h-9 w-9 place-items-center rounded-full glass hover:glass-gold transition-all"
          >
            <Heart size={14} className={fav ? "fill-gold text-gold" : "text-foreground/70"} />
          </button>
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/80 to-transparent" />
        </div>

        <div className="p-6" style={{ transform: "translateZ(30px)" }}>
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="font-display text-2xl leading-tight">{p.title}</h3>
              <div className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
                <MapPin size={12} /> {p.location}
              </div>
            </div>
            <div className="text-right">
              <div className="text-xs text-muted-foreground">Starting</div>
              <div className="font-display text-xl text-gold-gradient">{p.price}</div>
            </div>
          </div>

          <div className="mt-5 flex items-center justify-between border-t border-white/5 pt-4 text-xs text-muted-foreground">
            <span className="flex items-center gap-1.5"><Bed size={13} /> {p.beds > 0 ? `${p.beds} Beds` : "Plot"}</span>
            <span className="flex items-center gap-1.5"><Ruler size={13} /> {p.area}</span>
            <a href="#contact" className="inline-flex items-center gap-1 text-gold hover:gap-2 transition-all">
              Book Visit <ArrowUpRight size={12} />
            </a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function Featured() {
  return (
    <section id="properties" className="relative py-32 px-6">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 flex items-end justify-between flex-wrap gap-6">
          <div>
            <div className="mb-4 text-xs tracking-[0.4em] text-gold uppercase">— Featured Portfolio</div>
            <h2 className="font-display text-5xl md:text-7xl leading-[0.95] max-w-2xl">
              Residences worth <span className="italic shimmer-text">remembering</span>.
            </h2>
          </div>
          <p className="max-w-md text-sm text-muted-foreground">
            A curated selection from our current inventory across Delhi NCR and the Uttarakhand hills — each verified, negotiated and ready to visit.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {PROPERTIES.map((p, i) => <Card key={p.title} p={p} i={i} />)}
        </div>
      </div>
    </section>
  );
}
