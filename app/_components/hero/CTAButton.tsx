'use client';

import { motion } from 'framer-motion';

// CTA Button matching screenshot exactly
// Outline style with subtle hover effect
interface CTAButtonProps {
  text?: string;
  onClick?: () => void;
}

export default function CTAButton({ 
  text = "Explore all products",
  onClick 
}: CTAButtonProps) {
  return (
    <motion.div
      className="mt-8 mb-0"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.7, duration: 0.6 }}
    >
      <motion.button
        onClick={onClick}
        className="group relative overflow-hidden rounded-full border border-gray-700 bg-transparent px-8 py-3 text-base font-normal text-white transition-all duration-300 hover:border-gray-500 hover:bg-gray-900/30"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.98 }}
      >
        <span className="relative z-10">{text}</span>
        
        {/* Subtle glow on hover */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-purple-600/10 to-blue-600/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
      </motion.button>
    </motion.div>
  );
}
