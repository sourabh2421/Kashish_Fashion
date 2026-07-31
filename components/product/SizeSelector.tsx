'use client';

import React from 'react';
import Chip from '@/components/ui/Chip';

interface SizeSelectorProps {
  sizes: string[];
  selectedSize: string | null;
  onSelectSize: (size: string) => void;
  disabled?: boolean;
}

export default function SizeSelector({
  sizes,
  selectedSize,
  onSelectSize,
  disabled = false,
}: SizeSelectorProps) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-xs">
        <span className="font-sans font-medium uppercase tracking-wider text-charcoal">
          Select Size <span className="text-maroon">*</span>
        </span>
        <button
          type="button"
          className="text-[11px] font-sans text-gold hover:text-maroon underline tracking-wider"
          onClick={() => alert('Standard Royal Couture Sizing: XS (32"), S (34"), M (36"), L (38"), XL (40"). Made-to-measure custom fittings are available upon enquiry.')}
        >
          Size Guide
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {sizes.map((size) => (
          <Chip
            key={size}
            label={size}
            selected={selectedSize === size}
            disabled={disabled}
            onClick={() => onSelectSize(size)}
          />
        ))}
      </div>
    </div>
  );
}
