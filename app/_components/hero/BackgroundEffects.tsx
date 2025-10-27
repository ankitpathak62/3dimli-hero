// "use client";

// import { motion } from "framer-motion";

// export default function BackgroundEffects() {
//   return (
//     <>
//       {/* Deep black to charcoal gradient base */}
//       <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black" />

//       {/* Radial lighting effects */}
//       <RadialGlows />

//       {/* Static bubble icons with custom sizes - NO MOVEMENT */}
//       <GlowingIcons />

//       {/* Lens flares */}
//       <LensFlares />
//     </>
//   );
// }

// // Radial lighting effects in neon blue, purple, and teal
// function RadialGlows() {
//   return (
//     <>
//       {/* Neon Blue - top center */}
//       <div
//         className="absolute top-0 left-1/2 -translate-x-1/2 rounded-full pointer-events-none"
//         style={{
//           width: "600px",
//           height: "600px",
//           background:
//             "radial-gradient(circle, rgba(0, 119, 255, 0.3), transparent 60%)",
//           filter: "blur(80px)",
//         }}
//       />

//       {/* Purple - center left */}
//       <div
//         className="absolute top-1/2 left-1/4 -translate-y-1/2 rounded-full pointer-events-none"
//         style={{
//           width: "500px",
//           height: "500px",
//           background:
//             "radial-gradient(circle, rgba(138, 43, 226, 0.25), transparent 60%)",
//           filter: "blur(90px)",
//         }}
//       />

//       {/* Teal - bottom right */}
//       <div
//         className="absolute bottom-0 right-1/4 rounded-full pointer-events-none"
//         style={{
//           width: "550px",
//           height: "550px",
//           background:
//             "radial-gradient(circle, rgba(0, 191, 165, 0.25), transparent 60%)",
//           filter: "blur(85px)",
//         }}
//       />

//       {/* Animated central ambiance - Purple */}
//       <motion.div
//         className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none"
//         style={{
//           width: "700px",
//           height: "700px",
//           background:
//             "radial-gradient(circle, rgba(147, 51, 234, 0.2), transparent 70%)",
//           filter: "blur(100px)",
//         }}
//         animate={{
//           scale: [1, 1.15, 1],
//           opacity: [0.5, 0.7, 0.5],
//         }}
//         transition={{
//           duration: 8,
//           repeat: Infinity,
//           ease: "easeInOut",
//         }}
//       />
//     </>
//   );
// }
 
// function GlowingIcons() {
//   const icons = [
//     // Shopping Carts
//     {
//       Icon: ShoppingCartIcon,
//       desktop: { top: "10%", left: "10%" },
//       tablet: { top: "8%", left: "5%" },
//       mobile: { top: "5%", left: "5%" },
//       color: "text-amber-400",
//       bgColor: "rgba(55, 65, 81, 0.6)",
//       desktopSize: 60,
//       mobileSize: 45,
//     },
//     {
//       Icon: ShoppingCartIcon,
//       desktop: { top: "65%", right: "6.5%" },
//       tablet: { top: "70%", right: "5%" },
//       mobile: { bottom: "15%", right: "5%" },
//       color: "text-amber-400",
//       bgColor: "rgba(55, 65, 81, 0.5)",
//       desktopSize: 60,
//       mobileSize: 45,
//     },

//     // Magnifying Glass
//     {
//       Icon: SearchIcon,
//       desktop: { top: "38%", right: "15%" },
//       tablet: { top: "40%", right: "10%" },
//       mobile: { top: "30%", right: "5%" },
//       color: "text-blue-400",
//       bgColor: "rgba(55, 65, 81, 0.6)",
//       desktopSize: 60,
//       mobileSize: 45,
//     },
//     {
//       Icon: SearchIcon,
//       desktop: { bottom: "40%", left: "10%" },
//       tablet: { bottom: "35%", left: "8%" },
//       mobile: { top: "50%", left: "5%" },
//       color: "text-blue-400",
//       bgColor: "rgba(55, 65, 81, 0.5)",
//       desktopSize: 60,
//       mobileSize: 45,
//     },

//     // 3D Cubes
//     {
//       Icon: CubeIcon,
//       desktop: { top: "30%", left: "22%" },
//       tablet: { top: "25%", left: "15%" },
//       mobile: { top: "20%", left: "10%" },
//       color: "text-purple-400",
//       bgColor: "rgba(55, 65, 81, 0.6)",
//       desktopSize: 60,
//       mobileSize: 45,
//     },
//     {
//       Icon: CubeIcon,
//       desktop: { top: "92%", right: "50%" },
//       tablet: { bottom: "5%", right: "45%" },
//       mobile: { bottom: "5%", left: "50%" },
//       color: "text-purple-400",
//       bgColor: "rgba(55, 65, 81, 0.6)",
//       desktopSize: 60,
//       mobileSize: 45,
//     },

//     // Cloud Upload
//     {
//       Icon: CloudUploadIcon,
//       desktop: { top: "10%", right: "8%" },
//       tablet: { top: "8%", right: "5%" },
//       mobile: { top: "5%", right: "5%" },
//       color: "text-teal-400",
//       bgColor: "rgba(55, 65, 81, 0.6)",
//       desktopSize: 60,
//       mobileSize: 45,
//     },
//     {
//       Icon: CloudUploadIcon,
//       desktop: { bottom: "20%", left: "22%" },
//       tablet: { bottom: "20%", left: "15%" },
//       mobile: { bottom: "30%", left: "10%" },
//       color: "text-teal-400",
//       bgColor: "rgba(55, 65, 81, 0.5)",
//       desktopSize: 60,
//       mobileSize: 45,
//     },

//     // Layers
//     {
//       Icon: LayersIcon,
//       desktop: { bottom: "5%", left: "10%" },
//       tablet: { bottom: "5%", left: "8%" },
//       mobile: { bottom: "5%", left: "5%" },
//       color: "text-indigo-400",
//       bgColor: "rgba(55, 65, 81, 0.6)",
//       desktopSize: 60,
//       mobileSize: 45,
//     },
//     {
//       Icon: SparklesIcon,
//       desktop: { top: "85%", right: "20%" },
//       tablet: { bottom: "10%", right: "15%" },
//       mobile: { bottom: "10%", right: "10%" },
//       color: "text-pink-400",
//       bgColor: "rgba(55, 65, 81, 0.6)",
//       desktopSize: 60,
//       mobileSize: 45,
//     },
//   ];

//   return (
//     <>
//       {icons.map((icon, i) => (
//         <div key={i}>
//           {/* Desktop & Tablet (lg and up) */}
//           <div
//             className="absolute pointer-events-none hidden lg:block"
//             style={{
//               top: icon.desktop.top,
//               bottom: icon.desktop.bottom,
//               left: icon.desktop.left,
//               right: icon.desktop.right,
//             }}
//           >
//             <div
//               className="flex items-center justify-center rounded-full backdrop-blur-sm"
//               style={{
//                 width: `${icon.desktopSize}px`,
//                 height: `${icon.desktopSize}px`,
//                 backgroundColor: icon.bgColor,
//                 boxShadow: `0 0 20px ${icon.bgColor}`,
//               }}
//             >
//               <div
//                 className={`${icon.color}`}
//                 style={{
//                   width: `${icon.desktopSize * 0.5}px`,
//                   height: `${icon.desktopSize * 0.5}px`,
//                   filter: "drop-shadow(0 0 5px currentColor)",
//                 }}
//               >
//                 <icon.Icon />
//               </div>
//             </div>
//           </div>

//           {/* Tablet (md to lg) */}
//           <div
//             className="absolute pointer-events-none hidden md:block lg:hidden"
//             style={{
//               top: icon.tablet.top,
//               bottom: icon.tablet.bottom,
//               left: icon.tablet.left,
//               right: icon.tablet.right,
//             }}
//           >
//             <div
//               className="flex items-center justify-center rounded-full backdrop-blur-sm"
//               style={{
//                 width: `${icon.desktopSize * 0.85}px`,
//                 height: `${icon.desktopSize * 0.85}px`,
//                 backgroundColor: icon.bgColor,
//                 boxShadow: `0 0 20px ${icon.bgColor}`,
//               }}
//             >
//               <div
//                 className={`${icon.color}`}
//                 style={{
//                   width: `${icon.desktopSize * 0.85 * 0.5}px`,
//                   height: `${icon.desktopSize * 0.85 * 0.5}px`,
//                   filter: "drop-shadow(0 0 5px currentColor)",
//                 }}
//               >
//                 <icon.Icon />
//               </div>
//             </div>
//           </div>

//           {/* Mobile (below md) */}
//           <div
//             className="absolute pointer-events-none block md:hidden"
//             style={{
//               top: icon.mobile.top,
//               bottom: icon.mobile.bottom,
//               left: icon.mobile.left,
//               right: icon.mobile.right,
//             }}
//           >
//             <div
//               className="flex items-center justify-center rounded-full backdrop-blur-sm"
//               style={{
//                 width: `${icon.mobileSize}px`,
//                 height: `${icon.mobileSize}px`,
//                 backgroundColor: icon.bgColor,
//                 boxShadow: `0 0 15px ${icon.bgColor}`,
//               }}
//             >
//               <div
//                 className={`${icon.color}`}
//                 style={{
//                   width: `${icon.mobileSize * 0.5}px`,
//                   height: `${icon.mobileSize * 0.5}px`,
//                   filter: "drop-shadow(0 0 5px currentColor)",
//                 }}
//               >
//                 <icon.Icon />
//               </div>
//             </div>
//           </div>
//         </div>
//       ))}
//     </>
//   );
// }

// // Lens flares for tech ambiance
// function LensFlares() {
//   return (
//     <>
//       {/* Top right flare */}
//       <motion.div
//         className="absolute rounded-full pointer-events-none"
//         style={{
//           top: "80px",
//           right: "100px",
//           width: "200px",
//           height: "200px",
//           background:
//             "radial-gradient(circle, rgba(0, 255, 255, 0.2), transparent)",
//           filter: "blur(50px)",
//         }}
//         animate={{
//           opacity: [0.3, 0.6, 0.3],
//         }}
//         transition={{
//           duration: 5,
//           repeat: Infinity,
//           ease: "easeInOut",
//         }}
//       />

//       {/* Bottom left flare */}
//       <motion.div
//         className="absolute rounded-full pointer-events-none"
//         style={{
//           bottom: "120px",
//           left: "120px",
//           width: "180px",
//           height: "180px",
//           background:
//             "radial-gradient(circle, rgba(138, 43, 226, 0.15), transparent)",
//           filter: "blur(45px)",
//         }}
//         animate={{
//           opacity: [0.4, 0.7, 0.4],
//         }}
//         transition={{
//           duration: 6,
//           repeat: Infinity,
//           ease: "easeInOut",
//         }}
//       />

//       {/* Right side accent */}
//       <div
//         className="absolute rounded-full pointer-events-none"
//         style={{
//           top: "40%",
//           right: "50px",
//           width: "150px",
//           height: "150px",
//           background:
//             "radial-gradient(circle, rgba(0, 191, 165, 0.15), transparent)",
//           filter: "blur(40px)",
//         }}
//       />
//     </>
//   );
// }

// // ========== ICON COMPONENTS ==========

// function ShoppingCartIcon() {
//   return (
//     <svg
//       fill="none"
//       viewBox="0 0 24 24"
//       stroke="currentColor"
//       strokeWidth={1.5}
//     >
//       <path
//         strokeLinecap="round"
//         strokeLinejoin="round"
//         d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z"
//       />
//     </svg>
//   );
// }

// function SearchIcon() {
//   return (
//     <svg
//       fill="none"
//       viewBox="0 0 24 24"
//       stroke="currentColor"
//       strokeWidth={1.5}
//     >
//       <path
//         strokeLinecap="round"
//         strokeLinejoin="round"
//         d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
//       />
//     </svg>
//   );
// }

// function CubeIcon() {
//   return (
//     <svg
//       fill="none"
//       viewBox="0 0 24 24"
//       stroke="currentColor"
//       strokeWidth={1.5}
//     >
//       <path
//         strokeLinecap="round"
//         strokeLinejoin="round"
//         d="M21 7.5l-9-5.25L3 7.5m18 0l-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9"
//       />
//     </svg>
//   );
// }

// function CloudUploadIcon() {
//   return (
//     <svg
//       fill="none"
//       viewBox="0 0 24 24"
//       stroke="currentColor"
//       strokeWidth={1.5}
//     >
//       <path
//         strokeLinecap="round"
//         strokeLinejoin="round"
//         d="M12 16.5V9.75m0 0l3 3m-3-3l-3 3M6.75 19.5a4.5 4.5 0 01-1.41-8.775 5.25 5.25 0 0110.233-2.33 3 3 0 013.758 3.848A3.752 3.752 0 0118 19.5H6.75z"
//       />
//     </svg>
//   );
// }

// function DollarIcon() {
//   return (
//     <svg
//       fill="none"
//       viewBox="0 0 24 24"
//       stroke="currentColor"
//       strokeWidth={1.5}
//     >
//       <path
//         strokeLinecap="round"
//         strokeLinejoin="round"
//         d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
//       />
//     </svg>
//   );
// }

// function LayersIcon() {
//   return (
//     <svg
//       fill="none"
//       viewBox="0 0 24 24"
//       stroke="currentColor"
//       strokeWidth={1.5}
//     >
//       <path
//         strokeLinecap="round"
//         strokeLinejoin="round"
//         d="M6.429 9.75L2.25 12l4.179 2.25m0-4.5l5.571 3 5.571-3m-11.142 0L2.25 7.5 12 2.25l9.75 5.25-4.179 2.25m0 0L21.75 12l-4.179 2.25m0 0l4.179 2.25L12 21.75 2.25 16.5l4.179-2.25m11.142 0l-5.571 3-5.571-3"
//       />
//     </svg>
//   );
// }

// function SparklesIcon() {
//   return (
//     <svg
//       fill="none"
//       viewBox="0 0 24 24"
//       stroke="currentColor"
//       strokeWidth={1.5}
//     >
//       <path
//         strokeLinecap="round"
//         strokeLinejoin="round"
//         d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z"
//       />
//     </svg>
//   );
// }
"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

export default function BackgroundEffects() {
  return (
    <>
      {/* Deep black to charcoal gradient base */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black" />

      {/* Radial lighting effects */}
      <RadialGlows />

      {/* Static bubble icons with hover effects */}
      <GlowingIcons />

      {/* Lens flares */}
      <LensFlares />
    </>
  );
}

// Radial lighting effects in neon blue, purple, and teal
function RadialGlows() {
  return (
    <>
      {/* Neon Blue - top center */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 rounded-full pointer-events-none"
        style={{
          width: "600px",
          height: "600px",
          background:
            "radial-gradient(circle, rgba(0, 119, 255, 0.3), transparent 60%)",
          filter: "blur(80px)",
        }}
      />

      {/* Purple - center left */}
      <div
        className="absolute top-1/2 left-1/4 -translate-y-1/2 rounded-full pointer-events-none"
        style={{
          width: "500px",
          height: "500px",
          background:
            "radial-gradient(circle, rgba(138, 43, 226, 0.25), transparent 60%)",
          filter: "blur(90px)",
        }}
      />

      {/* Teal - bottom right */}
      <div
        className="absolute bottom-0 right-1/4 rounded-full pointer-events-none"
        style={{
          width: "550px",
          height: "550px",
          background:
            "radial-gradient(circle, rgba(0, 191, 165, 0.25), transparent 60%)",
          filter: "blur(85px)",
        }}
      />

      {/* Animated central ambiance - Purple */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none"
        style={{
          width: "700px",
          height: "700px",
          background:
            "radial-gradient(circle, rgba(147, 51, 234, 0.2), transparent 70%)",
          filter: "blur(100px)",
        }}
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.5, 0.7, 0.5],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </>
  );
}

// Glowing Icons with Responsive Layout + Hover Effects
function GlowingIcons() {
  const [hoveredIcon, setHoveredIcon] = useState<number | null>(null);

  const icons = [
    // Shopping Carts
    {
      Icon: ShoppingCartIcon,
      label: "Shop",
      description: "Browse and purchase digital products instantly.",
      desktop: { top: "10%", left: "10%" },
      tablet: { top: "8%", left: "5%" },
      mobile: { top: "5%", left: "5%" },
      color: "text-amber-400",
      bgColor: "rgba(55, 65, 81, 0.6)",
      desktopSize: 60,
      mobileSize: 45,
    },
    {
      Icon: ShoppingCartIcon,
      label: "Cart",
      description: "Manage your shopping cart and checkout easily.",
      desktop: { top: "65%", right: "6.5%" },
      tablet: { top: "70%", right: "5%" },
      mobile: { bottom: "15%", right: "5%" },
      color: "text-amber-400",
      bgColor: "rgba(55, 65, 81, 0.5)",
      desktopSize: 60,
      mobileSize: 45,
    },

    // Magnifying Glass
    {
      Icon: SearchIcon,
      label: "Search",
      description: "Find exactly what you need with our powerful search tools.",
      desktop: { top: "38%", right: "15%" },
      tablet: { top: "40%", right: "10%" },
      mobile: { top: "30%", right: "5%" },
      color: "text-blue-400",
      bgColor: "rgba(55, 65, 81, 0.6)",
      desktopSize: 60,
      mobileSize: 45,
    },
    {
      Icon: SearchIcon,
      label: "Discover",
      description: "Explore trending digital products and creators.",
      desktop: { bottom: "40%", left: "10%" },
      tablet: { bottom: "35%", left: "8%" },
      mobile: { top: "50%", left: "5%" },
      color: "text-blue-400",
      bgColor: "rgba(55, 65, 81, 0.5)",
      desktopSize: 60,
      mobileSize: 45,
    },

    // 3D Cubes
    {
      Icon: CubeIcon,
      label: "3D Assets",
      description: "Access premium 3D models and design resources.",
      desktop: { top: "30%", left: "22%" },
      tablet: { top: "25%", left: "15%" },
      mobile: { top: "20%", left: "10%" },
      color: "text-purple-400",
      bgColor: "rgba(55, 65, 81, 0.6)",
      desktopSize: 60,
      mobileSize: 45,
    },
    {
      Icon: CubeIcon,
      label: "Products",
      description: "Create and sell your own digital products.",
      desktop: { top: "92%", right: "50%" },
      tablet: { bottom: "5%", right: "45%" },
      mobile: { bottom: "5%", left: "50%" },
      color: "text-purple-400",
      bgColor: "rgba(55, 65, 81, 0.6)",
      desktopSize: 60,
      mobileSize: 45,
    },

    // Cloud Upload
    {
      Icon: CloudUploadIcon,
      label: "Upload",
      description: "Upload your digital products and start selling.",
      desktop: { top: "10%", right: "8%" },
      tablet: { top: "8%", right: "5%" },
      mobile: { top: "5%", right: "5%" },
      color: "text-teal-400",
      bgColor: "rgba(55, 65, 81, 0.6)",
      desktopSize: 60,
      mobileSize: 45,
    },
    {
      Icon: CloudUploadIcon,
      label: "Store",
      description: "Manage your digital store with powerful tools.",
      desktop: { bottom: "20%", left: "22%" },
      tablet: { bottom: "20%", left: "15%" },
      mobile: { bottom: "30%", left: "10%" },
      color: "text-teal-400",
      bgColor: "rgba(55, 65, 81, 0.5)",
      desktopSize: 60,
      mobileSize: 45,
    },

    // Layers
    {
      Icon: LayersIcon,
      label: "Layers",
      description: "Organize your products with smart categorization.",
      desktop: { bottom: "5%", left: "10%" },
      tablet: { bottom: "5%", left: "8%" },
      mobile: { bottom: "5%", left: "5%" },
      color: "text-indigo-400",
      bgColor: "rgba(55, 65, 81, 0.6)",
      desktopSize: 60,
      mobileSize: 45,
    },
    {
      Icon: SparklesIcon,
      label: "Featured",
      description: "Get featured and reach more customers.",
      desktop: { top: "85%", right: "20%" },
      tablet: { bottom: "10%", right: "15%" },
      mobile: { bottom: "10%", right: "10%" },
      color: "text-pink-400",
      bgColor: "rgba(55, 65, 81, 0.6)",
      desktopSize: 60,
      mobileSize: 45,
    },
  ];

  return (
    <>
      {icons.map((icon, i) => (
        <div key={i}>
          {/* Desktop (lg and up) - HOVER ENABLED */}
          <div
            className="absolute z-10 hidden lg:block"
            style={{
              top: icon.desktop.top,
              bottom: icon.desktop.bottom,
              left: icon.desktop.left,
              right: icon.desktop.right,
            }}
            onMouseEnter={() => {
              console.log("Hovering icon:", i, icon.label); // Debug log
              setHoveredIcon(i);
            }}
            onMouseLeave={() => {
              console.log("Left icon:", i); // Debug log
              setHoveredIcon(null);
            }}
          >
            <motion.div
              className="flex items-center justify-center rounded-full backdrop-blur-sm cursor-pointer relative"
              style={{
                width: `${icon.desktopSize}px`,
                height: `${icon.desktopSize}px`,
                backgroundColor: icon.bgColor,
                boxShadow: `0 0 20px ${icon.bgColor}`,
              }}
              whileHover={{
                scale: 1.15,
                boxShadow: `0 0 30px ${icon.bgColor}`,
              }}
              transition={{ duration: 0.2 }}
            >
              <div
                className={`${icon.color}`}
                style={{
                  width: `${icon.desktopSize * 0.5}px`,
                  height: `${icon.desktopSize * 0.5}px`,
                  filter: "drop-shadow(0 0 5px currentColor)",
                }}
              >
                <icon.Icon />
              </div>
            </motion.div>

            {/* Hover description box with AnimatePresence */}
            <AnimatePresence>
              {hoveredIcon === i && (
                <motion.div
                  initial={{ opacity: 0, y: -10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-64 pointer-events-none z-20"
                >
                  <div className="bg-gray-800/95 backdrop-blur-md rounded-xl p-4 border border-gray-700/50 shadow-2xl relative">
                    {/* Icon + Label */}
                    <div className="flex items-center gap-3 mb-2">
                      <div
                        className={`${icon.color} w-6 h-6 flex-shrink-0`}
                        style={{
                          filter: "drop-shadow(0 0 5px currentColor)",
                        }}
                      >
                        <icon.Icon />
                      </div>
                      <h3 className="text-white font-semibold text-base">
                        {icon.label}
                      </h3>
                    </div>

                    {/* Description */}
                    <p className="text-gray-300 text-sm leading-relaxed">
                      {icon.description}
                    </p>

                    {/* Arrow pointer - pointing upward */}
                    <div
                      className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-gray-800/95 rotate-45 border-t border-l border-gray-700/50"
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Tablet (md to lg) - NO HOVER */}
          <div
            className="absolute pointer-events-none hidden md:block lg:hidden"
            style={{
              top: icon.tablet.top,
              bottom: icon.tablet.bottom,
              left: icon.tablet.left,
              right: icon.tablet.right,
            }}
          >
            <div
              className="flex items-center justify-center rounded-full backdrop-blur-sm"
              style={{
                width: `${icon.desktopSize * 0.85}px`,
                height: `${icon.desktopSize * 0.85}px`,
                backgroundColor: icon.bgColor,
                boxShadow: `0 0 20px ${icon.bgColor}`,
              }}
            >
              <div
                className={`${icon.color}`}
                style={{
                  width: `${icon.desktopSize * 0.85 * 0.5}px`,
                  height: `${icon.desktopSize * 0.85 * 0.5}px`,
                  filter: "drop-shadow(0 0 5px currentColor)",
                }}
              >
                <icon.Icon />
              </div>
            </div>
          </div>

          {/* Mobile (below md) - NO HOVER */}
          <div
            className="absolute pointer-events-none block md:hidden"
            style={{
              top: icon.mobile.top,
              bottom: icon.mobile.bottom,
              left: icon.mobile.left,
              right: icon.mobile.right,
            }}
          >
            <div
              className="flex items-center justify-center rounded-full backdrop-blur-sm"
              style={{
                width: `${icon.mobileSize}px`,
                height: `${icon.mobileSize}px`,
                backgroundColor: icon.bgColor,
                boxShadow: `0 0 15px ${icon.bgColor}`,
              }}
            >
              <div
                className={`${icon.color}`}
                style={{
                  width: `${icon.mobileSize * 0.5}px`,
                  height: `${icon.mobileSize * 0.5}px`,
                  filter: "drop-shadow(0 0 5px currentColor)",
                }}
              >
                <icon.Icon />
              </div>
            </div>
          </div>
        </div>
      ))}
    </>
  );
}

// Lens flares for tech ambiance
function LensFlares() {
  return (
    <>
      {/* Top right flare */}
      <motion.div
        className="absolute rounded-full pointer-events-none"
        style={{
          top: "80px",
          right: "100px",
          width: "200px",
          height: "200px",
          background:
            "radial-gradient(circle, rgba(0, 255, 255, 0.2), transparent)",
          filter: "blur(50px)",
        }}
        animate={{
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Bottom left flare */}
      <motion.div
        className="absolute rounded-full pointer-events-none"
        style={{
          bottom: "120px",
          left: "120px",
          width: "180px",
          height: "180px",
          background:
            "radial-gradient(circle, rgba(138, 43, 226, 0.15), transparent)",
          filter: "blur(45px)",
        }}
        animate={{
          opacity: [0.4, 0.7, 0.4],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Right side accent */}
      <div
        className="absolute rounded-full pointer-events-none"
        style={{
          top: "40%",
          right: "50px",
          width: "150px",
          height: "150px",
          background:
            "radial-gradient(circle, rgba(0, 191, 165, 0.15), transparent)",
          filter: "blur(40px)",
        }}
      />
    </>
  );
}

// ========== ICON COMPONENTS ==========

function ShoppingCartIcon() {
  return (
    <svg
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.5}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z"
      />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.5}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
      />
    </svg>
  );
}

function CubeIcon() {
  return (
    <svg
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.5}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M21 7.5l-9-5.25L3 7.5m18 0l-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9"
      />
    </svg>
  );
}

function CloudUploadIcon() {
  return (
    <svg
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.5}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 16.5V9.75m0 0l3 3m-3-3l-3 3M6.75 19.5a4.5 4.5 0 01-1.41-8.775 5.25 5.25 0 0110.233-2.33 3 3 0 013.758 3.848A3.752 3.752 0 0118 19.5H6.75z"
      />
    </svg>
  );
}

function LayersIcon() {
  return (
    <svg
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.5}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M6.429 9.75L2.25 12l4.179 2.25m0-4.5l5.571 3 5.571-3m-11.142 0L2.25 7.5 12 2.25l9.75 5.25-4.179 2.25m0 0L21.75 12l-4.179 2.25m0 0l4.179 2.25L12 21.75 2.25 16.5l4.179-2.25m11.142 0l-5.571 3-5.571-3"
      />
    </svg>
  );
}

function SparklesIcon() {
  return (
    <svg
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.5}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z"
      />
    </svg>
  );
}

function DollarIcon() {
  return (
    <svg
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.5}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
      />
    </svg>
  );
}
