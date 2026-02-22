import { motion } from 'framer-motion';

export default function GlassCard({ children, className = '' }) {
  return (
    <motion.article whileHover={{ y: -4 }} className={`rounded-2xl border border-border bg-white/5 p-4 shadow-lg shadow-black/20 backdrop-blur-xl ${className}`}>
      {children}
    </motion.article>
  );
}
