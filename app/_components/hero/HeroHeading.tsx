'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useState, useEffect } from 'react';

export default function HeroHeading() {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, -50]);
  
  const headlines = [
    {
      line1: "Sell for Free,",
      line2: "Pay Only When You Earn",
    },
    {
      line1: "Discover, Buy, and Sell",
      line2: "Digital Products",
    },
    {
      line1: "Instant Payouts,",
      line2: "Full Control, No Limits",
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState({ line1: '', line2: '' });
  const [showCursor, setShowCursor] = useState(true);

  useEffect(() => {
    const current = headlines[currentIndex];
    let line1Index = 0;
    let line2Index = 0;
    
    setDisplayedText({ line1: '', line2: '' });
    setShowCursor(true);

    const line1Interval = setInterval(() => {
      if (line1Index < current.line1.length) {
        setDisplayedText(prev => ({
          ...prev,
          line1: current.line1.slice(0, line1Index + 1)
        }));
        line1Index++;
      } else {
        clearInterval(line1Interval);
        
        setTimeout(() => {
          const line2Interval = setInterval(() => {
            if (line2Index < current.line2.length) {
              setDisplayedText(prev => ({
                ...prev,
                line2: current.line2.slice(0, line2Index + 1)
              }));
              line2Index++;
            } else {
              clearInterval(line2Interval);
              
              setTimeout(() => {
                setShowCursor(false);
                setTimeout(() => {
                  setCurrentIndex((prev) => (prev + 1) % headlines.length);
                }, 500);
              }, 2500);
            }
          }, 80);
        }, 300);
      }
    }, 80);

    return () => {
      clearInterval(line1Interval);
    };
  }, [currentIndex]);

  return (
    <motion.div 
      className="mb-10 w-full text-center" 
      style={{ y }}
    >
      {/* SMALLER heading - screenshot match */}
      <h1 className="mx-auto mb-6 max-w-4xl text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl lg:text-6xl">
        
        <span className="block">
          {displayedText.line1}
          {showCursor && displayedText.line2 === '' && (
            <motion.span
              className="inline-block ml-1 w-[2px] h-[0.9em] align-middle bg-white"
              animate={{ opacity: [1, 1, 0, 0] }}
              transition={{ 
                duration: 0.8, 
                repeat: Infinity,
                times: [0, 0.5, 0.5, 1]
              }}
            />
          )}
        </span>
        
        <span className="block">
          {displayedText.line2}
          {showCursor && displayedText.line2.length > 0 && (
            <motion.span
              className="inline-block ml-1 w-[2px] h-[0.9em] align-middle bg-white"
              animate={{ opacity: [1, 1, 0, 0] }}
              transition={{ 
                duration: 0.8, 
                repeat: Infinity,
                times: [0, 0.5, 0.5, 1]
              }}
            />
          )}
        </span>
      </h1>

      {/* Small subheading */}
      <p className="mx-auto max-w-2xl text-center text-sm font-light text-white/80 sm:text-base">
        Your one-stop digital platform for 3D models and digital creations.
      </p>
    </motion.div>
  );
}
