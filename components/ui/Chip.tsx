'use client';

import React from 'react';
import { cn } from '@/lib/utils';

interface ChipProps {
  label: string;
  selected?: boolean;
  disabled?: boolean;
  onClick?: () => void;
  className?: string;
}

export default function Chip({
  label,
  selected = false,
  disabled = false,
  onClick,
  className = '',
}: ChipProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={cn(
        'px-3 py-1 text-xs font-medium tracking-wide uppercase transition-all duration-150 rounded-[4px] border border-gold/40 cursor-pointer',
        selected
          ? 'bg-maroon text-ivory border-maroon'
          : 'bg-ivory text-charcoal hover:border-gold hover:text-maroon',
        disabled && 'opacity-40 cursor-not-allowed border-gray-300 bg-gray-100 text-gray-400',
        className
      )}
    >
      {label}
    </button>
  );
}
