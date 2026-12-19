import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Play } from "lucide-react";

export function CinematicSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.1, 1, 1.1]);

  return (
    <section ref={ref} className="relative h-[85vh] overflow-hidden">
      {/* Cinematic layered background */}
      <motion.div style={{ y, scale }} className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-neutral-900 via-black to-neutral-900" />
        {/* mountain silhouettes */}
        <svg viewBox="0 0 1440 800" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full">
          <defs>
            <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1a1a24" />
              <stop offset="60%" stopColor="#0a0a12" />
              <stop offset="100%" stopColor="#000000" />
            </linearGradient>
            <radialGradient id="moon" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#F5D48A" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#F5D48A" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="1440" height="800" fill="url(#sky)" />
          <circle cx="1100" cy="200" r="180" fill="url(#moon)" />
          <circle cx="1100" cy="200" r="50" fill="#F5D48A" opacity="0.9" />
          {/* mountain layers */}
          <path d="M0 500 L200 380 L340 460 L480 340 L640 440 L820 320 L1000 420 L1180 360 L1440 460 L1440 800 L0 800 Z" fill="#0e0e18" />
          <path d="M0 580 L180 480 L360 540 L540 440 L720 520 L900 460 L1080 540 L1260 480 L1440 560 L1440 800 L0 800 Z" fill="#080810" opacity="0.9" />
          {/* skyline / villa dots */}
          {Array.from({ length: 40 }).map((_, i) => (
            <circle key={i} cx={100 + i * 34} cy={620 + Math.sin(i) * 30} r="1.5" fill="#E9C46A" opacity={0.4 + Math.random() * 0.6} />
          ))}
        </svg>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,rgba(0,0,0,0.75)_80%)]" />
      </motion.div>

      <div className="relative z-10 mx-auto flex h-full max-w-6xl flex-col items-center justify-center px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-xs tracking-[0.5em] text-gold uppercase"
        >
          — Cinematic Tours
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 font-display text-5xl md:text-7xl lg:text-[7rem] leading-[0.95]"
        >
          From Delhi skylines
          <br /><span className="italic shimmer-text">to Himalayan estates</span>.
        </motion.h2>
        <p className="mt-6 max-w-xl text-sm text-muted-foreground">
          Drone-captured walkthroughs of every villa, farmhouse and hill retreat we represent.
        </p>
        <motion.button
          whileHover={{ scale: 1.05 }}
          className="mt-10 group flex items-center gap-4"
        >
          <div className="relative grid h-20 w-20 place-items-center rounded-full glass-gold gold-glow">
            <div className="absolute inset-0 rounded-full border border-gold/40 animate-ping" />
            <Play size={20} className="text-gold fill-gold ml-1" />
          </div>
          <div className="text-left">
            <div className="text-sm text-gold">Watch Showreel</div>
            <div className="text-xs text-muted-foreground">2 min 14 sec · 4K</div>
          </div>
        </motion.button>
      </div>
    </section>
  );
}
