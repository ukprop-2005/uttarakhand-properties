import { motion } from "framer-motion";
import { useMemo, useState } from "react";

function fmt(n: number) {
  if (n >= 1e7) return `₹ ${(n / 1e7).toFixed(2)} Cr`;
  if (n >= 1e5) return `₹ ${(n / 1e5).toFixed(2)} L`;
  return `₹ ${n.toLocaleString("en-IN")}`;
}

export function Calculator() {
  const [price, setPrice] = useState(15000000); // 1.5 Cr
  const [years, setYears] = useState(7);
  const [rate, setRate] = useState(9);

  const projection = useMemo(() => {
    const arr: { y: number; v: number }[] = [];
    for (let i = 0; i <= years; i++) arr.push({ y: i, v: price * Math.pow(1 + rate / 100, i) });
    return arr;
  }, [price, years, rate]);
  const future = projection[projection.length - 1].v;
  const gain = future - price;

  const max = future;
  const points = projection.map((p, i) => `${(i / years) * 100},${100 - (p.v / max) * 90}`).join(" ");

  return (
    <section id="invest" className="relative py-32 px-6">
      <div className="mx-auto max-w-7xl grid gap-12 lg:grid-cols-2 items-center">
        <div>
          <div className="mb-4 text-xs tracking-[0.4em] text-gold uppercase">— Investment Calculator</div>
          <h2 className="font-display text-5xl md:text-6xl leading-[0.95]">
            Project your <span className="italic shimmer-text">appreciation</span>.
          </h2>
          <p className="mt-4 max-w-md text-sm text-muted-foreground">
            Adjust the sliders to model returns based on typical Delhi-NCR and Uttarakhand hill appreciation rates.
          </p>

          <div className="mt-10 space-y-8">
            <Slider label="Property Value" value={price} setValue={setPrice} min={2500000} max={200000000} step={500000} display={fmt(price)} />
            <Slider label="Holding Period" value={years} setValue={setYears} min={1} max={15} step={1} display={`${years} years`} />
            <Slider label="Annual Appreciation" value={rate} setValue={setRate} min={4} max={18} step={0.5} display={`${rate}%`} />
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-gold rounded-3xl p-8 md:p-10"
        >
          <div className="flex items-baseline justify-between">
            <div className="text-xs tracking-[0.3em] text-muted-foreground uppercase">Future Value</div>
            <div className="text-xs text-gold">Yr {years}</div>
          </div>
          <div className="mt-2 font-display text-5xl md:text-6xl text-gold-gradient">{fmt(future)}</div>
          <div className="mt-2 text-sm text-muted-foreground">Estimated capital gain <span className="text-gold">+{fmt(gain)}</span></div>

          <div className="mt-8 rounded-2xl glass p-6">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="h-40 w-full">
              <defs>
                <linearGradient id="chartFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#E9C46A" stopOpacity="0.5" />
                  <stop offset="100%" stopColor="#E9C46A" stopOpacity="0" />
                </linearGradient>
              </defs>
              <polygon points={`0,100 ${points} 100,100`} fill="url(#chartFill)" />
              <polyline points={points} fill="none" stroke="#E9C46A" strokeWidth="0.6" vectorEffect="non-scaling-stroke" />
            </svg>
            <div className="mt-4 flex justify-between text-[10px] font-mono text-muted-foreground">
              <span>Y0</span><span>Y{Math.round(years / 2)}</span><span>Y{years}</span>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-3 gap-3">
            {[3, 5, 10].map(y => (
              <div key={y} className="rounded-xl glass p-4">
                <div className="text-[10px] text-muted-foreground uppercase tracking-wider">Yr {y}</div>
                <div className="mt-1 font-display text-lg text-gold-gradient">{fmt(price * Math.pow(1 + rate / 100, y))}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Slider({ label, value, setValue, min, max, step, display }: {
  label: string; value: number; setValue: (v: number) => void; min: number; max: number; step: number; display: string;
}) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div>
      <div className="mb-3 flex items-baseline justify-between">
        <label className="text-xs tracking-[0.25em] uppercase text-muted-foreground">{label}</label>
        <span className="font-display text-xl text-gold-gradient">{display}</span>
      </div>
      <div className="relative h-1.5 rounded-full bg-white/10">
        <div className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-gold-deep to-gold-soft" style={{ width: `${pct}%` }} />
        <input
          type="range"
          min={min} max={max} step={step} value={value}
          onChange={(e) => setValue(Number(e.target.value))}
          className="absolute inset-0 w-full opacity-0 cursor-pointer"
        />
        <div className="absolute top-1/2 h-4 w-4 -translate-y-1/2 -translate-x-1/2 rounded-full bg-gold gold-glow pointer-events-none" style={{ left: `${pct}%` }} />
      </div>
    </div>
  );
}
