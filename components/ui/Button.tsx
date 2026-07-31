'use client';

import React from 'react';
import { cn } from '@/lib/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'ghost' | 'gold-outline';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  children: React.ReactNode;
}

export default function Button({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className = '',
  children,
  disabled,
  ...props
}: ButtonProps) {
  const baseStyles =
    'inline-flex items-center justify-center font-sans font-medium uppercase tracking-wider transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-maroon/40 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer text-xs rounded-[4px]';

  const variants = {
    primary:
      'bg-maroon text-ivory hover:bg-[#520b14] active:bg-[#3d080f] border border-maroon',
    outline:
      'bg-transparent text-maroon border border-maroon hover:bg-maroon hover:text-ivory',
    'gold-outline':
      'bg-transparent text-charcoal border border-gold hover:border-maroon hover:text-maroon hover:bg-gold/10',
    ghost:
      'bg-transparent text-charcoal hover:text-maroon hover:bg-gold/10 border border-transparent',
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-[11px] tracking-wider',
    md: 'px-5 py-2.5 text-xs tracking-widest',
    lg: 'px-7 py-3.5 text-sm tracking-widest',
  };

  return (
    <button
      className={cn(
        baseStyles,
        variants[variant],
        sizes[size],
        fullWidth ? 'w-full' : '',
        className
      )}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
}
