'use client';

import React, { useState, use } from 'react';
import Link from 'next/link';
import { useRouter, notFound } from 'next/navigation';
import { products, Product } from '@/lib/data/products';
import ProductGallery from '@/components/product/ProductGallery';
import PriceBlock from '@/components/product/PriceBlock';
import SizeSelector from '@/components/product/SizeSelector';
import QuantityStepper from '@/components/product/QuantityStepper';
import Accordion, { AccordionItem } from '@/components/product/Accordion';
import RecommendationCarousel from '@/components/product/RecommendationCarousel';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import { useCartStore } from '@/lib/store/cartStore';

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const resolvedParams = use(params);
  const router = useRouter();
  const product = products.find((p) => p.slug === resolvedParams.slug);

  if (!product) {
    notFound();
  }

  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [sizeError, setSizeError] = useState(false);

  const { addItem, openDrawer } = useCartStore();

  const handleAddToCart = () => {
    if (!product.inStock) return;
    if (!selectedSize) {
      setSizeError(true);
      return;
    }

    setSizeError(false);
    addItem({
      id: product.id,
      slug: product.slug,
      name: product.name,
      image: product.image,
      size: selectedSize,
      quantity,
      price: product.price,
      mrp: product.mrp,
    });

    openDrawer();
  };

  const handleBuyNow = () => {
    if (!product.inStock) return;
    if (!selectedSize) {
      setSizeError(true);
      return;
    }

    setSizeError(false);
    addItem({
      id: product.id,
      slug: product.slug,
      name: product.name,
      image: product.image,
      size: selectedSize,
      quantity,
      price: product.price,
      mrp: product.mrp,
    });

    router.push('/checkout');
  };

  const accordionItems: AccordionItem[] = [
    {
      id: 'desc',
      title: 'Product Description',
      content: <p>{product.description}</p>,
    },
    {
      id: 'fabric',
      title: 'Fabric & Care',
      content: <p>{product.fabricCare}</p>,
    },
    {
      id: 'shipping',
      title: 'Delivery & Returns',
      content: <p>{product.deliveryReturns}</p>,
    },
  ];

  const recommendations = products.filter((p) => p.slug !== product.slug).slice(0, 5);

  return (
    <div className="py-8 sm:py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12">
      {/* Breadcrumb Navigation */}
      <nav className="flex items-center space-x-2 text-xs font-sans text-charcoal/60">
        <Link href="/" className="hover:text-maroon">Home</Link>
        <span>/</span>
        <Link href="/collection" className="hover:text-maroon">Collection</Link>
        <span>/</span>
        <Link href={`/collection?category=${product.category}`} className="capitalize hover:text-maroon">
          {product.category.replace('-', ' ')}
        </Link>
        <span>/</span>
        <span className="text-maroon font-medium truncate max-w-[150px]">{product.name}</span>
      </nav>

      {/* Main Grid: Gallery + Product Info */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left Column: Image Gallery (7 cols) */}
        <div className="lg:col-span-7">
          <ProductGallery
            images={product.gallery || [product.image]}
            productName={product.name}
          />
        </div>

        {/* Right Column: Buying Details & Actions (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs uppercase tracking-widest text-gold font-sans font-semibold">
                {product.category.replace('-', ' ')}
              </span>
              {!product.inStock && (
                <Badge variant="soldout">Sold Out</Badge>
              )}
            </div>

            <h1 className="font-serif text-2xl sm:text-3xl font-bold text-maroon leading-tight">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="mt-2 flex items-center gap-2 text-xs text-charcoal/70">
              <div className="flex text-gold">
                {'★'.repeat(Math.floor(product.rating))}
              </div>
              <span className="font-medium text-charcoal">{product.rating}</span>
              <span>•</span>
              <span className="underline">{product.reviewCount} Reviews</span>
            </div>
          </div>

          {/* Price Block */}
          <PriceBlock price={product.price} mrp={product.mrp} size="lg" />

          <div className="h-[1px] w-full bg-gold/30" />

          {/* Size Selector */}
          <div className="space-y-1">
            <SizeSelector
              sizes={product.sizes}
              selectedSize={selectedSize}
              onSelectSize={(size) => {
                setSelectedSize(size);
                setSizeError(false);
              }}
              disabled={!product.inStock}
            />
            {sizeError && (
              <p className="text-xs text-red-600 font-sans mt-1">
                Please select a size before adding to bag.
              </p>
            )}
          </div>

          {/* Quantity Stepper */}
          {product.inStock && (
            <div className="space-y-2">
              <label className="block text-xs font-sans uppercase tracking-wider text-charcoal">
                Quantity
              </label>
              <QuantityStepper
                quantity={quantity}
                onDecrease={() => setQuantity(Math.max(1, quantity - 1))}
                onIncrease={() => setQuantity(quantity + 1)}
              />
            </div>
          )}

          {/* Dual Action CTAs */}
          <div className="space-y-3 pt-2">
            <Button
              variant={product.inStock ? 'primary' : 'ghost'}
              size="lg"
              fullWidth
              disabled={!product.inStock}
              onClick={handleAddToCart}
            >
              {product.inStock ? 'Add to Cart' : 'Sold Out'}
            </Button>

            {product.inStock && (
              <Button
                variant="gold-outline"
                size="lg"
                fullWidth
                onClick={handleBuyNow}
              >
                Buy Now
              </Button>
            )}
          </div>

          {/* Accordions */}
          <Accordion items={accordionItems} defaultOpenId="desc" />
        </div>
      </div>

      {/* Recommendation Carousel */}
      <RecommendationCarousel products={recommendations} title="You May Also Like" />
    </div>
  );
}
