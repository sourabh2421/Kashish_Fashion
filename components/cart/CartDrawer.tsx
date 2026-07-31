'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { useCartStore } from '@/lib/store/cartStore';
import CartLineItem from './CartLineItem';
import CartEmptyState from './CartEmptyState';
import Button from '@/components/ui/Button';
import { formatPrice } from '@/lib/utils';

export default function CartDrawer() {
  const { items, isDrawerOpen, closeDrawer, subtotal } = useCartStore();

  // Prevent background scrolling when drawer is open
  useEffect(() => {
    if (isDrawerOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isDrawerOpen]);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isDrawerOpen) {
        closeDrawer();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isDrawerOpen, closeDrawer]);

  const totalItemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className={`fixed inset-0 z-50 transition-all duration-300 ${isDrawerOpen ? 'visible pointer-events-auto' : 'invisible pointer-events-none'}`}>
      {/* Backdrop */}
      <div
        onClick={closeDrawer}
        className={`fixed inset-0 bg-charcoal/60 backdrop-blur-sm transition-opacity duration-300 ${
          isDrawerOpen ? 'opacity-100' : 'opacity-0'
        }`}
        aria-hidden="true"
      />

      {/* Slide-over Drawer Container */}
      <aside
        className={`fixed top-0 right-0 bottom-0 z-50 w-full max-w-md bg-ivory shadow-2xl flex flex-col justify-between border-l border-gold/40 transition-transform duration-300 ease-in-out ${
          isDrawerOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        aria-label="Shopping Bag Drawer"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-gold/30 bg-ivory">
          <div className="flex items-center gap-2">
            <h2 className="font-serif text-xl font-bold text-maroon">
              Your Bag
            </h2>
            {totalItemCount > 0 && (
              <span className="px-2 py-0.5 text-xs font-semibold bg-gold/20 text-maroon rounded-[4px] border border-gold/40">
                {totalItemCount} {totalItemCount === 1 ? 'item' : 'items'}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={closeDrawer}
            className="p-1.5 text-charcoal/70 hover:text-maroon hover:bg-gold/10 rounded-[4px] transition-colors cursor-pointer"
            aria-label="Close bag drawer"
          >
            <svg className="w-6 h-6 stroke-current" fill="none" viewBox="0 0 24 24" strokeWidth="1.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <CartEmptyState />
          ) : (
            <div className="divide-y divide-gold/20">
              {items.map((item) => (
                <CartLineItem key={`${item.id}-${item.size}`} item={item} />
              ))}
            </div>
          )}
        </div>

        {/* Footer Summary & Single Primary Action: Proceed to Checkout */}
        {items.length > 0 && (
          <div className="border-t border-gold/30 px-6 py-5 bg-[#F8F2E6]">
            <div className="flex justify-between items-baseline mb-2">
              <span className="text-sm font-sans uppercase tracking-wider text-charcoal/80">
                Subtotal
              </span>
              <span className="font-serif text-xl font-bold text-maroon">
                {formatPrice(subtotal())}
              </span>
            </div>

            <p className="text-[11px] text-charcoal/60 mb-4">
              Taxes and shipping calculated at checkout. Complimentary shipping across India.
            </p>

            <Link href="/checkout" onClick={closeDrawer} className="block w-full">
              <Button variant="primary" size="lg" fullWidth>
                Proceed to Checkout
              </Button>
            </Link>
          </div>
        )}
      </aside>
    </div>
  );
}
