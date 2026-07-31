'use client';

import React, { useRef, useEffect } from 'react';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subtextRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Guarantee iOS Safari & Mobile Chrome autoplay loop
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;

    const attemptPlay = () => {
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // If iOS low power mode or browser policy pauses it, retry on user interaction
          const handleTouch = () => {
            video.play().catch(() => {});
            window.removeEventListener('touchstart', handleTouch);
          };
          window.addEventListener('touchstart', handleTouch, { once: true });
        });
      }
    };

    attemptPlay();
  }, []);

  useGSAP(
    () => {
      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;

      if (prefersReducedMotion) {
        return;
      }

      const tl = gsap.timeline();
      tl.fromTo(
        headlineRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
        0.1
      )
        .fromTo(
          subtextRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' },
          0.25
        )
        .fromTo(
          ctaRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' },
          0.4
        );
    },
    { scope: containerRef }
  );

  return (
    <section ref={containerRef} className="relative w-full min-h-[85vh] flex items-center justify-center overflow-hidden border-b border-gold/30 bg-maroon text-ivory">
      {/* Background Video (iOS Safari & Mobile Autoplay Optimized) */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
          className="w-full h-full object-cover opacity-50 filter brightness-95 contrast-105 pointer-events-none"
        >
          <source src="/A_luxury_Indian_bridal_boutiqu.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-t from-maroon via-maroon/70 to-maroon/30 pointer-events-none" />
      </div>

      {/* Content Container */}
      <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-24 text-center space-y-6">
        
        {/* Heritage Crest Tag */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-[4px] bg-maroon/80 backdrop-blur-xs border border-gold/50 text-gold text-xs font-serif tracking-widest uppercase shadow-md">
          <span>Est. 1994</span>
          <span>•</span>
          <span>New Delhi Atelier</span>
        </div>

        {/* Playfair Headline */}
        <h1
          ref={headlineRef}
          className="font-serif text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-ivory leading-[1.1] drop-shadow-sm"
        >
          Timeless Elegance, <br className="hidden sm:block" />
          Handcrafted for You
        </h1>

        {/* Subtext */}
        <p
          ref={subtextRef}
          className="mx-auto max-w-xl text-sm sm:text-base text-ivory/90 font-sans font-light leading-relaxed tracking-wide drop-shadow-xs"
        >
          Immerse yourself in authentic royal zardozi embroidery, rich Banarasi silks, and bespoke bridal lehengas crafted by India’s finest master artisans.
        </p>

        {/* Gold-outline CTA button */}
        <div ref={ctaRef} className="pt-4 flex justify-center items-center gap-4">
          <Link href="/collection">
            <Button variant="gold-outline" size="lg" className="border-gold text-ivory hover:bg-gold hover:text-maroon shadow-sm">
              Shop Collection
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
