import React from 'react';

const ProductCardSkeleton = () => {
  return (
    <div className="bg-white rounded-xl overflow-hidden border border-gray-100">
      {/* Image placeholder */}
      <div className="aspect-[4/3] animate-shimmer rounded-none" />

      {/* Body */}
      <div className="p-4 space-y-3">
        {/* Brand */}
        <div className="h-2.5 w-16 animate-shimmer rounded-full" />

        {/* Name */}
        <div className="h-4 w-3/4 animate-shimmer rounded-full" />

        {/* Rating */}
        <div className="flex items-center gap-1">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-3.5 w-3.5 animate-shimmer rounded-sm" />
          ))}
          <div className="h-3 w-8 animate-shimmer rounded-full ml-1" />
        </div>

        {/* Color swatches */}
        <div className="flex gap-1.5">
          <div className="h-3.5 w-3.5 animate-shimmer rounded-full" />
          <div className="h-3.5 w-3.5 animate-shimmer rounded-full" />
        </div>

        {/* Price */}
        <div className="flex items-center gap-2 pt-1">
          <div className="h-5 w-20 animate-shimmer rounded-full" />
          <div className="h-3 w-14 animate-shimmer rounded-full" />
          <div className="h-3 w-12 animate-shimmer rounded-full" />
        </div>

        {/* Button placeholder */}
        <div className="h-10 w-full animate-shimmer rounded-lg mt-1" />
      </div>
    </div>
  );
};

export default ProductCardSkeleton;