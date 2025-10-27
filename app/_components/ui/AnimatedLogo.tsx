'use client';

import { motion } from 'framer-motion';

// The logo at the top with a spinning cube
// Gives that premium 3D product marketplace vibe
export default function AnimatedLogo() {
  return (
    <motion.div
      className="mb-12"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <div className="flex items-center justify-center gap-3">
        {/* Spinning 3D cube representation */}
        <div className="relative h-16 w-16">
          <motion.div
            className="absolute inset-0"
            animate={{ rotateY: 360 }}
            transition={{ 
              duration: 20, 
              repeat: Infinity, 
              ease: 'linear' 
            }}
          >
            {/* Gradient cube with shadow - looks 3D */}
            <div className="h-full w-full rounded-lg bg-gradient-to-br from-purple-500 via-blue-500 to-pink-500 shadow-2xl shadow-purple-500/50" />
          </motion.div>
        </div>
        
        {/* Logo text */}
        <h1 className="text-4xl font-bold text-white">3DIMLI</h1>
      </div>
    </motion.div>
  );
}
