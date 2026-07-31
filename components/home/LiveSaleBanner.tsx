'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function LiveSaleBanner() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!containerRef.current) return;
      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;
      if (prefersReducedMotion) return;

      gsap.fromTo(
        containerRef.current,
        { opacity: 0, scale: 0.98, y: 25 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 85%',
          },
        }
      );
    },
    { scope: containerRef }
  );

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div
        ref={containerRef}
        className="relative w-full rounded-[4px] border border-gold/50 overflow-hidden shadow-xl group cursor-pointer bg-ivory"
      >
        <Link href="/collection" className="block relative w-full overflow-hidden">
          {/* Native aspect ratio display ensuring 100% of the image including model head & face are visible */}
          <img
            src="/live-sale-banner.jpg"
            alt="Kashish Haute Couture Live Sale - Minimum 30% Off"
            className="w-full h-auto object-cover object-top transition-transform duration-700 group-hover:scale-[1.02]"
          />
          
          {/* Live pulsing badge */}
          <div className="absolute top-4 left-4 z-10 flex items-center gap-2 px-3 py-1 bg-maroon/90 backdrop-blur-xs text-ivory text-[11px] font-sans font-semibold uppercase tracking-widest rounded-[4px] border border-gold/40 shadow-md">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500" />
            </span>
            <span>Live Sale • Min 30% Off</span>
          </div>
        </Link>
      </div>
    </section>
  );
}
