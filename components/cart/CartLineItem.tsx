'use client';

import React from 'react';
import Link from 'next/link';
import PlaceholderImage from '@/components/ui/PlaceholderImage';
import QuantityStepper from '@/components/product/QuantityStepper';
import { useCartStore, CartItem } from '@/lib/store/cartStore';
import { formatPrice } from '@/lib/utils';

interface CartLineItemProps {
  item: CartItem;
}

export default function CartLineItem({ item }: CartLineItemProps) {
  const { removeItem, updateQuantity, closeDrawer } = useCartStore();

  return (
    <div className="flex gap-4 py-4 border-b border-gold/20 last:border-b-0">
      {/* Thumbnail */}
      <Link
        href={`/product/${item.slug}`}
        onClick={closeDrawer}
        className="relative w-20 flex-shrink-0"
      >
        <PlaceholderImage
          src={item.image}
          alt={item.name}
          aspectRatio="3/4"
          className="rounded-[4px]"
        />
      </Link>

      {/* Item info */}
      <div className="flex flex-1 flex-col justify-between">
        <div>
          <div className="flex items-start justify-between gap-2">
            <Link
              href={`/product/${item.slug}`}
              onClick={closeDrawer}
              className="font-serif text-sm font-semibold text-charcoal hover:text-maroon transition-colors line-clamp-1"
            >
              {item.name}
            </Link>

            {/* Remove icon button */}
            <button
              type="button"
              onClick={() => removeItem(item.id, item.size)}
              className="text-charcoal/40 hover:text-maroon transition-colors p-1"
              aria-label={`Remove ${item.name} from bag`}
            >
              <svg className="w-4 h-4 stroke-current" fill="none" viewBox="0 0 24 24" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="mt-1 flex items-center gap-2">
            <span className="inline-block px-1.5 py-0.5 text-[10px] uppercase tracking-wider bg-gold/10 border border-gold/30 text-charcoal rounded-[4px]">
              Size: {item.size}
            </span>
          </div>
        </div>

        {/* Stepper & Price */}
        <div className="mt-3 flex items-center justify-between">
          <QuantityStepper
            quantity={item.quantity}
            size="sm"
            onDecrease={() => updateQuantity(item.id, item.size, item.quantity - 1)}
            onIncrease={() => updateQuantity(item.id, item.size, item.quantity + 1)}
          />

          <div className="text-right">
            <div className="font-serif text-sm font-semibold text-maroon">
              {formatPrice(item.price * item.quantity)}
            </div>
            {item.mrp > item.price && (
              <div className="text-[11px] text-charcoal/50 line-through">
                {formatPrice(item.mrp * item.quantity)}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
