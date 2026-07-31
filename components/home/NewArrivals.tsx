'use client';

import React from 'react';
import Link from 'next/link';
import ProductGrid from '@/components/product/ProductGrid';
import Button from '@/components/ui/Button';
import { products } from '@/lib/data/products';

export default function NewArrivals() {
  const newArrivalProducts = products.filter((p) => p.isNewArrival).slice(0, 4);

  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-gold/30">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
        <div>
          <span className="text-xs uppercase tracking-widest text-gold font-sans font-semibold">
            Fresh from the Atelier
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-maroon mt-1">
            New Arrivals
          </h2>
        </div>

        <Link href="/collection">
          <Button variant="outline" size="md">
            View All Arrivals
          </Button>
        </Link>
      </div>

      <ProductGrid products={newArrivalProducts} cols={4} />
    </section>
  );
}
