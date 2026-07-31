'use client';

import React from 'react';

interface QuantityStepperProps {
  quantity: number;
  onDecrease: () => void;
  onIncrease: () => void;
  min?: number;
  max?: number;
  size?: 'sm' | 'md';
}

export default function QuantityStepper({
  quantity,
  onDecrease,
  onIncrease,
  min = 1,
  max = 10,
  size = 'md',
}: QuantityStepperProps) {
  const isSm = size === 'sm';

  return (
    <div
      className={`inline-flex items-center rounded-[4px] border border-gold/40 bg-ivory ${
        isSm ? 'h-7' : 'h-9'
      }`}
    >
      <button
        type="button"
        onClick={onDecrease}
        disabled={quantity <= min}
        className={`flex items-center justify-center font-bold text-charcoal hover:bg-gold/20 hover:text-maroon disabled:opacity-30 disabled:hover:bg-transparent ${
          isSm ? 'w-6 h-7 text-xs' : 'w-8 h-9 text-sm'
        }`}
        aria-label="Decrease quantity"
      >
        −
      </button>
      <span
        className={`font-sans font-medium text-center text-charcoal ${
          isSm ? 'w-6 text-xs' : 'w-8 text-sm'
        }`}
      >
        {quantity}
      </span>
      <button
        type="button"
        onClick={onIncrease}
        disabled={quantity >= max}
        className={`flex items-center justify-center font-bold text-charcoal hover:bg-gold/20 hover:text-maroon disabled:opacity-30 disabled:hover:bg-transparent ${
          isSm ? 'w-6 h-7 text-xs' : 'w-8 h-9 text-sm'
        }`}
        aria-label="Increase quantity"
      >
        +
      </button>
    </div>
  );
}
