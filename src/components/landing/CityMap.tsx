import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { MapPin } from "lucide-react";

type City = { name: string; x: number; y: number; count: number; from: string };
const CITIES: City[] = [
  { name: "Dehradun", x: 22, y: 30, count: 48, from: "₹ 1.2 Cr" },
  { name: "Mussoorie", x: 26, y: 20, count: 22, from: "₹ 2.4 Cr" },
  { name: "Rishikesh", x: 34, y: 38, count: 31, from: "₹ 85 L" },
  { name: "Haridwar", x: 30, y: 46, count: 27, from: "₹ 65 L" },
  { name: "Nainital", x: 62, y: 32, count: 34, from: "₹ 1.8 Cr" },
  { name: "Haldwani", x: 58, y: 44, count: 45, from: "₹ 55 L" },
];

export function CityMap() {
  const [active, setActive] = useState<City | null>(CITIES[0]);
  return (
    <section id="cities" className="relative py-32 px-6">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 max-w-2xl">
          <div className="mb-4 text-xs tracking-[0.4em] text-gold uppercase">— Interactive Map</div>
          <h2 className="font-display text-5xl md:text-6xl leading-[0.95]">
            Every city, <span className="italic shimmer-text">one glance</span>.
          </h2>
          <p className="mt-4 text-sm text-muted-foreground">Hover a city to preview live inventory across the Uttarakhand region.</p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.6fr_1fr]">
          <div className="relative aspect-[4/3] rounded-3xl glass overflow-hidden">
            {/* Stylized topography */}
            <svg viewBox="0 0 100 75" className="absolute inset-0 h-full w-full">
              <defs>
                <radialGradient id="glowCenter" cx="50%" cy="50%" r="60%">
                  <stop offset="0%" stopColor="#E9C46A" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#E9C46A" stopOpacity="0" />
                </radialGradient>
              </defs>
              <rect width="100" height="75" fill="url(#glowCenter)" />
              {/* mountain contours */}
              {[10, 18, 26, 34, 42].map(y => (
                <path key={y} d={`M 0 ${y} Q 25 ${y - 6} 50 ${y} T 100 ${y}`} fill="none" stroke="rgba(233,196,106,0.15)" strokeWidth="0.15" />
              ))}
              {/* rivers */}
              <path d="M 30 0 Q 32 20 34 40 T 38 75" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="0.3" />
              <path d="M 60 0 Q 62 25 58 44 T 55 75" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="0.3" />

              {/* connections */}
              {CITIES.map((c, i) => CITIES.slice(i + 1).map(o => (
                <line key={c.name + o.name} x1={c.x} y1={c.y} x2={o.x} y2={o.y} stroke="rgba(233,196,106,0.08)" strokeWidth="0.1" />
              )))}
            </svg>

            {CITIES.map((c) => {
              const isActive = active?.name === c.name;
              return (
                <button
                  key={c.name}
                  onMouseEnter={() => setActive(c)}
                  className="absolute -translate-x-1/2 -translate-y-1/2"
                  style={{ left: `${c.x}%`, top: `${c.y}%` }}
                >
                  <div className="relative">
                    <div className={`absolute inset-0 rounded-full bg-gold blur-xl transition-opacity ${isActive ? "opacity-70" : "opacity-30"}`} style={{ width: 40, height: 40, left: -14, top: -14 }} />
                    <div className={`relative h-3 w-3 rounded-full bg-gold ${isActive ? "gold-glow animate-pulse-glow" : ""}`} />
                    <div className={`absolute left-4 top-1/2 -translate-y-1/2 whitespace-nowrap text-xs tracking-wider transition-all ${isActive ? "text-gold" : "text-foreground/70"}`}>
                      {c.name}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            {active && (
              <motion.div
                key={active.name}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                className="glass-gold rounded-3xl p-8 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs tracking-[0.3em] uppercase text-gold">
                    <MapPin size={12} /> Uttarakhand
                  </div>
                  <h3 className="mt-3 font-display text-5xl">{active.name}</h3>
                  <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
                    Handpicked villas, plots and hill retreats with 100% verified titles and legal support.
                  </p>
                </div>
                <div className="mt-8 grid grid-cols-2 gap-4">
                  <div className="rounded-xl glass p-4">
                    <div className="text-xs text-muted-foreground">Listings</div>
                    <div className="mt-1 font-display text-3xl text-gold-gradient">{active.count}</div>
                  </div>
                  <div className="rounded-xl glass p-4">
                    <div className="text-xs text-muted-foreground">Starting</div>
                    <div className="mt-1 font-display text-3xl text-gold-gradient">{active.from}</div>
                  </div>
                </div>
                <a href="#contact" className="mt-6 inline-flex items-center justify-center rounded-full bg-gradient-to-r from-gold-soft to-gold-deep px-6 py-3 text-sm text-background hover:gold-glow transition-shadow">
                  Explore {active.name}
                </a>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
