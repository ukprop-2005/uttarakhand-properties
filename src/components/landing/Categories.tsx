import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const CATS = [
  { name: "Luxury Villas", count: 84, art: "villa" },
  { name: "Independent Floors", count: 63, art: "floor" },
  { name: "Premium Flats", count: 142, art: "flat" },
  { name: "Plots & Land", count: 96, art: "plot" },
  { name: "Farmhouses", count: 38, art: "farm" },
  { name: "Commercial", count: 51, art: "com" },
  { name: "Hill Properties", count: 72, art: "hill" },
];

function Art({ kind }: { kind: string }) {
  const stroke = "rgba(233,196,106,0.7)";
  return (
    <svg viewBox="0 0 100 60" className="h-16 w-24 opacity-80 transition-opacity group-hover:opacity-100">
      {kind === "villa" && <g fill="none" stroke={stroke} strokeWidth="1"><rect x="10" y="30" width="50" height="25" /><polygon points="8,30 62,30 35,10" /><rect x="65" y="35" width="25" height="20" /><line x1="0" y1="55" x2="100" y2="55" /></g>}
      {kind === "floor" && <g fill="none" stroke={stroke} strokeWidth="1"><rect x="20" y="10" width="60" height="15" /><rect x="20" y="27" width="60" height="15" /><rect x="20" y="44" width="60" height="11" /></g>}
      {kind === "flat" && <g fill="none" stroke={stroke} strokeWidth="1"><rect x="15" y="5" width="30" height="50" /><rect x="55" y="15" width="30" height="40" />{Array.from({length: 5}).map((_,i)=><line key={i} x1="18" y1={12+i*10} x2="42" y2={12+i*10} />)}</g>}
      {kind === "plot" && <g fill="none" stroke={stroke} strokeWidth="1"><polygon points="10,50 90,50 80,15 20,15" /><line x1="20" y1="15" x2="10" y2="50" strokeDasharray="2 2" /></g>}
      {kind === "farm" && <g fill="none" stroke={stroke} strokeWidth="1"><rect x="30" y="30" width="40" height="20" /><polygon points="28,30 72,30 50,15" /><circle cx="15" cy="45" r="5" /><circle cx="85" cy="45" r="5" /></g>}
      {kind === "com" && <g fill="none" stroke={stroke} strokeWidth="1"><rect x="20" y="5" width="60" height="50" />{Array.from({length: 4}).map((_,r)=>Array.from({length: 4}).map((_,c)=><rect key={`${r}-${c}`} x={26+c*13} y={10+r*11} width="8" height="7" />))}</g>}
      {kind === "hill" && <g fill="none" stroke={stroke} strokeWidth="1"><polyline points="0,50 20,25 40,40 60,15 80,35 100,20" /><rect x="55" y="35" width="15" height="15" /></g>}
    </svg>
  );
}

export function Categories() {
  return (
    <section id="categories" className="relative py-32 px-6">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 flex items-end justify-between flex-wrap gap-6">
          <div>
            <div className="mb-4 text-xs tracking-[0.4em] text-gold uppercase">— Property Categories</div>
            <h2 className="font-display text-5xl md:text-6xl leading-[0.95] max-w-xl">
              Find your <span className="italic shimmer-text">format</span>.
            </h2>
          </div>
        </div>

        <div className="grid gap-4">
          {CATS.map((c, i) => (
            <motion.a
              href="#properties"
              key={c.name}
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.6 }}
              className="group flex items-center justify-between rounded-2xl glass px-6 py-5 md:px-10 md:py-7 hover:glass-gold hover:pl-14 transition-all duration-500"
            >
              <div className="flex items-center gap-8">
                <div className="font-mono text-xs text-gold w-8">0{i + 1}</div>
                <h3 className="font-display text-2xl md:text-4xl">{c.name}</h3>
              </div>
              <div className="flex items-center gap-8">
                <div className="hidden md:block"><Art kind={c.art} /></div>
                <div className="text-xs text-muted-foreground hidden sm:block">{c.count} listings</div>
                <div className="grid h-11 w-11 place-items-center rounded-full glass-gold text-gold transition-transform group-hover:rotate-45">
                  <ArrowUpRight size={16} />
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
