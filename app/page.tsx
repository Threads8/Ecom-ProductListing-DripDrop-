'use client';
import React, { useState, useMemo, useEffect, useCallback, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Filters } from './lib/types';
import { mockProducts } from './data/products';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import ProductCard from './components/ProductCard';
import Pagination from './components/Pagination';
import ProductCardSkeleton from './components/ProductCardSkeleton';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { SlidersHorizontal, ChevronRight, ArrowRight } from 'lucide-react';

const PRODUCTS_PER_PAGE = 8;

const brandList = [
  { name: 'Nike', href: '/?brand=Nike' },
  { name: 'Adidas', href: '/?brand=Adidas' },
  { name: 'Puma', href: '/?brand=Puma' },
  { name: 'Redtape', href: '/?brand=Redtape' },
];

function HomeContent() {
  const searchParams = useSearchParams();
  const brandQuery = searchParams.get('brand');

  const [currentPage, setCurrentPage] = useState(1);
  const [sortOption, setSortOption] = useState('popularity-desc');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const [activeFilters, setActiveFilters] = useState<Filters>({
    brands: brandQuery ? [brandQuery] : [],
    colors: [],
    priceRange: { min: 0, max: 10000 },
  });

  useEffect(() => {
    if (brandQuery) {
      setActiveFilters(prev => ({ ...prev, brands: [brandQuery] }));
      setCurrentPage(1);
    }
  }, [brandQuery]);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  const handleFilterChange = useCallback((filterType: keyof Filters, value: string[] | number[] | { min: number; max: number } | number | boolean) => {
    setActiveFilters(prev => ({ ...prev, [filterType]: value }));
    setCurrentPage(1);
  }, []);

  const resetFilters = useCallback(() => {
    setActiveFilters({ brands: [], colors: [], priceRange: { min: 0, max: 10000 } });
    setCurrentPage(1);
  }, []);

  const processedProducts = useMemo(() => {
    let filtered = mockProducts;

    // Brand filter
    if (activeFilters.brands.length > 0) {
      filtered = filtered.filter(p => activeFilters.brands.includes(p.category));
    }

    // Color filter
    if (activeFilters.colors.length > 0) {
      filtered = filtered.filter(p =>
        p.colors.some(c => activeFilters.colors.includes(c.name))
      );
    }

    // Price filter
    filtered = filtered.filter(p =>
      p.price >= activeFilters.priceRange.min && p.price <= activeFilters.priceRange.max
    );

    // Size filter
    if (activeFilters.sizes && activeFilters.sizes.length > 0) {
      filtered = filtered.filter(p =>
        p.sizes && activeFilters.sizes!.some(s => p.sizes!.includes(s))
      );
    }

    return filtered.sort((a, b) => {
      const [field, order] = sortOption.split('-');
      let comparison = 0;
      if (field === 'name') comparison = a.name.localeCompare(b.name);
      if (field === 'price') comparison = a.price - b.price;
      if (field === 'popularity') comparison = b.ratingCount - a.ratingCount;

      return order === 'asc' ? comparison : -comparison;
    });
  }, [activeFilters, sortOption]);

  const totalPages = Math.ceil(processedProducts.length / PRODUCTS_PER_PAGE);
  const currentProducts = processedProducts.slice(
    (currentPage - 1) * PRODUCTS_PER_PAGE,
    currentPage * PRODUCTS_PER_PAGE
  );

  const trendingProducts = useMemo(() =>
    mockProducts.filter(p => p.isHot).slice(0, 6),
    []
  );

  return (
    <>
      <Header />
      <main>
        {/* ======== HERO SECTION ======== */}
        <section className="relative bg-gray-950 text-white overflow-hidden">
          <div className="relative max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row items-center min-h-[85vh] lg:min-h-[80vh] py-16 lg:py-0">
              {/* Text */}
              <div className="relative z-10 lg:w-1/2 text-center lg:text-left">
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className="text-[11px] font-bold text-white/40 uppercase tracking-[0.3em] mb-4"
                >
                  Premium Sneaker Marketplace
                </motion.p>
                <motion.h1
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.2 }}
                  className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-black uppercase leading-[0.9] tracking-tight"
                >
                  The Drip
                  <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-300 to-gray-500">
                    Check.
                  </span>
                </motion.h1>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  className="mt-6 text-base sm:text-lg text-white/40 max-w-md mx-auto lg:mx-0"
                >
                  Build your fit from the kicks up. Authenticated. Curated. Delivered.
                </motion.p>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                  className="mt-10 flex items-center gap-4 justify-center lg:justify-start"
                >
                  <a
                    href="#shop"
                    className="group inline-flex items-center gap-2 bg-white text-gray-950 font-bold text-sm uppercase tracking-[0.15em] py-4 px-8 rounded-full hover:bg-gray-100 transition-all"
                  >
                    Shop Now
                    <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </a>
                  <a
                    href="#trending"
                    className="inline-flex items-center gap-2 border border-white/20 text-white font-semibold text-sm uppercase tracking-[0.15em] py-4 px-8 rounded-full hover:bg-white/5 hover:border-white/40 transition-all"
                  >
                    Trending
                  </a>
                </motion.div>
              </div>

              {/* Hero Image */}
              <div className="lg:w-1/2 relative mt-12 lg:mt-0">
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                  className="relative w-full aspect-square max-w-lg mx-auto"
                >
                  <Image
                    src="https://res.cloudinary.com/dpjdnoqii/image/upload/v1758216776/Gemini_Generated_Image_745vm4745vm4745v_1_zylp4x.png"
                    alt="Premium Sneaker"
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-contain"
                    priority
                  />
                  {/* Glow effect */}
                  <div className="absolute inset-0 bg-gradient-radial from-white/5 to-transparent rounded-full blur-3xl -z-10" />
                </motion.div>
              </div>
            </div>
          </div>

          {/* Background gradient */}
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent" />
        </section>

        {/* ======== BRANDS BAR ======== */}
        <section className="border-b border-gray-100 bg-white">
          <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-center gap-8 sm:gap-12 lg:gap-20 py-8 overflow-x-auto scrollbar-hide">
              {brandList.map((brand) => (
                <Link
                  key={brand.name}
                  href={brand.href}
                  className="text-xl sm:text-2xl font-black text-gray-200 uppercase tracking-[0.15em] hover:text-gray-900 transition-colors duration-300 whitespace-nowrap flex-shrink-0"
                >
                  {brand.name}
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ======== TRENDING SECTION ======== */}
        <section id="trending" className="bg-white py-16 lg:py-20">
          <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Section Header */}
            <div className="flex items-end justify-between mb-10">
              <div>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.3em] mb-2">
                  What&apos;s Hot
                </p>
                <h2 className="text-3xl sm:text-4xl font-black text-gray-950 uppercase tracking-tight">
                  Trending Now
                </h2>
              </div>
              <a
                href="#shop"
                className="hidden sm:flex items-center gap-1.5 text-xs font-bold text-gray-500 uppercase tracking-[0.15em] hover:text-gray-900 transition-colors"
              >
                View All
                <ChevronRight className="h-3.5 w-3.5" />
              </a>
            </div>

            {/* Trending Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-4 sm:gap-6">
              {trendingProducts.map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} />
              ))}
            </div>
          </div>
        </section>

        {/* ======== MAIN SHOP SECTION ======== */}
        <section id="shop" className="bg-gray-50 py-16 lg:py-20">
          <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Section Header */}
            <div className="mb-10">
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.3em] mb-2">
                Collection
              </p>
              <h2 className="text-3xl sm:text-4xl font-black text-gray-950 uppercase tracking-tight">
                All Sneakers
              </h2>
            </div>

            <div className="flex flex-col lg:flex-row gap-8 lg:gap-10">
              {/* Sidebar */}
              <aside className="lg:w-[260px] xl:w-[280px] flex-shrink-0">
                <Sidebar
                  activeFilters={activeFilters}
                  onFilterChange={handleFilterChange}
                  isOpen={isSidebarOpen}
                  onClose={() => setIsSidebarOpen(false)}
                />
              </aside>

              {/* Products Grid */}
              <div className="flex-1 min-w-0">
                {/* Sort Bar */}
                <div className="flex items-center justify-between bg-white rounded-xl border border-gray-100 p-4 mb-6 shadow-xs">
                  <div className="flex items-center gap-3">
                    {/* Mobile filter toggle */}
                    <button
                      onClick={() => setIsSidebarOpen(true)}
                      className="lg:hidden flex items-center gap-2 text-xs font-bold text-gray-700 uppercase tracking-[0.1em] bg-gray-50 px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors"
                    >
                      <SlidersHorizontal className="h-3.5 w-3.5" />
                      Filters
                    </button>
                    <p className="text-sm text-gray-500">
                      <span className="font-bold text-gray-900">{processedProducts.length}</span> items
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <label htmlFor="sort-select" className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.15em] hidden sm:block">
                      Sort:
                    </label>
                    <select
                      id="sort-select"
                      className="border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-700 font-medium bg-transparent focus:outline-none focus:border-gray-400 focus:ring-1 focus:ring-gray-200 cursor-pointer"
                      value={sortOption}
                      onChange={(e) => setSortOption(e.target.value)}
                    >
                      <option value="popularity-desc">Popularity</option>
                      <option value="name-asc">Name (A-Z)</option>
                      <option value="name-desc">Name (Z-A)</option>
                      <option value="price-asc">Price (Low to High)</option>
                      <option value="price-desc">Price (High to Low)</option>
                    </select>
                  </div>
                </div>

                {/* Product Grid */}
                {isLoading ? (
                  <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-4 sm:gap-6">
                    {Array.from({ length: 8 }).map((_, index) => (
                      <ProductCardSkeleton key={index} />
                    ))}
                  </div>
                ) : currentProducts.length > 0 ? (
                  <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-4 sm:gap-6">
                    {currentProducts.map((product, index) => (
                      <ProductCard key={product.id} product={product} index={index} />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-20 bg-white rounded-xl border border-gray-100">
                    <div className="max-w-sm mx-auto">
                      <h3 className="text-2xl font-black text-gray-900 uppercase tracking-tight">
                        No Products Found
                      </h3>
                      <p className="text-sm text-gray-500 mt-3">
                        Try adjusting your filters to find what you&apos;re looking for.
                      </p>
                      <button
                        onClick={resetFilters}
                        className="mt-6 bg-gray-950 text-white font-bold text-sm uppercase tracking-[0.1em] py-3 px-8 rounded-lg hover:bg-gray-800 transition-colors"
                      >
                        Reset Filters
                      </button>
                    </div>
                  </div>
                )}

                {/* Pagination */}
                {totalPages > 1 && !isLoading && (
                  <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={(page) => setCurrentPage(page)}
                  />
                )}
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

export default function HomePage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-gray-950 border-t-transparent rounded-full animate-spin" />
      </div>
    }>
      <HomeContent />
    </Suspense>
  );
}
