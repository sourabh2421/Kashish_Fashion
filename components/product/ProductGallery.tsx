'use client';

import React, { useState, useRef } from 'react';
import PlaceholderImage from '@/components/ui/PlaceholderImage';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

interface ProductGalleryProps {
  images: string[];
  productName: string;
}

export default function ProductGallery({
  images,
  productName,
}: ProductGalleryProps) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const mainImageRef = useRef<HTMLDivElement>(null);

  const handleThumbnailClick = (index: number) => {
    if (index === activeImageIndex) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion || !mainImageRef.current) {
      setActiveImageIndex(index);
      return;
    }

    // Quick crossfade ~200ms
    gsap.to(mainImageRef.current, {
      opacity: 0,
      duration: 0.1,
      onComplete: () => {
        setActiveImageIndex(index);
        if (mainImageRef.current) {
          gsap.to(mainImageRef.current, {
            opacity: 1,
            duration: 0.15,
            ease: 'power1.out',
          });
        }
      },
    });
  };

  const imageList = images.length > 0 ? images : ['/placeholder.jpg'];

  return (
    <div className="flex flex-col-reverse lg:flex-row gap-4">
      {/* Thumbnail Nav */}
      {imageList.length > 1 && (
        <div className="flex lg:flex-col gap-3 overflow-x-auto no-scrollbar py-1 lg:w-24 flex-shrink-0">
          {imageList.map((img, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => handleThumbnailClick(idx)}
              className={`relative w-20 lg:w-full flex-shrink-0 rounded-[4px] border-2 overflow-hidden transition-all duration-200 cursor-pointer ${
                activeImageIndex === idx
                  ? 'border-maroon ring-1 ring-gold'
                  : 'border-gold/30 opacity-70 hover:opacity-100 hover:border-gold'
              }`}
              aria-label={`View image ${idx + 1}`}
            >
              <PlaceholderImage
                src={img}
                alt={`${productName} thumbnail ${idx + 1}`}
                aspectRatio="3/4"
              />
            </button>
          ))}
        </div>
      )}

      {/* Main Image Display */}
      <div ref={mainImageRef} className="flex-1 overflow-hidden rounded-[4px] border border-gold/30 shadow-sm">
        <PlaceholderImage
          src={imageList[activeImageIndex]}
          alt={productName}
          aspectRatio="3/4"
          priority
        />
      </div>
    </div>
  );
}
