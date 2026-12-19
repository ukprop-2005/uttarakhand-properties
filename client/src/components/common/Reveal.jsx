import { motion } from 'framer-motion';

export const Reveal = ({
  children,
  className = '',
  delay = 0,
  y = 24,
  duration = 0.65,
}) => (
  <motion.div
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.14 }}
    transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
    className={className}
  >
    {children}
  </motion.div>
);
