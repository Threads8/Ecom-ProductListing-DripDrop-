'use client';
import React, { useState, useEffect, useCallback } from 'react';
import { Search, ShoppingBag, User, Menu, X, Heart, ChevronDown } from 'lucide-react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { label: 'NEW ARRIVALS', href: '/' },
  { label: 'BRANDS', href: '/', hasMegaMenu: true },
  { label: 'SNEAKERS', href: '/' },
  { label: 'SALE', href: '/' },
];

const brands = [
  { name: 'Nike', href: '/?brand=Nike' },
  { name: 'Adidas', href: '/?brand=Adidas' },
  { name: 'Puma', href: '/?brand=Puma' },
  { name: 'Redtape', href: '/?brand=Redtape' },
];

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleScroll = useCallback(() => {
    setIsScrolled(window.scrollY > 20);
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isMenuOpen]);

  return (
    <>
      {/* Mobile Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-black/60 z-[299] lg:hidden"
            onClick={() => setIsMenuOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Sticky Header */}
      <header
        className={`fixed top-0 left-0 right-0 z-[300] transition-all duration-300 ${
          isScrolled
            ? 'glass-dark shadow-lg'
            : 'bg-gray-950'
        }`}
      >
        {/* Top announcement bar */}
        <div className="bg-white text-gray-950 text-center py-1.5">
          <p className="text-[11px] font-semibold tracking-[0.2em] uppercase">
            Free Shipping on Orders Over ₹5,000 · Authenticity Guaranteed
          </p>
        </div>

        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-[72px]">
            {/* Left — Mobile menu + Desktop nav */}
            <div className="flex items-center gap-6 lg:flex-1">
              <button
                onClick={() => setIsMenuOpen(true)}
                className="lg:hidden text-white hover:text-gray-300 transition-colors"
                aria-label="Open menu"
              >
                <Menu className="h-5 w-5" />
              </button>

              <nav className="hidden lg:flex items-center gap-8" role="navigation" aria-label="Main">
                {navLinks.map((link) => (
                  <div
                    key={link.label}
                    className="relative"
                    onMouseEnter={() => link.hasMegaMenu && setIsMegaMenuOpen(true)}
                    onMouseLeave={() => link.hasMegaMenu && setIsMegaMenuOpen(false)}
                  >
                    <Link
                      href={link.href}
                      className="group flex items-center gap-1 text-[13px] font-semibold text-white/80 uppercase tracking-[0.15em] hover:text-white transition-colors"
                    >
                      {link.label}
                      {link.hasMegaMenu && (
                        <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-200 ${isMegaMenuOpen ? 'rotate-180' : ''}`} />
                      )}
                      <span className="absolute -bottom-1 left-0 h-[2px] w-0 bg-white group-hover:w-full transition-all duration-300" />
                    </Link>

                    {/* Mega Menu */}
                    {link.hasMegaMenu && (
                      <AnimatePresence>
                        {isMegaMenuOpen && (
                          <motion.div
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 8 }}
                            transition={{ duration: 0.2 }}
                            className="absolute top-full left-0 mt-4 w-64 bg-white rounded-xl shadow-heavy p-5 z-[100]"
                          >
                            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] mb-3">
                              Shop by Brand
                            </p>
                            <div className="space-y-1">
                              {brands.map((brand) => (
                                <Link
                                  key={brand.name}
                                  href={brand.href}
                                  className="block px-3 py-2.5 text-sm font-semibold text-gray-800 rounded-lg hover:bg-gray-50 transition-colors"
                                  onClick={() => setIsMegaMenuOpen(false)}
                                >
                                  {brand.name}
                                </Link>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    )}
                  </div>
                ))}
              </nav>
            </div>

            {/* Center — Logo */}
            <div className="lg:flex-1 text-center">
              <Link
                href="/"
                className="text-xl sm:text-2xl font-black text-white uppercase tracking-[0.25em]"
              >
                DRIPDROP
              </Link>
            </div>

            {/* Right — Actions */}
            <div className="flex items-center justify-end gap-3 sm:gap-4 lg:flex-1">
              {/* Search */}
              <div className="relative flex items-center">
                <AnimatePresence>
                  {isSearchOpen && (
                    <motion.input
                      initial={{ width: 0, opacity: 0 }}
                      animate={{ width: 200, opacity: 1 }}
                      exit={{ width: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
                      type="text"
                      placeholder="Search sneakers..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="absolute right-8 bg-white/10 border border-white/20 text-white text-sm rounded-full px-4 py-1.5 placeholder:text-white/40 focus:outline-none focus:bg-white/15 focus:border-white/40"
                      autoFocus
                    />
                  )}
                </AnimatePresence>
                <button
                  onClick={() => setIsSearchOpen(!isSearchOpen)}
                  className="text-white/80 hover:text-white transition-colors p-1"
                  aria-label={isSearchOpen ? 'Close search' : 'Open search'}
                >
                  {isSearchOpen ? <X className="h-4.5 w-4.5" /> : <Search className="h-4.5 w-4.5" />}
                </button>
              </div>

              {/* Wishlist */}
              <Link
                href="#"
                className="hidden sm:flex text-white/80 hover:text-white transition-colors p-1"
                aria-label="Wishlist"
              >
                <Heart className="h-4.5 w-4.5" />
              </Link>

              {/* User */}
              <Link
                href="#"
                className="text-white/80 hover:text-white transition-colors p-1"
                aria-label="Account"
              >
                <User className="h-4.5 w-4.5" />
              </Link>

              {/* Cart */}
              <Link
                href="#"
                className="relative text-white/80 hover:text-white transition-colors p-1"
                aria-label="Shopping bag"
              >
                <ShoppingBag className="h-4.5 w-4.5" />
                <span className="absolute -top-1 -right-1 bg-white text-gray-950 text-[9px] font-black w-4 h-4 rounded-full flex items-center justify-center leading-none">
                  0
                </span>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'tween', duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
            className="fixed top-0 left-0 h-full w-[300px] bg-gray-950 z-[400] flex flex-col"
          >
            <div className="flex items-center justify-between p-5 border-b border-white/10">
              <span className="text-lg font-black text-white uppercase tracking-[0.2em]">
                DRIPDROP
              </span>
              <button
                onClick={() => setIsMenuOpen(false)}
                className="text-white/60 hover:text-white transition-colors"
                aria-label="Close menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="flex-1 py-6 px-5 space-y-1" role="navigation" aria-label="Mobile navigation">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 }}
                >
                  <Link
                    href={link.href}
                    className="block py-3 px-3 text-[15px] font-semibold text-white/80 uppercase tracking-[0.15em] rounded-lg hover:bg-white/5 hover:text-white transition-all"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}

              <div className="pt-6 border-t border-white/10 mt-6">
                <p className="text-[10px] font-bold text-white/30 uppercase tracking-[0.2em] px-3 mb-3">
                  Brands
                </p>
                {brands.map((brand) => (
                  <Link
                    key={brand.name}
                    href={brand.href}
                    className="block py-2.5 px-3 text-sm text-white/60 hover:text-white transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {brand.name}
                  </Link>
                ))}
              </div>
            </nav>

            <div className="p-5 border-t border-white/10">
              <div className="flex items-center gap-4">
                <Link href="#" className="text-white/50 hover:text-white transition-colors" aria-label="Wishlist">
                  <Heart className="h-5 w-5" />
                </Link>
                <Link href="#" className="text-white/50 hover:text-white transition-colors" aria-label="Account">
                  <User className="h-5 w-5" />
                </Link>
                <Link href="#" className="text-white/50 hover:text-white transition-colors" aria-label="Cart">
                  <ShoppingBag className="h-5 w-5" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Spacer to offset fixed header */}
      <div className="h-[104px] lg:h-[112px]" />
    </>
  );
};

export default Header;
