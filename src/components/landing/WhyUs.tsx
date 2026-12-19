import { motion } from "framer-motion";
import { ShieldCheck, Scale, Landmark, MapPin, TrendingUp } from "lucide-react";

const ITEMS = [
  { icon: ShieldCheck, title: "Verified Properties", desc: "Every listing is title-checked and site-verified by our on-ground team." },
  { icon: Scale, title: "Legal Assistance", desc: "Panel of RERA-registered advocates handles diligence, drafting & registration." },
  { icon: Landmark, title: "Bank Loan Support", desc: "Pre-approved home loan tie-ups with HDFC, SBI, ICICI, and Axis." },
  { icon: MapPin, title: "Personal Site Visits", desc: "Chauffeured tours to Delhi NCR properties and Uttarakhand hill estates." },
  { icon: TrendingUp, title: "Investment Advice", desc: "Data-led ROI projections, exit strategy and rental yield modeling." },
];

export function WhyUs() {
  return (
    <section className="relative py-32 px-6">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 max-w-2xl">
          <div className="mb-4 text-xs tracking-[0.4em] text-gold uppercase">— Why Choose Us</div>
          <h2 className="font-display text-5xl md:text-6xl leading-[0.95]">
            White-glove service, <span className="italic shimmer-text">start to keys</span>.
          </h2>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {ITEMS.map((it, i) => (
            <motion.div
              key={it.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="group relative overflow-hidden rounded-2xl glass p-8 hover:glass-gold transition-all"
            >
              <div className="absolute -right-6 -top-6 h-32 w-32 rounded-full bg-gradient-radial-gold opacity-0 group-hover:opacity-100 transition-opacity" style={{ background: "radial-gradient(circle, rgba(233,196,106,0.25), transparent 70%)" }} />
              <div className="relative">
                <div className="grid h-12 w-12 place-items-center rounded-xl glass-gold text-gold">
                  <it.icon size={20} />
                </div>
                <h3 className="mt-6 font-display text-2xl">{it.title}</h3>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{it.desc}</p>
                <div className="mt-6 text-[10px] font-mono text-muted-foreground/40">0{i + 1} / 05</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
