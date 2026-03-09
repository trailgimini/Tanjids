import { motion } from 'framer-motion';

const blobs = [
  'from-fuchsia-600/40 to-purple-600/40',
  'from-cyan-500/30 to-blue-500/40',
  'from-violet-400/30 to-pink-500/30'
];

export const AnimatedBackground = () => (
  <div className="pointer-events-none absolute inset-0 overflow-hidden">
    {blobs.map((gradient, idx) => (
      <motion.div
        key={gradient}
        className={`absolute h-80 w-80 rounded-full blur-3xl bg-gradient-to-br ${gradient}`}
        initial={{ x: idx * 180, y: idx * 120, opacity: 0.4 }}
        animate={{
          x: [idx * 180, idx * 280 - 50, idx * 120],
          y: [idx * 120, idx * 60 + 140, idx * 110],
          opacity: [0.3, 0.7, 0.4]
        }}
        transition={{ duration: 12 + idx * 2, repeat: Infinity, repeatType: 'mirror' }}
      />
    ))}
  </div>
);
