import React, { useState } from 'react';
import { Menu, Search, ShoppingBag, X } from 'lucide-react';
import { PageRoute } from '../types';
import { useCart } from '../context/CartContext';
import { BrandLogo } from './BrandLogo';
import { Button } from './Button';

interface HeaderProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  onOpenSearch: () => void;
}

const NAV_LINKS: { label: string; route: PageRoute }[] = [
  { label: 'Home', route: 'home' },
  { label: 'Menu', route: 'menu' },
  { label: 'Services', route: 'services' },
  { label: 'About Us', route: 'about' },
  { label: 'Reviews', route: 'reviews' },
  { label: 'Why Choose Us', route: 'why-us' },
  { label: 'Contact', route: 'contact' },
];

export function Header({ currentPage, onNavigate, onOpenSearch }: HeaderProps) {
  const { totalItems, openDrawer } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (route: PageRoute) => {
    onNavigate(route);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAF7F1]/95 backdrop-blur-md border-b border-[#70452F]/12">
      {/* Slim announcement bar (desktop/tablet) */}
      <div className="hidden sm:block bg-[#70452F] text-[#F5EBDD] text-xs py-1.5 px-4 text-center tracking-wide">
        Freshly baked every morning · Open daily from 8:00 AM · Complimentary delivery above ₹799
      </div>

      {/* Main Header Tier: Search left, Centered Brand Logo, Order Online & Bag right */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] grid grid-cols-3 items-center">
        {/* Left: Search + Mobile Drawer Trigger */}
        <div className="flex items-center gap-2 justify-self-start">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden w-10 h-10 rounded-full flex items-center justify-center text-[#29221E] hover:bg-[#F5EBDD] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search bakery menu"
            className="inline-flex items-center gap-2 px-3 py-2 rounded-full text-sm text-[#29221E]/80 hover:text-[#70452F] hover:bg-[#F5EBDD]/70 transition-colors cursor-pointer"
          >
            <Search className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
            <span className="hidden md:inline text-xs font-medium">Search</span>
          </button>
        </div>

        {/* Center: Brand Logo */}
        <div className="justify-self-center">
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            aria-label="Tosty Café & Bakery Home"
            className="cursor-pointer py-1 px-2 rounded-xl hover:opacity-90 transition-opacity"
          >
            <BrandLogo variant="dark" size="md" />
          </button>
        </div>

        {/* Right: Cart & Order Online CTA */}
        <div className="flex items-center gap-2.5 justify-self-end">
          <button
            type="button"
            onClick={openDrawer}
            aria-label={`Open shopping bag, ${totalItems} items`}
            className="relative inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-sm font-medium text-[#29221E] hover:bg-[#F5EBDD] transition-colors cursor-pointer whitespace-nowrap"
          >
            <ShoppingBag className="w-[18px] h-[18px] text-[#70452F]" />
            <span className="text-xs font-semibold tabular-nums">
              {totalItems}
            </span>
          </button>

          <Button
            variant="primary"
            size="sm"
            onClick={() => handleNavClick('order-online')}
            className="hidden sm:inline-flex"
          >
            Order Online
          </Button>
        </div>
      </div>

      {/* Navigation Bar Below Main Header (Desktop) */}
      <nav
        aria-label="Primary navigation"
        className="hidden lg:flex items-center justify-center gap-8 py-2.5 px-6 border-t border-[#70452F]/10 bg-[#FAF7F1]"
      >
        {NAV_LINKS.map((link) => {
          const isActive = currentPage === link.route;
          return (
            <button
              key={link.route}
              type="button"
              onClick={() => handleNavClick(link.route)}
              className={`relative py-1 text-[13px] font-medium tracking-wide transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                isActive
                  ? 'text-[#70452F]'
                  : 'text-[#29221E]/75 hover:text-[#70452F]'
              }`}
            >
              {link.label}
              <span
                className={`absolute left-0 right-0 bottom-0 h-[1.5px] bg-[#70452F] transition-transform duration-200 origin-center ${
                  isActive ? 'scale-x-100' : 'scale-x-0'
                }`}
              />
            </button>
          );
        })}
      </nav>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#70452F]/12 bg-[#FAF7F1] px-4 py-4 shadow-lg">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1 mb-4">
            {NAV_LINKS.map((link) => {
              const isActive = currentPage === link.route;
              return (
                <button
                  key={link.route}
                  type="button"
                  onClick={() => handleNavClick(link.route)}
                  className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#F5EBDD] text-[#70452F]'
                      : 'text-[#29221E] hover:bg-[#F5EBDD]/60'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>
          <Button
            variant="primary"
            fullWidth
            onClick={() => handleNavClick('order-online')}
          >
            Order Online
          </Button>
        </div>
      )}
    </header>
  );
}
