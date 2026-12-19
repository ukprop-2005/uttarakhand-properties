import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function Loader() {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let p = 0;
    const id = setInterval(() => {
      p += Math.random() * 12 + 4;
      if (p >= 100) { p = 100; clearInterval(id); setTimeout(() => setDone(true), 500); }
      setProgress(p);
    }, 120);
    return () => clearInterval(id);
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-background"
          exit={{ opacity: 0, transition: { duration: 0.8 } }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 text-center"
          >
            <div className="font-display text-6xl md:text-8xl shimmer-text tracking-tight">Uttarakhand</div>
            <div className="mt-2 text-xs md:text-sm tracking-[0.5em] text-muted-foreground uppercase">Properties</div>
          </motion.div>
          <div className="h-px w-64 md:w-80 overflow-hidden bg-white/10">
            <motion.div
              className="h-full bg-gradient-to-r from-transparent via-gold to-transparent"
              style={{ width: `${progress}%` }}
              transition={{ ease: "easeOut" }}
            />
          </div>
          <div className="mt-3 font-mono text-xs text-muted-foreground">{Math.floor(progress).toString().padStart(3, "0")}%</div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
