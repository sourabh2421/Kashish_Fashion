'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import PlaceholderImage from '@/components/ui/PlaceholderImage';
import PriceBlock from './PriceBlock';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import { Product } from '@/lib/data/products';
import { useCartStore } from '@/lib/store/cartStore';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [selectedSize, setSelectedSize] = useState<string>(product.sizes[0] || 'M');
  const { addItem, openDrawer } = useCartStore();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (!product.inStock) return;

    addItem({
      id: product.id,
      slug: product.slug,
      name: product.name,
      image: product.image,
      size: selectedSize,
      quantity: 1,
      price: product.price,
      mrp: product.mrp,
    });

    openDrawer();
  };

  const toggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsWishlisted(!isWishlisted);
  };

  return (
    <div className="product-card group flex flex-col justify-between bg-ivory rounded-[4px] border border-gold/30 hover:border-gold/80 transition-all duration-300 overflow-hidden shadow-xs hover:shadow-md">
      <div>
        {/* Image Container with 3:4 aspect ratio */}
        <div className="relative w-full overflow-hidden">
          <Link href={`/product/${product.slug}`} className="block">
            <div className={product.inStock ? '' : 'filter grayscale opacity-75'}>
              <PlaceholderImage
                src={product.image}
                alt={product.name}
                aspectRatio="3/4"
              />
            </div>
          </Link>

          {/* Badges Overlay */}
          <div className="absolute top-2.5 left-2.5 z-10 flex flex-col gap-1">
            {!product.inStock ? (
              <Badge variant="soldout">Sold Out</Badge>
            ) : product.isNewArrival ? (
              <Badge variant="maroon">New Arrival</Badge>
            ) : null}
          </div>

          {/* Wishlist Heart Icon */}
          <button
            type="button"
            onClick={toggleWishlist}
            className="absolute top-2.5 right-2.5 z-10 p-2 rounded-[4px] bg-ivory/80 backdrop-blur-xs text-maroon hover:bg-ivory transition-all shadow-sm"
            aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          >
            <svg
              className={`w-4 h-4 transition-colors ${
                isWishlisted ? 'fill-maroon stroke-maroon' : 'stroke-maroon fill-none'
              }`}
              viewBox="0 0 24 24"
              strokeWidth="1.5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
              />
            </svg>
          </button>
        </div>

        {/* Product Details */}
        <div className="p-4 space-y-2">
          {/* Category */}
          <div className="text-[10px] uppercase tracking-widest text-gold font-sans font-semibold">
            {product.category.replace('-', ' ')}
          </div>

          {/* Product Title */}
          <Link href={`/product/${product.slug}`} className="block">
            <h3 className="font-serif text-sm font-semibold text-charcoal group-hover:text-maroon transition-colors line-clamp-1">
              {product.name}
            </h3>
          </Link>

          {/* Rating */}
          <div className="flex items-center gap-1 text-[11px] text-charcoal/70">
            <span className="text-gold font-bold">★ {product.rating}</span>
            <span>({product.reviewCount})</span>
          </div>

          {/* Price Block */}
          <PriceBlock price={product.price} mrp={product.mrp} size="sm" />

          {/* Available Sizes preview */}
          {product.inStock && (
            <div className="pt-1 flex items-center gap-1 flex-wrap">
              <span className="text-[10px] uppercase text-charcoal/50 mr-1">Sizes:</span>
              {product.sizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    setSelectedSize(size);
                  }}
                  className={`px-1.5 py-0.5 text-[9px] rounded-[4px] border transition-colors ${
                    selectedSize === size
                      ? 'bg-maroon text-ivory border-maroon'
                      : 'border-gold/30 text-charcoal/80 hover:border-gold'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Action CTA */}
      <div className="px-4 pb-4 pt-1">
        <Button
          variant={product.inStock ? 'primary' : 'ghost'}
          size="sm"
          fullWidth
          disabled={!product.inStock}
          onClick={handleAddToCart}
        >
          {product.inStock ? 'Add to Cart' : 'Sold Out'}
        </Button>
      </div>
    </div>
  );
}
