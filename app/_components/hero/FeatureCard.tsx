'use client';

import { motion } from 'framer-motion';

// Individual feature card with hover effects
// Uses glassmorphism design trend - translucent with blur
interface FeatureCardProps {
  icon: string;
  title: string;
  description: string;
  delay?: number;
}

export default function FeatureCard({ 
  icon, 
  title, 
  description, 
  delay = 0 
}: FeatureCardProps) {
  return (
    <motion.div
      className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-md transition-all duration-500"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.6 }}
      whileHover={{
        scale: 1.05,
        y: -10,
        borderColor: 'rgba(168, 85, 247, 0.5)',
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
      }}
    >
      {/* Glow effect that appears on hover */}
      <motion.div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-purple-600 to-pink-600 opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-30" />
      
      <div className="relative">
        {/* Icon with bounce effect on hover */}
        <motion.div
          className="mb-4 text-6xl"
          whileHover={{ scale: 1.2, rotate: 10 }}
          transition={{ type: 'spring', stiffness: 300 }}
        >
          {icon}
        </motion.div>
        
        <h3 className="mb-2 text-xl font-bold text-white">{title}</h3>
        <p className="text-sm text-gray-400">{description}</p>
      </div>

      {/* Subtle animated accent in corner */}
      <motion.div
        className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-purple-500/20 blur-2xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{ duration: 3, repeat: Infinity }}
      />
    </motion.div>
  );
}
