'use client';

import { motion } from 'framer-motion';

// Early access promotional banner
// Animated shimmer effect creates urgency
export default function EarlyAccessBanner() {
  return (
    <motion.div
      className="mt-16"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.5, duration: 0.8 }}
    >
      <motion.div
        className="group relative overflow-hidden rounded-full border border-purple-400/30 bg-gradient-to-r from-purple-900/40 via-blue-900/40 to-pink-900/40 px-8 py-4 backdrop-blur-xl"
        whileHover={{ scale: 1.05, borderColor: 'rgba(168, 85, 247, 0.6)' }}
      >
        {/* Animated shimmer that sweeps across */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-pink-600/20"
          animate={{ x: ['-100%', '100%'] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
        />
        
        <p className="relative z-10 flex items-center gap-3 text-lg font-semibold text-purple-200">
          {/* Spinning sparkle emoji */}
          <motion.span
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
          >
            ✨
          </motion.span>
          Be the first to try — and get something special!
        </p>
      </motion.div>
    </motion.div>
  );
}
