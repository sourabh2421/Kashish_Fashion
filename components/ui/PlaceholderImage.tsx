'use client';

import React, { useState } from 'react';
import Image from 'next/image';

interface PlaceholderImageProps {
  src?: string;
  alt: string;
  className?: string;
  aspectRatio?: '3/4' | '1/1' | '16/9' | 'auto';
  priority?: boolean;
  objectPosition?: 'top' | 'center' | 'bottom';
  objectFit?: 'cover' | 'contain';
}

export default function PlaceholderImage({
  src,
  alt,
  className = '',
  aspectRatio = '3/4',
  priority = false,
  objectPosition = 'top',
  objectFit = 'cover',
}: PlaceholderImageProps) {
  const [imageError, setImageError] = useState(false);

  const aspectClasses = {
    '3/4': 'aspect-[3/4]',
    '1/1': 'aspect-square',
    '16/9': 'aspect-video',
    auto: '',
  };

  const posClasses = {
    top: 'object-top',
    center: 'object-center',
    bottom: 'object-bottom',
  };

  const fitClasses = {
    cover: 'object-cover',
    contain: 'object-contain',
  };

  const showPlaceholder = !src || imageError;

  return (
    <div
      className={`relative w-full overflow-hidden border border-gold/30 bg-gradient-to-br from-ivory via-[#f5ebd9] to-[#ebdcbfa0] ${
        aspectClasses[aspectRatio]
      } ${className}`}
    >
      {!showPlaceholder ? (
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className={`${fitClasses[objectFit]} ${posClasses[objectPosition]} transition-transform duration-500 hover:scale-105`}
          onError={() => setImageError(true)}
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center">
          {/* Subtle geometric pattern overlay */}
          <div className="absolute inset-0 opacity-[0.04] bg-[radial-gradient(#6B0F1A_1px,transparent_1px)] [background-size:16px_16px]" />
          
          {/* Luxury Crown / Lotus Line Icon in Gold */}
          <div className="relative z-10 mb-3 flex h-12 w-12 items-center justify-center rounded border border-gold/40 bg-ivory/80 text-gold shadow-sm">
            <svg
              className="h-6 w-6 stroke-gold"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 4l3 5 4-2-2 9H7L5 7l4 2 3-5z" />
              <path d="M12 18v2m-4-1h8" />
            </svg>
          </div>
          
          <span className="relative z-10 font-serif text-xs uppercase tracking-widest text-maroon/80">
            Kashish Couture
          </span>
          <span className="relative z-10 mt-1 line-clamp-1 max-w-[80%] text-[10px] text-charcoal/60">
            {alt}
          </span>
        </div>
      )}
    </div>
  );
}
