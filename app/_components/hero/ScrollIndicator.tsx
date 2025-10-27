'use client';

import { motion } from 'framer-motion';

// Scroll indicator at the bottom of viewport
// Guides users to explore more content below
export default function ScrollIndicator() {
  return (
    <motion.div
      className="absolute bottom-10 left-1/2 -translate-x-1/2"
      animate={{ y: [0, 10, 0] }}
      transition={{ duration: 2, repeat: Infinity }}
    >
      <div className="flex flex-col items-center gap-2">
        <span className="text-sm text-gray-400">Scroll</span>
        
        {/* Mouse icon with animated scroll indicator */}
        <div className="h-8 w-5 rounded-full border-2 border-gray-400">
          <motion.div
            className="mx-auto mt-1 h-2 w-1 rounded-full bg-gray-400"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </div>
      </div>
    </motion.div>
  );
}
