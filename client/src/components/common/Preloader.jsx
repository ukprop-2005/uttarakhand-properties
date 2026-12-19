import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Logo } from './Logo';

export const Preloader = () => {
  const [visible, setVisible] = useState(() => {
    try {
      return !sessionStorage.getItem('up_preloader_seen');
    } catch {
      return true;
    }
  });

  useEffect(() => {
    if (!visible) return;
    const timer = setTimeout(() => {
      setVisible(false);
      try {
        sessionStorage.setItem('up_preloader_seen', '1');
      } catch {
        // ignore storage errors
      }
    }, 1050);
    return () => clearTimeout(timer);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-navy-950 text-white"
        >
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center"
          >
            <Logo light size="lg" to={null} />
            <div className="mt-6 h-[2px] w-48 overflow-hidden bg-white/15">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '100%' }}
                transition={{ duration: 0.95, ease: 'easeInOut' }}
                className="h-full w-full bg-gold-500"
              />
            </div>
            <p className="mt-4 text-[11px] uppercase tracking-[0.26em] text-gold-300/90">
              Delhi · Dehradun · Gujarat
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
