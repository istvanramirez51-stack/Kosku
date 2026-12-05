import type { Variants } from 'framer-motion';

// Varian animasi reveal bersama.
// Pakai: <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={VIEWPORT} />

export const VIEWPORT = { once: true, margin: '-60px' } as const;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: 'easeOut' },
  },
};

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
};