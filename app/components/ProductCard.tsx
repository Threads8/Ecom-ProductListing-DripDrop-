'use client';
import React, { useState, memo } from 'react';
import Image from 'next/image';
import { Product } from '@/app/lib/types';
import Badge from './ui/Badge';
import Rating from './ui/Rating';
import { Heart, Eye, ShoppingBag } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';

interface ProductCardProps {
  product: Product;
  index?: number;
}

const ProductCard: React.FC<ProductCardProps> = memo(({ product, index = 0 }) => {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const displayImageUrl = product.colors[0]?.imageUrl || product.imageUrl;

  const handleWishlistClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsWishlisted(!isWishlisted);
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05, ease: [0.25, 0.1, 0.25, 1] }}
    >
      <Link href={`/products/${product.id}`} className="block group" id={`product-card-${product.id}`}>
        <div className="relative bg-white rounded-xl overflow-hidden border border-gray-100 hover:border-gray-200 hover:shadow-lifted transition-all duration-400">
          {/* Badge */}
          {product.isHot && <Badge text="HOT" variant="hot" />}
          {product.discountPercent > 20 && !product.isHot && (
            <Badge text={`-${product.discountPercent}%`} variant="sale" />
          )}

          {/* Image Container */}
          <div className="relative aspect-[4/3] bg-gray-50 overflow-hidden">
            <Image
              src={displayImageUrl}
              alt={product.name}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              className="object-contain p-6 group-hover:scale-110 transition-transform duration-500 ease-out"
            />

            {/* Quick View overlay */}
            <div className="absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
              <div className="flex items-center justify-center gap-2 bg-gray-950/90 backdrop-blur-sm py-2.5 px-4">
                <Eye className="h-3.5 w-3.5 text-white" />
                <span className="text-[11px] font-bold text-white uppercase tracking-[0.15em]">
                  Quick View
                </span>
              </div>
            </div>

            {/* Wishlist + Actions */}
            <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
              <button
                onClick={handleWishlistClick}
                className={`p-2 rounded-full shadow-md backdrop-blur-sm transition-all duration-200 ${
                  isWishlisted
                    ? 'bg-red-500 text-white'
                    : 'bg-white/90 text-gray-600 hover:bg-white hover:text-gray-900'
                }`}
                aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
              >
                <Heart className={`h-4 w-4 ${isWishlisted ? 'fill-current' : ''}`} />
              </button>
            </div>
          </div>

          {/* Card Body */}
          <div className="p-4 space-y-2.5">
            {/* Brand */}
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">
              {product.category}
            </p>

            {/* Name */}
            <h3 className="text-sm font-semibold text-gray-900 leading-snug line-clamp-1 group-hover:text-gray-700 transition-colors">
              {product.name}
            </h3>

            {/* Rating */}
            <Rating value={product.ratingValue} count={product.ratingCount} />

            {/* Color swatches */}
            {product.colors.length > 0 && (
              <div className="flex items-center gap-1.5">
                {product.colors.map((color) => (
                  <span
                    key={color.name}
                    className="w-3.5 h-3.5 rounded-full border border-gray-200 shadow-xs"
                    style={{ backgroundColor: color.hex }}
                    title={color.name}
                  />
                ))}
                {product.colors.length > 3 && (
                  <span className="text-[10px] text-gray-400 ml-0.5">
                    +{product.colors.length - 3}
                  </span>
                )}
              </div>
            )}

            {/* Price Row */}
            <div className="flex items-baseline gap-2 pt-1">
              <span className="text-lg font-bold text-gray-950">
                ₹{product.price.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
              </span>
              <span className="text-xs text-gray-400 line-through">
                ₹{product.originalPrice.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
              </span>
              <span className="text-[11px] font-bold text-emerald-600">
                {product.discountPercent}% off
              </span>
            </div>

            {/* Stock status */}
            {product.stock === 'low_stock' && (
              <p className="text-[10px] font-semibold text-amber-600 uppercase tracking-wider">
                Only few left
              </p>
            )}
            {product.stock === 'out_of_stock' && (
              <p className="text-[10px] font-semibold text-red-500 uppercase tracking-wider">
                Sold Out
              </p>
            )}

            {/* Add to Cart */}
            <button
              onClick={handleAddToCart}
              className="w-full flex items-center justify-center gap-2 bg-gray-950 text-white text-xs font-bold uppercase tracking-[0.15em] py-3 rounded-lg opacity-0 group-hover:opacity-100 hover:bg-gray-800 transition-all duration-300 mt-1"
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              Add to Cart
            </button>
          </div>
        </div>
      </Link>
    </motion.div>
  );
});

ProductCard.displayName = 'ProductCard';

export default ProductCard;