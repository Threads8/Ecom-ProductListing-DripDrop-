'use client';
import React, { useState } from 'react';
import { Instagram, Twitter, Facebook, Youtube, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const footerLinks = {
  Shop: [
    { label: 'New Arrivals', href: '/' },
    { label: 'Trending', href: '/' },
    { label: 'Best Sellers', href: '/' },
    { label: 'Brands', href: '/' },
    { label: 'Sale', href: '/' },
  ],
  Support: [
    { label: 'FAQs', href: '#' },
    { label: 'Shipping & Returns', href: '#' },
    { label: 'Contact Us', href: '#' },
    { label: 'Track Order', href: '#' },
    { label: 'Size Guide', href: '#' },
  ],
  Company: [
    { label: 'About Us', href: '#' },
    { label: 'Careers', href: '#' },
    { label: 'Press', href: '#' },
    { label: 'Sustainability', href: '#' },
    { label: 'Privacy Policy', href: '#' },
  ],
};

const socialLinks = [
  { icon: Instagram, label: 'Instagram', href: '#' },
  { icon: Twitter, label: 'Twitter', href: '#' },
  { icon: Facebook, label: 'Facebook', href: '#' },
  { icon: Youtube, label: 'YouTube', href: '#' },
];

const Footer = () => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setIsSubscribed(true);
      setEmail('');
      setTimeout(() => setIsSubscribed(false), 3000);
    }
  };

  return (
    <footer className="bg-gray-950 text-white">
      {/* Newsletter Section */}
      <div className="border-b border-white/10">
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="text-center lg:text-left">
              <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-[0.1em]">
                Join the Drop
              </h3>
              <p className="text-sm text-white/50 mt-2 max-w-md">
                Subscribe to get early access to new releases, exclusive offers, and sneaker culture updates.
              </p>
            </div>
            <form onSubmit={handleSubscribe} className="flex w-full max-w-md">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                className="flex-1 bg-white/5 border border-white/10 text-white text-sm rounded-l-lg px-5 py-3.5 placeholder:text-white/30 focus:outline-none focus:border-white/30 focus:bg-white/10 transition-all"
                aria-label="Email address for newsletter"
              />
              <button
                type="submit"
                className="bg-white text-gray-950 px-6 py-3.5 rounded-r-lg text-sm font-bold uppercase tracking-[0.1em] hover:bg-gray-100 transition-colors flex items-center gap-2 whitespace-nowrap"
              >
                {isSubscribed ? 'Subscribed ✓' : (
                  <>
                    Subscribe
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 lg:gap-16">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="text-xl font-black uppercase tracking-[0.25em]">
              DRIPDROP
            </Link>
            <p className="text-sm text-white/40 mt-4 leading-relaxed max-w-xs">
              Your one-stop destination for the most exclusive and authentic sneakers from around the globe.
            </p>
            <div className="flex items-center gap-4 mt-6">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:border-white/30 hover:bg-white/5 transition-all"
                  aria-label={social.label}
                >
                  <social.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-[11px] font-bold text-white/30 uppercase tracking-[0.2em] mb-5">
                {title}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-white/50 hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/5">
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-[11px] text-white/25 tracking-wide">
              © {new Date().getFullYear()} DripDrop. All Rights Reserved.
            </p>
            <div className="flex items-center gap-6">
              <span className="text-[10px] text-white/20 uppercase tracking-wider">
                Visa · Mastercard · UPI · PayPal
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;