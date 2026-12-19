import { motion } from "framer-motion";
import { ArrowUpRight, Calendar } from "lucide-react";
import { HeroMap } from "./HeroMap";

export function Hero() {
  return (
    <section id="top" className="relative min-h-screen w-full overflow-hidden">
      <HeroMap />

      {/* radial vignette */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(0,0,0,0.85)_100%)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-background" />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col items-center justify-center px-6 pt-24 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full glass-gold px-4 py-1.5 text-xs tracking-[0.3em] uppercase text-gold"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-gold animate-pulse-glow" />
          Delhi NCR × Uttarakhand
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-5xl md:text-7xl lg:text-[8.5rem] leading-[0.95] tracking-tight max-w-5xl"
        >
          Luxury Living
          <br />
          <span className="italic shimmer-text">Begins Here</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="mt-8 max-w-2xl text-base md:text-lg text-muted-foreground leading-relaxed"
        >
          Find premium flats, villas, farmhouses, plots &amp; commercial properties
          across Delhi and Uttarakhand — curated for those who expect nothing less.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <a href="#properties" className="group relative inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-gold-soft via-gold to-gold-deep px-7 py-3.5 text-sm font-medium text-background gold-glow transition-transform hover:scale-[1.03]">
            Explore Properties
            <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
          <a href="#contact" className="inline-flex items-center gap-2 rounded-full glass px-7 py-3.5 text-sm text-foreground hover:glass-gold transition-all">
            <Calendar size={16} /> Book Site Visit
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[10px] tracking-[0.4em] text-muted-foreground uppercase"
        >
          Scroll
          <div className="h-10 w-px bg-gradient-to-b from-gold to-transparent" />
        </motion.div>
      </div>

      {/* corner data */}
      <div className="absolute bottom-8 left-6 z-10 hidden md:block font-mono text-[10px] text-muted-foreground/60 space-y-1">
        <div>28.6139° N · 77.2090° E</div>
        <div>30.3165° N · 78.0322° E</div>
      </div>
      <div className="absolute bottom-8 right-6 z-10 hidden md:block text-right font-mono text-[10px] text-muted-foreground/60 space-y-1">
        <div>10 CITIES · 340+ LISTINGS</div>
        <div>EST. 2018</div>
      </div>
    </section>
  );
}
