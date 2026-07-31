'use client';

import React, { useRef } from 'react';
import ProductCard from './ProductCard';
import { Product } from '@/lib/data/products';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

interface RecommendationCarouselProps {
  products: Product[];
  title?: string;
}

export default function RecommendationCarousel({
  products,
  title = 'You May Also Like',
}: RecommendationCarouselProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!containerRef.current) return;
      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;
      if (prefersReducedMotion) return;

      const cards = containerRef.current.querySelectorAll('.carousel-card');
      gsap.fromTo(
        cards,
        { opacity: 0, y: 15 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.08,
          ease: 'power2.out',
        }
      );
    },
    { dependencies: [products], scope: containerRef }
  );

  if (products.length === 0) return null;

  return (
    <section className="py-12 border-t border-gold/30">
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-serif text-2xl font-bold text-maroon">
          {title}
        </h2>
        <div className="h-[1px] flex-1 bg-gold/30 ml-6 hidden sm:block" />
      </div>

      {/* Native Horizontal Scroll Container (No Scroll-Jacking) */}
      <div
        ref={containerRef}
        className="flex gap-4 sm:gap-6 overflow-x-auto pb-4 pt-1 no-scrollbar snap-x snap-mandatory"
      >
        {products.map((product) => (
          <div
            key={product.id}
            className="carousel-card w-[240px] sm:w-[280px] flex-shrink-0 snap-start"
          >
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </section>
  );
}
