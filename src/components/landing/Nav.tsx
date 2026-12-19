import { motion, useScroll, useTransform } from "framer-motion";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const LINKS = ["Properties", "Cities", "Categories", "Invest", "Contact"];

export function Nav() {
  const { scrollY } = useScroll();
  const bg = useTransform(scrollY, [0, 200], ["rgba(0,0,0,0)", "rgba(10,10,15,0.7)"]);
  const [open, setOpen] = useState(false);

  return (
    <motion.header
      style={{ backgroundColor: bg }}
      className="fixed inset-x-0 top-0 z-50 backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <a href="#top" className="flex items-center gap-3">
          <div className="relative h-8 w-8">
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-gold-soft to-gold-deep" />
            <div className="absolute inset-[3px] rounded-full bg-background flex items-center justify-center font-display text-gold text-sm">U</div>
          </div>
          <div className="leading-none">
            <div className="font-display text-lg tracking-wide">Uttarakhand</div>
            <div className="text-[10px] tracking-[0.35em] text-muted-foreground uppercase">Properties</div>
          </div>
        </a>
        <nav className="hidden md:flex items-center gap-8">
          {LINKS.map(l => (
            <a key={l} href={`#${l.toLowerCase()}`} className="group relative text-sm text-foreground/80 hover:text-gold transition-colors">
              {l}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-gold transition-all group-hover:w-full" />
            </a>
          ))}
        </nav>
        <div className="hidden md:flex items-center gap-3">
          <a href="#contact" className="glass-gold rounded-full px-5 py-2 text-sm text-gold hover:gold-glow transition-all">Book Visit</a>
        </div>
        <button className="md:hidden text-foreground" onClick={() => setOpen(!open)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      {open && (
        <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} className="md:hidden overflow-hidden glass border-t border-white/5">
          <div className="flex flex-col p-6 gap-4">
            {LINKS.map(l => (
              <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)} className="text-foreground/80">{l}</a>
            ))}
            <a href="#contact" onClick={() => setOpen(false)} className="glass-gold rounded-full px-5 py-2 text-center text-sm text-gold">Book Visit</a>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
}
