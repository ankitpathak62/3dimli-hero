'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import HeroHeading from './HeroHeading';
import CTAButton from './CTAButton';
import BackgroundEffects from './BackgroundEffects';
// import FloatingParticles from './FloatingParticles';
// import FloatingIconBubbles from './FloatingIconBubbles';

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  const bubblesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.from('.hero-content', {
      opacity: 0,
      y: 50,
      duration: 1.2,
      ease: 'power3.out',
      stagger: 0.2,
    });

    if (bubblesRef.current) {
      gsap.to(bubblesRef.current, {
        opacity: 0,
        scale: 0.8,
        scrollTrigger: {
          trigger: bubblesRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      });
    }
  }, []);

  return (
    // Deep black/charcoal gradient base
    <div className="relative min-h-screen w-full overflow-hidden bg-gradient-to-br from-gray-950 via-black to-gray-900">
      
      {/* Futuristic tech background with glows */}
      <BackgroundEffects />

      {/* Floating tech icons (existing component) */}
      {/* <div ref={bubblesRef}> */}
        {/* <FloatingIconBubbles /> */}
      {/* </div> */}

      {/* Main content */}
      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col items-center justify-center px-4 py-20 sm:px-6 lg:px-8">
        
        <div className="hero-content w-full">
          <HeroHeading />
        </div>

        <div className="hero-content">
          <CTAButton />
        </div>

      </div>

      {/* Digital particles */}
      {/* <FloatingParticles /> */}
    </div>
  );
}
