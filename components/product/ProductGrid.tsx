'use client';

import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ProductCard from './ProductCard';
import { Product } from '@/lib/data/products';

gsap.registerPlugin(ScrollTrigger);

interface ProductGridProps {
  products: Product[];
  cols?: 3 | 4;
}

export default function ProductGrid({ products, cols = 4 }: ProductGridProps) {
  const gridRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!gridRef.current) return;

      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;

      if (prefersReducedMotion) {
        return;
      }

      const cards = gridRef.current.querySelectorAll('.product-card');
      if (cards.length === 0) return;

      gsap.set(cards, { opacity: 0, y: 30 });

      ScrollTrigger.batch(cards, {
        start: 'top 85%',
        onEnter: (batch) => {
          gsap.to(batch, {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.1,
            ease: 'power2.out',
            overwrite: 'auto',
          });
        },
      });
    },
    { dependencies: [products], scope: gridRef }
  );

  const gridColClasses = {
    3: 'grid-cols-2 md:grid-cols-3 lg:grid-cols-3',
    4: 'grid-cols-2 md:grid-cols-3 lg:grid-cols-4',
  };

  return (
    <div
      ref={gridRef}
      className={`grid ${gridColClasses[cols]} gap-4 sm:gap-6 lg:gap-8`}
    >
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
