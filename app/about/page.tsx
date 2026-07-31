'use client';

import React from 'react';
import Link from 'next/link';
import PlaceholderImage from '@/components/ui/PlaceholderImage';
import Button from '@/components/ui/Button';

export default function AboutPage() {
  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-16">
      {/* Hero Header */}
      <div className="relative w-full min-h-[300px] rounded-[4px] border border-gold/40 overflow-hidden bg-maroon text-ivory flex items-center justify-center p-8 text-center shadow-lg">
        <div className="absolute inset-0 z-0 opacity-40">
          <PlaceholderImage
            src="/products/Gemini_Generated_Image_6i1sbh6i1sbh6i1s.png"
            alt="Kashish Heritage Atelier"
            aspectRatio="auto"
            objectPosition="top"
            className="w-full h-full"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-maroon via-maroon/80 to-maroon/40 z-0" />

        <div className="relative z-10 space-y-3 max-w-3xl">
          <span className="inline-block px-3 py-1 rounded-[4px] bg-ivory/10 border border-gold/40 text-gold text-xs font-serif uppercase tracking-widest">
            Est. 1994 • Defense Colony, New Delhi
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl font-bold text-ivory tracking-tight">
            The Heritage of Kashish
          </h1>
          <p className="text-sm sm:text-base text-ivory/80 font-sans max-w-xl mx-auto leading-relaxed">
            Preserving 30 years of royal Indian handloom weaving, zardozi metallic embroidery, and bespoke bridal couture.
          </p>
        </div>
      </div>

      {/* Main Story & Artisan Gallery Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6 space-y-6">
          <span className="text-xs uppercase tracking-widest text-gold font-sans font-bold">
            The Master Craftsmanship
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-maroon">
            Crafted By Hand, Woven For Eternity
          </h2>
          <p className="text-xs sm:text-sm text-charcoal/80 font-sans leading-relaxed">
            At Kashish, every bridal lehenga, tissue saree, and festive anarkali requires up to 600 hours of intensive artisan labor. Our weavers in Varanasi and embroiderers in Lucknow preserve age-old techniques passed down through generations.
          </p>

          <div className="space-y-4 border-l-2 border-gold pl-4 text-xs font-sans text-charcoal/80">
            <p><strong>Royal Zardozi:</strong> Micro-coiled metallic gold and silver threads hand-stitched into thick velvet or raw silk.</p>
            <p><strong>Parsi Gara Embroidery:</strong> Intricate silk threadwork depicting flora, birds, and celestial motifs.</p>
            <p><strong>Kadwa Zari Weaving:</strong> Each motif individually hand-knitted into Varanasi tissue silk without floating threads.</p>
          </div>
        </div>

        <div className="lg:col-span-6 grid grid-cols-2 gap-4">
          <div className="rounded-[4px] border border-gold/40 overflow-hidden shadow-sm">
            <PlaceholderImage
              src="/products/Gemini_Generated_Image_h6e3qkh6e3qkh6e3.png"
              alt="Parsi Gara Embroidery Detail"
              aspectRatio="3/4"
              objectPosition="top"
            />
          </div>

          <div className="rounded-[4px] border border-gold/40 overflow-hidden shadow-sm pt-6">
            <PlaceholderImage
              src="/products/Gemini_Generated_Image_8dluah8dluah8dlu.png"
              alt="Lucknowi Pearl Detail"
              aspectRatio="3/4"
              objectPosition="top"
            />
          </div>
        </div>
      </div>

      {/* Call to Action Banner */}
      <div className="p-8 sm:p-12 bg-ivory border border-gold/40 rounded-[4px] text-center space-y-4 shadow-sm">
        <h3 className="font-serif text-2xl sm:text-3xl font-bold text-maroon">
          Experience Bespoke Bridal Consultations
        </h3>
        <p className="text-xs sm:text-sm text-charcoal/70 max-w-xl mx-auto font-sans">
          Schedule a private styling appointment with our flagship atelier in New Delhi or explore our digital collection.
        </p>
        <div className="pt-2">
          <Link href="/collection">
            <Button variant="primary" size="lg">
              Explore Atelier Collection
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
