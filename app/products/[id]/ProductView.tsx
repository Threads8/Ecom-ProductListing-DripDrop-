'use client';
import React, { useState, useMemo, useCallback } from 'react';
import type { Product } from '@/app/lib/types';
import Image from 'next/image';
import Link from 'next/link';
import { ShieldCheck, Truck, RotateCcw, Package, Minus, Plus, Heart, ChevronRight, Star } from 'lucide-react';
import Rating from '@/app/components/ui/Rating';
import ProductCard from '@/app/components/ProductCard';
import { motion } from 'framer-motion';

interface ProductViewProps {
  product: Product;
  relatedProducts?: Product[];
}

export default function ProductView({ product, relatedProducts = [] }: ProductViewProps) {
  const validImages = useMemo(() => {
    return [product.imageUrl, ...product.colors.map(c => c.imageUrl)]
      .filter((url, index, self) => url && !url.includes('imgur.com') && self.indexOf(url) === index);
  }, [product]);

  const [selectedImage, setSelectedImage] = useState(validImages[0] || '');
  const [selectedSize, setSelectedSize] = useState<number | null>(null);
  const [selectedColorIndex, setSelectedColorIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [zoomPosition, setZoomPosition] = useState({ x: '50%', y: '50%' });
  const [isZooming, setIsZooming] = useState(false);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomPosition({ x: `${x}%`, y: `${y}%` });
  }, []);

  const handleColorSelect = (index: number) => {
    setSelectedColorIndex(index);
    if (product.colors[index]?.imageUrl) {
      setSelectedImage(product.colors[index].imageUrl);
    }
  };

  const sizes = product.sizes || [6, 7, 8, 9, 10, 11, 12];
  const description = product.description || `Introducing the pinnacle of sneaker design and comfort. The ${product.name} combines timeless style with modern technology for an unparalleled experience.`;
  const highlights = product.highlights || [
    'Globally Recognised Authentication',
    'Fastest Delivery on the Planet',
    'Easy Returns within 14 Days',
    'Premium Quality Guaranteed',
  ];

  const isOutOfStock = product.stock === 'out_of_stock';

  return (
    <div className="space-y-20">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-xs text-gray-400" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-gray-900 transition-colors">Home</Link>
        <ChevronRight className="h-3 w-3" />
        <Link href="/#shop" className="hover:text-gray-900 transition-colors">Sneakers</Link>
        <ChevronRight className="h-3 w-3" />
        <span className="text-gray-900 font-medium">{product.name}</span>
      </nav>

      {/* Main Product Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
        {/* Image Gallery */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col-reverse md:flex-row gap-4"
        >
          {/* Thumbnails */}
          <div className="flex md:flex-col gap-3 overflow-x-auto md:overflow-y-auto scrollbar-hide">
            {validImages.slice(0, 5).map((img, index) => (
              <button
                key={index}
                className={`relative flex-shrink-0 w-16 h-16 md:w-20 md:h-20 rounded-lg overflow-hidden border-2 transition-all duration-200 ${
                  selectedImage === img
                    ? 'border-gray-950 shadow-card'
                    : 'border-transparent hover:border-gray-300'
                }`}
                onClick={() => setSelectedImage(img)}
                aria-label={`View image ${index + 1}`}
              >
                <Image
                  src={img}
                  alt={`${product.name} view ${index + 1}`}
                  width={80}
                  height={80}
                  className="object-cover w-full h-full"
                />
              </button>
            ))}
          </div>

          {/* Main Image with Zoom */}
          <div
            className="flex-grow aspect-square bg-gray-50 rounded-xl relative overflow-hidden cursor-zoom-in"
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setIsZooming(true)}
            onMouseLeave={() => setIsZooming(false)}
            style={{
              '--zoom-x': zoomPosition.x,
              '--zoom-y': zoomPosition.y,
            } as React.CSSProperties}
          >
            {validImages.length > 0 ? (
              <Image
                src={selectedImage}
                alt={product.name}
                fill
                sizes="50vw"
                className={`object-contain p-8 transition-transform duration-300 ${
                  isZooming ? 'scale-[1.8]' : 'scale-100'
                }`}
                style={{
                  transformOrigin: `${zoomPosition.x} ${zoomPosition.y}`,
                }}
                priority
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-400 text-sm">
                No Image Available
              </div>
            )}
          </div>
        </motion.div>

        {/* Product Info */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="space-y-6"
        >
          {/* Brand */}
          <p className="text-[11px] font-bold text-gray-400 uppercase tracking-[0.2em]">
            {product.category}
          </p>

          {/* Name */}
          <h1 className="text-3xl sm:text-4xl font-black text-gray-950 uppercase tracking-tight leading-tight">
            {product.name}
          </h1>

          {/* Rating */}
          <Rating value={product.ratingValue} count={product.ratingCount} size="md" />

          {/* Price */}
          <div className="flex items-baseline gap-3">
            <span className="text-3xl font-black text-gray-950">
              ₹{product.price.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
            </span>
            <span className="text-lg text-gray-400 line-through">
              ₹{product.originalPrice.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
            </span>
            <span className="text-sm font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
              {product.discountPercent}% off
            </span>
          </div>

          {/* Stock Status */}
          {product.stock === 'low_stock' && (
            <p className="text-xs font-bold text-amber-600 uppercase tracking-wider">
              ⚡ Only few left in stock
            </p>
          )}
          {isOutOfStock && (
            <p className="text-xs font-bold text-red-500 uppercase tracking-wider">
              Currently out of stock
            </p>
          )}

          {/* Description */}
          <p className="text-sm text-gray-500 leading-relaxed">
            {description}
          </p>

          <div className="h-px bg-gray-100" />

          {/* Color Selector */}
          <div>
            <p className="text-xs font-bold text-gray-900 uppercase tracking-[0.15em] mb-3">
              Color: <span className="font-normal text-gray-500 normal-case">{product.colors[selectedColorIndex]?.name}</span>
            </p>
            <div className="flex items-center gap-3">
              {product.colors.map((color, index) => (
                <button
                  key={color.name}
                  onClick={() => handleColorSelect(index)}
                  className={`w-10 h-10 rounded-full border-2 transition-all duration-200 ${
                    selectedColorIndex === index
                      ? 'border-gray-950 scale-110 shadow-card'
                      : 'border-gray-200 hover:border-gray-400'
                  }`}
                  style={{ backgroundColor: color.hex }}
                  aria-label={`Select ${color.name} color`}
                />
              ))}
            </div>
          </div>

          {/* Size Selector */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <p className="text-xs font-bold text-gray-900 uppercase tracking-[0.15em]">
                Size
              </p>
              <button className="text-[11px] font-semibold text-gray-500 underline underline-offset-2 hover:text-gray-900 transition-colors">
                Size Guide
              </button>
            </div>
            <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
              {sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  disabled={isOutOfStock}
                  className={`py-3 text-sm font-semibold rounded-lg border transition-all duration-200 ${
                    selectedSize === size
                      ? 'bg-gray-950 text-white border-gray-950'
                      : isOutOfStock
                      ? 'border-gray-100 text-gray-300 cursor-not-allowed'
                      : 'border-gray-200 text-gray-700 hover:border-gray-950 hover:text-gray-950'
                  }`}
                >
                  US {size}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity */}
          <div>
            <p className="text-xs font-bold text-gray-900 uppercase tracking-[0.15em] mb-3">
              Quantity
            </p>
            <div className="inline-flex items-center border border-gray-200 rounded-lg overflow-hidden">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                disabled={isOutOfStock}
                className="px-4 py-3 text-gray-600 hover:bg-gray-50 transition-colors disabled:opacity-30"
                aria-label="Decrease quantity"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="px-6 py-3 text-sm font-bold text-gray-900 border-x border-gray-200 min-w-[60px] text-center">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                disabled={isOutOfStock}
                className="px-4 py-3 text-gray-600 hover:bg-gray-50 transition-colors disabled:opacity-30"
                aria-label="Increase quantity"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="h-px bg-gray-100" />

          {/* Action Buttons */}
          <div className="flex items-center gap-3">
            <button
              disabled={isOutOfStock}
              className="flex-1 bg-gray-950 text-white font-bold text-sm uppercase tracking-[0.15em] py-4 rounded-lg hover:bg-gray-800 disabled:bg-gray-200 disabled:text-gray-400 disabled:cursor-not-allowed transition-all"
            >
              {isOutOfStock ? 'Sold Out' : 'Add to Cart'}
            </button>
            <button
              disabled={isOutOfStock}
              className="flex-1 border-2 border-gray-950 text-gray-950 font-bold text-sm uppercase tracking-[0.15em] py-4 rounded-lg hover:bg-gray-950 hover:text-white disabled:border-gray-200 disabled:text-gray-400 disabled:cursor-not-allowed transition-all"
            >
              Buy Now
            </button>
            <button
              onClick={() => setIsWishlisted(!isWishlisted)}
              className={`p-4 rounded-lg border-2 transition-all ${
                isWishlisted
                  ? 'border-red-500 bg-red-50 text-red-500'
                  : 'border-gray-200 text-gray-400 hover:border-gray-400 hover:text-gray-600'
              }`}
              aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
            >
              <Heart className={`h-5 w-5 ${isWishlisted ? 'fill-current' : ''}`} />
            </button>
          </div>

          {/* Highlights */}
          <div className="bg-gray-50 rounded-xl p-5 space-y-3.5">
            {[
              { icon: ShieldCheck, text: highlights[0], color: 'text-emerald-500' },
              { icon: Truck, text: highlights[1], color: 'text-blue-500' },
              { icon: RotateCcw, text: highlights[2] || 'Easy Returns within 14 Days', color: 'text-amber-500' },
              { icon: Package, text: highlights[3] || 'Premium Quality Guaranteed', color: 'text-purple-500' },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <item.icon className={`w-4.5 h-4.5 ${item.color} flex-shrink-0`} />
                <span className="text-sm font-medium text-gray-700">{item.text}</span>
              </div>
            ))}
          </div>

          {/* Delivery Estimate */}
          <div className="flex items-center gap-3 text-sm bg-blue-50 rounded-lg px-4 py-3">
            <Truck className="h-4 w-4 text-blue-600 flex-shrink-0" />
            <span className="text-blue-800 font-medium">
              Estimated delivery in 3–5 business days
            </span>
          </div>
        </motion.div>
      </div>

      {/* Customer Reviews */}
      {product.reviews && product.reviews.length > 0 && (
        <section className="pt-10 border-t border-gray-100">
          <h2 className="text-2xl font-black text-gray-950 uppercase tracking-tight mb-8">
            Customer Reviews
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {product.reviews.map((review, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-gray-50 rounded-xl p-6 space-y-3"
              >
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, j) => (
                    <Star
                      key={j}
                      className={`h-3.5 w-3.5 ${
                        j < review.rating ? 'text-amber-400 fill-amber-400' : 'text-gray-200 fill-gray-200'
                      }`}
                    />
                  ))}
                </div>
                <p className="text-sm text-gray-600 leading-relaxed">&ldquo;{review.comment}&rdquo;</p>
                <div className="flex items-center justify-between">
                  <p className="text-xs font-bold text-gray-900">{review.author}</p>
                  <p className="text-[10px] text-gray-400">
                    {new Date(review.date).toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      )}

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="pt-10 border-t border-gray-100">
          <div className="flex items-end justify-between mb-8">
            <h2 className="text-2xl font-black text-gray-950 uppercase tracking-tight">
              You May Also Like
            </h2>
            <Link
              href="/"
              className="hidden sm:flex items-center gap-1.5 text-xs font-bold text-gray-500 uppercase tracking-[0.15em] hover:text-gray-900 transition-colors"
            >
              View All
              <ChevronRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {relatedProducts.slice(0, 4).map((p, index) => (
              <ProductCard key={p.id} product={p} index={index} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
