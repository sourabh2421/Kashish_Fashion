'use client';

import React from 'react';
import { cn } from '@/lib/utils';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'maroon' | 'gold' | 'charcoal' | 'soldout';
  className?: string;
}

export default function Badge({
  children,
  variant = 'maroon',
  className = '',
}: BadgeProps) {
  const variants = {
    maroon: 'bg-maroon text-ivory border-maroon',
    gold: 'bg-ivory text-maroon border-gold',
    charcoal: 'bg-charcoal text-ivory border-charcoal',
    soldout: 'bg-gray-800 text-gray-200 border-gray-700',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center px-2 py-0.5 text-[10px] font-medium tracking-widest uppercase rounded-[4px] border',
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
