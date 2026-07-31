'use client';

import React from 'react';
import { formatPrice } from '@/lib/utils';
import Badge from '@/components/ui/Badge';

interface PriceBlockProps {
  price: number;
  mrp: number;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export default function PriceBlock({
  price,
  mrp,
  size = 'md',
  className = '',
}: PriceBlockProps) {
  const discountPercent = Math.round(((mrp - price) / mrp) * 100);

  const priceSizes = {
    sm: 'text-sm font-semibold',
    md: 'text-base font-bold',
    lg: 'text-2xl font-bold',
  };

  const mrpSizes = {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-base',
  };

  return (
    <div className={`flex items-baseline gap-2 flex-wrap ${className}`}>
      <span className={`font-serif text-maroon ${priceSizes[size]}`}>
        {formatPrice(price)}
      </span>

      {mrp > price && (
        <>
          <span className={`font-sans text-charcoal/50 line-through ${mrpSizes[size]}`}>
            {formatPrice(mrp)}
          </span>
          {discountPercent > 0 && (
            <Badge variant="gold" className="ml-1 text-[9px]">
              {discountPercent}% OFF
            </Badge>
          )}
        </>
      )}
    </div>
  );
}
