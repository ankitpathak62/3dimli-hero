'use client';

import { motion } from 'framer-motion';

// Infinite scrolling logo carousel
// Logos scroll horizontally with auto-animation
interface Logo {
  name: string;
  description: string;
  icon: string;
}

export default function LogoCarousel() {
  // Partner/feature logos with descriptions
  const logos: Logo[] = [
    { name: '3D Models', description: 'Premium quality assets', icon: '🎨' },
    { name: 'E-books', description: 'Digital publications', icon: '📚' },
    { name: 'Audio Files', description: 'Music & sound effects', icon: '🎵' },
    { name: 'Templates', description: 'Ready-to-use designs', icon: '📐' },
    { name: 'Graphics', description: 'Vector & raster art', icon: '🖼️' },
    { name: 'Fonts', description: 'Typography collections', icon: '🔤' },
    { name: 'Plugins', description: 'Software extensions', icon: '🔌' },
    { name: 'Courses', description: 'Educational content', icon: '🎓' },
  ];

  // Duplicate logos for seamless infinite scroll
  const duplicatedLogos = [...logos, ...logos];

  return (
    <div className="relative w-full overflow-hidden py-16">
      {/* Fade edges for smooth appearance */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-32 bg-gradient-to-r from-[#0B0B1E] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-32 bg-gradient-to-l from-[#0B0B1E] to-transparent" />

      {/* Scrolling container */}
      <motion.div
        className="flex gap-8"
        animate={{
          x: [0, -50 * logos.length + '%'],
        }}
        transition={{
          x: {
            repeat: Infinity,
            repeatType: 'loop',
            duration: 30,
            ease: 'linear',
          },
        }}
      >
        {duplicatedLogos.map((logo, index) => (
          <LogoCard key={index} logo={logo} />
        ))}
      </motion.div>
    </div>
  );
}

// Individual logo card component
function LogoCard({ logo }: { logo: Logo }) {
  return (
    <motion.div
      className="group relative flex min-w-[280px] flex-col items-center justify-center rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm transition-all duration-300"
      whileHover={{
        scale: 1.05,
        borderColor: 'rgba(168, 85, 247, 0.5)',
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
      }}
    >
      {/* Glow effect on hover */}
      <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-purple-600 to-pink-600 opacity-0 blur-xl transition-opacity duration-300 group-hover:opacity-20" />

      <div className="relative text-center">
        {/* Icon */}
        <motion.div
          className="mb-4 text-6xl"
          whileHover={{ scale: 1.1, rotate: 5 }}
          transition={{ type: 'spring', stiffness: 300 }}
        >
          {logo.icon}
        </motion.div>

        {/* Logo name */}
        <h3 className="mb-2 text-xl font-bold text-white">{logo.name}</h3>

        {/* Description */}
        <p className="text-sm text-gray-400">{logo.description}</p>
      </div>
    </motion.div>
  );
}
