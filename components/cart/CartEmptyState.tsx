'use client';

import React from 'react';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import { useCartStore } from '@/lib/store/cartStore';

export default function CartEmptyState() {
  const { closeDrawer } = useCartStore();

  return (
    <div className="flex flex-col items-center justify-center py-16 px-6 text-center">
      {/* Outline shopping-bag icon */}
      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-[4px] border border-gold/40 bg-ivory text-gold">
        <svg
          className="h-8 w-8 stroke-gold"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
        </svg>
      </div>

      <h3 className="font-serif text-2xl font-semibold text-maroon mb-2">
        Your bag is empty
      </h3>
      <p className="text-sm text-charcoal/70 max-w-xs mb-8">
        Discover timeless Indian bridal & haute couture, handcrafted for your memorable moments.
      </p>

      <Link href="/collection" onClick={closeDrawer}>
        <Button variant="primary" size="md">
          Continue Shopping
        </Button>
      </Link>
    </div>
  );
}
