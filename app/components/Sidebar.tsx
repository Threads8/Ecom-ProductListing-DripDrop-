'use client';

import React, { useState } from 'react';
import { ChevronDown, X, SlidersHorizontal } from 'lucide-react';
import { Filters } from '@/app/lib/types';
import { motion, AnimatePresence } from 'framer-motion';

const FilterSection = ({ title, children, defaultOpen = true }: { title: string; children: React.ReactNode; defaultOpen?: boolean }) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-gray-100 last:border-b-0">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center py-4 group"
        aria-expanded={isOpen}
      >
        <span className="text-xs font-bold text-gray-900 uppercase tracking-[0.15em]">
          {title}
        </span>
        <ChevronDown
          className={`h-4 w-4 text-gray-400 group-hover:text-gray-600 transition-all duration-200 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
            className="overflow-hidden"
          >
            <div className="pb-4">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

interface SidebarProps {
  activeFilters: Filters;
  onFilterChange: (filterType: keyof Filters, value: string[] | number[] | { min: number; max: number } | number | boolean) => void;
  isOpen?: boolean;
  onClose?: () => void;
}

const brandOptions = ['Nike', 'Adidas', 'Puma', 'Redtape'];
const sizeOptions = [6, 7, 8, 9, 10, 11, 12, 13];
const colorOptions = [
  { name: 'Black', hex: '#000000' },
  { name: 'White', hex: '#FFFFFF' },
  { name: 'Red', hex: '#FF0000' },
  { name: 'Blue', hex: '#0000FF' },
  { name: 'Green', hex: '#008000' },
];

const Sidebar: React.FC<SidebarProps> = ({ activeFilters, onFilterChange, isOpen, onClose }) => {
  const activeCount = activeFilters.brands.length + activeFilters.colors.length +
    (activeFilters.priceRange.min > 0 || activeFilters.priceRange.max < 10000 ? 1 : 0) +
    (activeFilters.sizes?.length || 0);

  const handleBrandToggle = (brand: string) => {
    const newBrands = activeFilters.brands.includes(brand)
      ? activeFilters.brands.filter(b => b !== brand)
      : [...activeFilters.brands, brand];
    onFilterChange('brands', newBrands);
  };

  const handleColorToggle = (color: string) => {
    const newColors = activeFilters.colors.includes(color)
      ? activeFilters.colors.filter(c => c !== color)
      : [...activeFilters.colors, color];
    onFilterChange('colors', newColors);
  };

  const handleSizeToggle = (size: number) => {
    const currentSizes = activeFilters.sizes || [];
    const newSizes = currentSizes.includes(size)
      ? currentSizes.filter(s => s !== size)
      : [...currentSizes, size];
    onFilterChange('sizes' as keyof Filters, newSizes);
  };

  const handleClearAll = () => {
    onFilterChange('brands', []);
    onFilterChange('colors', []);
    onFilterChange('priceRange', { min: 0, max: 10000 });
    onFilterChange('sizes' as keyof Filters, []);
  };

  const filterContent = (
    <div className="space-y-0">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-gray-100">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4 text-gray-900" />
          <h2 className="text-sm font-bold text-gray-900 uppercase tracking-[0.1em]">
            Filters
          </h2>
          {activeCount > 0 && (
            <span className="bg-gray-950 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
              {activeCount}
            </span>
          )}
        </div>
        {activeCount > 0 && (
          <button
            onClick={handleClearAll}
            className="text-[11px] font-semibold text-gray-500 hover:text-gray-900 underline underline-offset-2 transition-colors"
          >
            Clear All
          </button>
        )}
      </div>

      {/* Brand Filter */}
      <FilterSection title="Brand">
        <div className="space-y-2.5">
          {brandOptions.map((brand) => (
            <label
              key={brand}
              onClick={() => handleBrandToggle(brand)}
              className="flex items-center gap-3 cursor-pointer group"
            >
              <div className={`w-4 h-4 rounded border-2 flex items-center justify-center transition-all duration-200 ${
                activeFilters.brands.includes(brand)
                  ? 'bg-gray-950 border-gray-950'
                  : 'border-gray-300 group-hover:border-gray-400'
              }`}>
                {activeFilters.brands.includes(brand) && (
                  <svg className="w-2.5 h-2.5 text-white" fill="currentColor" viewBox="0 0 12 12">
                    <path d="M10.28 2.28L3.989 8.575 1.695 6.28A1 1 0 00.28 7.695l3 3a1 1 0 001.414 0l7-7A1 1 0 0010.28 2.28z" />
                  </svg>
                )}
              </div>
              <span className={`text-sm transition-colors ${
                activeFilters.brands.includes(brand) ? 'font-semibold text-gray-900' : 'text-gray-600 group-hover:text-gray-900'
              }`}>
                {brand}
              </span>
            </label>
          ))}
        </div>
      </FilterSection>

      {/* Price Range */}
      <FilterSection title="Price Range">
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="flex-1">
              <label className="text-[10px] font-semibold text-gray-400 uppercase mb-1 block">Min</label>
              <input
                type="number"
                value={activeFilters.priceRange.min}
                onChange={(e) => onFilterChange('priceRange', { ...activeFilters.priceRange, min: Number(e.target.value) })}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-900 focus:outline-none focus:border-gray-400 focus:ring-1 focus:ring-gray-200 transition-all"
                placeholder="₹0"
                min={0}
              />
            </div>
            <span className="text-gray-300 mt-5">—</span>
            <div className="flex-1">
              <label className="text-[10px] font-semibold text-gray-400 uppercase mb-1 block">Max</label>
              <input
                type="number"
                value={activeFilters.priceRange.max}
                onChange={(e) => onFilterChange('priceRange', { ...activeFilters.priceRange, max: Number(e.target.value) })}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-900 focus:outline-none focus:border-gray-400 focus:ring-1 focus:ring-gray-200 transition-all"
                placeholder="₹10,000"
                min={0}
              />
            </div>
          </div>
          <input
            type="range"
            min={0}
            max={10000}
            step={500}
            value={activeFilters.priceRange.max}
            onChange={(e) => onFilterChange('priceRange', { ...activeFilters.priceRange, max: Number(e.target.value) })}
            className="w-full accent-gray-950 h-1 cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-gray-400 font-medium">
            <span>₹0</span>
            <span>₹10,000</span>
          </div>
        </div>
      </FilterSection>

      {/* Size Filter */}
      <FilterSection title="Size" defaultOpen={false}>
        <div className="grid grid-cols-4 gap-2">
          {sizeOptions.map((size) => {
            const isActive = (activeFilters.sizes || []).includes(size);
            return (
              <button
                key={size}
                onClick={() => handleSizeToggle(size)}
                className={`py-2 text-xs font-semibold rounded-lg border transition-all duration-200 ${
                  isActive
                    ? 'bg-gray-950 text-white border-gray-950'
                    : 'border-gray-200 text-gray-600 hover:border-gray-400 hover:text-gray-900'
                }`}
              >
                US {size}
              </button>
            );
          })}
        </div>
      </FilterSection>

      {/* Color Filter */}
      <FilterSection title="Color" defaultOpen={false}>
        <div className="flex flex-wrap gap-3">
          {colorOptions.map((color) => {
            const isActive = activeFilters.colors.includes(color.name);
            return (
              <button
                key={color.name}
                onClick={() => handleColorToggle(color.name)}
                className={`relative w-8 h-8 rounded-full border-2 transition-all duration-200 ${
                  isActive ? 'border-gray-950 scale-110' : 'border-gray-200 hover:border-gray-400'
                }`}
                style={{ backgroundColor: color.hex }}
                title={color.name}
                aria-label={`Filter by ${color.name}`}
              >
                {isActive && (
                  <span className="absolute inset-0 flex items-center justify-center">
                    <svg className={`w-3.5 h-3.5 ${color.hex === '#FFFFFF' || color.hex === '#000000' ? (color.hex === '#000000' ? 'text-white' : 'text-gray-900') : 'text-white'}`} fill="currentColor" viewBox="0 0 12 12">
                      <path d="M10.28 2.28L3.989 8.575 1.695 6.28A1 1 0 00.28 7.695l3 3a1 1 0 001.414 0l7-7A1 1 0 0010.28 2.28z" />
                    </svg>
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </FilterSection>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block sticky top-28 self-start">
        <div className="bg-white rounded-xl border border-gray-100 p-5 shadow-xs">
          {filterContent}
        </div>
      </aside>

      {/* Mobile Filter Drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-[350] lg:hidden"
              onClick={onClose}
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
              className="fixed top-0 left-0 h-full w-[320px] max-w-[85vw] bg-white z-[400] overflow-y-auto lg:hidden"
            >
              <div className="flex items-center justify-between p-5 border-b border-gray-100 sticky top-0 bg-white z-10">
                <div className="flex items-center gap-2">
                  <SlidersHorizontal className="h-4 w-4" />
                  <span className="text-sm font-bold uppercase tracking-[0.1em]">Filters</span>
                </div>
                <button
                  onClick={onClose}
                  className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
                  aria-label="Close filters"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="p-5">
                {filterContent}
              </div>
              <div className="sticky bottom-0 p-5 bg-white border-t border-gray-100">
                <button
                  onClick={onClose}
                  className="w-full bg-gray-950 text-white text-sm font-bold uppercase tracking-[0.1em] py-3 rounded-lg hover:bg-gray-800 transition-colors"
                >
                  Apply Filters
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Sidebar;