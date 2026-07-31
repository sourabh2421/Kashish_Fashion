'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import PlaceholderImage from '@/components/ui/PlaceholderImage';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const categoryTilesData = [
  {
    title: 'Bridal Couture',
    slug: 'bridal',
    subtitle: 'Royal Zardozi & Heritage Velvet',
    image: '/categories/bridal.jpg',
  },
  {
    title: 'Party Wear',
    slug: 'party-wear',
    subtitle: 'Glamorous Sequins & Mirror Work',
    image: '/categories/party-wear.jpg',
  },
  {
    title: 'Festive Wear',
    slug: 'festive',
    subtitle: 'Rich Silk Shararas & Kalidars',
    image: '/categories/festive.jpg',
  },
  {
    title: 'Heritage Sarees',
    slug: 'sarees',
    subtitle: 'Metallic Tissue & Banarasi Drapes',
    image: '/categories/sarees.jpg',
  },
];

export default function CategoryTiles() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!containerRef.current) return;
      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;

      if (prefersReducedMotion) return;

      const tiles = containerRef.current.querySelectorAll('.category-tile');
      if (tiles.length === 0) return;

      gsap.fromTo(
        tiles,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.1,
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
    <section ref={containerRef} className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
        <span className="text-xs uppercase tracking-widest text-gold font-sans font-semibold">
          Curated Atelier Categories
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-maroon">
          Explore Couture by Craft
        </h2>
        <div className="w-12 h-[2px] bg-gold mx-auto mt-3" />
      </div>

      {/* Grid Tiles */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {categoryTilesData.map((tile) => (
          <Link
            key={tile.slug}
            href={`/collection?category=${tile.slug}`}
            className="category-tile group relative rounded-[4px] border border-gold/40 overflow-hidden bg-ivory shadow-sm hover:shadow-md transition-all duration-300"
          >
            <div className="relative aspect-[3/4] w-full overflow-hidden">
              <PlaceholderImage
                src={tile.image}
                alt={tile.title}
                aspectRatio="3/4"
              />
              {/* Gradient Overlay for Text Visibility */}
              <div className="absolute inset-0 bg-gradient-to-t from-maroon/90 via-maroon/30 to-transparent transition-opacity group-hover:from-maroon/95" />
            </div>

            {/* Content Text Overlay */}
            <div className="absolute bottom-0 inset-x-0 p-6 text-ivory flex flex-col justify-end space-y-1">
              <span className="text-[10px] uppercase tracking-widest text-gold font-sans font-medium">
                Collection
              </span>
              <h3 className="font-serif text-xl font-bold text-ivory group-hover:text-gold transition-colors">
                {tile.title}
              </h3>
              <p className="text-xs text-ivory/80 line-clamp-1 font-light">
                {tile.subtitle}
              </p>
              
              <div className="pt-2 flex items-center gap-1 text-xs text-gold font-medium uppercase tracking-wider group-hover:translate-x-1 transition-transform">
                <span>Explore</span>
                <svg className="w-3.5 h-3.5 stroke-gold" fill="none" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
