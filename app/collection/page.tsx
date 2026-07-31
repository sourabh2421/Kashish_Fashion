'use client';

import React, { useState, useMemo, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { products, categories, Product } from '@/lib/data/products';
import ProductCard from '@/components/product/ProductCard';
import Chip from '@/components/ui/Chip';
import PlaceholderImage from '@/components/ui/PlaceholderImage';

const categoryBanners: Record<string, { image: string; tag: string }> = {
  all: {
    image: '/products/Gemini_Generated_Image_6i1sbh6i1sbh6i1s.png',
    tag: 'Full Atelier Catalog',
  },
  bridal: {
    image: '/categories/bridal.jpg',
    tag: 'Royal Zardozi & Heritage Velvet Lehengas',
  },
  'party-wear': {
    image: '/categories/party-wear.jpg',
    tag: 'Glamorous Champagne Sequins & Mirrorwork',
  },
  festive: {
    image: '/categories/festive.jpg',
    tag: 'Emerald Silk Anarkalis & Ivory Pearl Ghararas',
  },
  sarees: {
    image: '/categories/sarees.jpg',
    tag: 'Handwoven Banarasi Silk & Gold Metallic Tissue',
  },
};

function CollectionContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  // Direct synchronization with URL query parameter
  const activeCategory = searchParams.get('category') || 'all';
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'rating'>('featured');

  const filteredProducts = useMemo(() => {
    let list = [...products];

    if (activeCategory !== 'all') {
      list = list.filter((p) => p.category === activeCategory);
    }

    if (sortBy === 'price-asc') {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      list.sort((a, b) => b.rating - a.rating);
    }

    return list;
  }, [activeCategory, sortBy]);

  const activeCategoryObj = categories.find((c) => c.slug === activeCategory) || categories[0];
  const bannerData = categoryBanners[activeCategory] || categoryBanners.all;

  const handleCategorySelect = (slug: string) => {
    if (slug === 'all') {
      router.push('/collection');
    } else {
      router.push(`/collection?category=${slug}`);
    }
  };

  return (
    <div className="py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
      {/* Category Hero Banner (Distinct for each category) */}
      <div className="relative w-full min-h-[220px] sm:min-h-[280px] rounded-[4px] border border-gold/40 overflow-hidden bg-maroon text-ivory flex items-center justify-center p-8 text-center shadow-md">
        <div className="absolute inset-0 z-0 opacity-40">
          <PlaceholderImage
            src={bannerData.image}
            alt={activeCategoryObj.name}
            aspectRatio="auto"
            objectPosition="top"
            className="w-full h-full"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-maroon via-maroon/75 to-maroon/40 z-0" />

        <div className="relative z-10 space-y-3 max-w-2xl">
          <span className="inline-block px-3 py-0.5 rounded-[4px] bg-ivory/10 border border-gold/40 text-gold text-[10px] sm:text-xs font-serif uppercase tracking-widest">
            {bannerData.tag}
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-ivory tracking-tight">
            {activeCategoryObj.name}
          </h1>
          <p className="text-xs sm:text-sm text-ivory/80 font-sans max-w-xl mx-auto">
            {activeCategoryObj.description}
          </p>
          <div className="inline-block px-3 py-1 bg-gold/20 text-gold border border-gold/40 text-[11px] rounded-[4px] font-sans font-semibold uppercase tracking-wider mt-2">
            Showing {filteredProducts.length} Couture Designs
          </div>
        </div>
      </div>

      {/* Category Tabs & Sort Bar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 pb-6 border-b border-gold/30">
        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2 justify-center md:justify-start">
          {categories.map((cat) => (
            <Chip
              key={cat.id}
              label={cat.name}
              selected={activeCategory === cat.slug}
              onClick={() => handleCategorySelect(cat.slug)}
            />
          ))}
        </div>

        {/* Sort Dropdown */}
        <div className="flex items-center gap-2 self-end md:self-auto">
          <label htmlFor="sort-select" className="text-xs uppercase tracking-wider text-charcoal/70 font-sans">
            Sort By:
          </label>
          <select
            id="sort-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="px-3 py-1.5 text-xs font-sans text-charcoal bg-ivory border border-gold/40 rounded-[4px] focus:outline-none focus:border-maroon"
          >
            <option value="featured">Featured Couture</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Highest Rated</option>
          </select>
        </div>
      </div>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="py-20 text-center space-y-3">
          <h3 className="font-serif text-2xl text-maroon">No products found</h3>
          <p className="text-xs text-charcoal/60">Try selecting a different category filter.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function CollectionPage() {
  return (
    <Suspense
      fallback={
        <div className="py-20 text-center font-serif text-maroon">
          Loading Couture Collection...
        </div>
      }
    >
      <CollectionContent />
    </Suspense>
  );
}
