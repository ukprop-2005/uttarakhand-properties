import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const TS = [
  { name: "Aarav Malhotra", role: "Founder, Ventra Capital", city: "Gurgaon", text: "They handled the entire acquisition of our Golf Course Road villa end-to-end — legal, financing, interiors. Zero friction." },
  { name: "Ishita Rawat", role: "Interior Architect", city: "Dehradun", text: "Found a Rajpur Road bungalow that wasn't even on the market. The team's local network in Uttarakhand is unmatched." },
  { name: "Kabir Sethi", role: "MD, Sethi Group", city: "Delhi", text: "We've closed three commercial deals through them. Diligence is watertight and negotiations always land in our favor." },
  { name: "Meera Bisht", role: "NRI Investor, London", city: "Nainital", text: "Bought a lake-view plot remotely with complete confidence. Video walkthroughs and legal support were exceptional." },
  { name: "Rohan Chauhan", role: "Restauranteur", city: "Rishikesh", text: "Their resort-land expertise saved us from a costly title issue. Genuinely consultative, not transactional." },
];

export function Testimonials() {
  const loop = [...TS, ...TS];
  return (
    <section className="relative py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-16">
        <div className="mb-4 text-xs tracking-[0.4em] text-gold uppercase">— Client Voices</div>
        <h2 className="font-display text-5xl md:text-6xl leading-[0.95] max-w-2xl">
          Trusted by <span className="italic shimmer-text">discerning owners</span>.
        </h2>
      </div>
      <div className="relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-background to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-background to-transparent z-10" />
        <motion.div
          className="flex gap-6 w-max"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
        >
          {loop.map((t, i) => (
            <div key={i} className="w-[380px] shrink-0 rounded-2xl glass p-8 hover:glass-gold transition-all">
              <Quote className="text-gold/60" size={22} />
              <p className="mt-4 text-sm text-foreground/90 leading-relaxed">"{t.text}"</p>
              <div className="mt-6 flex items-center gap-3 border-t border-white/5 pt-4">
                <div className="grid h-10 w-10 place-items-center rounded-full glass-gold text-gold font-display">
                  {t.name.split(" ").map(n => n[0]).join("")}
                </div>
                <div>
                  <div className="text-sm">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.role} · {t.city}</div>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
