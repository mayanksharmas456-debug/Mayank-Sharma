import React, { useState } from 'react';
import { Check, Instagram, Mail, MapPin, Phone } from 'lucide-react';
import { CAFE_CONTACT } from '../data/bakeryData';
import { submitLead } from '../lib/api';
import { MenuCategory, PageRoute } from '../types';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
  onSelectCategory: (category: MenuCategory) => void;
}

export function Footer({ onNavigate, onSelectCategory }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [isSubscribing, setIsSubscribing] = useState(false);
  const [subscribeError, setSubscribeError] = useState('');

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setIsSubscribing(true);
    setSubscribeError('');
    try {
      await submitLead({
        source: 'newsletter',
        email: email.trim(),
      });
      setSubscribed(true);
      setEmail('');
    } catch (err) {
      setSubscribeError(
        err instanceof Error ? err.message : 'Unable to subscribe right now.'
      );
    } finally {
      setIsSubscribing(false);
    }
  };

  const quickLinks: { label: string; route: PageRoute }[] = [
    { label: 'Home', route: 'home' },
    { label: 'Services', route: 'services' },
    { label: 'About Us', route: 'about' },
    { label: 'Customer Reviews', route: 'reviews' },
    { label: 'Why Choose Us', route: 'why-us' },
    { label: 'Contact', route: 'contact' },
    { label: 'Design System', route: 'design-system' },
  ];

  const menuCategories: MenuCategory[] = [
    'Coffee & Tea',
    'Breads',
    'Cakes',
    'Pastries',
    'Sandwiches',
    'Cold Beverages',
  ];

  return (
    <footer className="bg-[#29221E] text-[#F5EBDD] border-t border-[#70452F]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand & Newsletter */}
          <div className="lg:col-span-4 space-y-5">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="cursor-pointer text-left"
            >
              <BrandLogo variant="light" size="md" />
            </button>
            <p className="text-sm text-[#F5EBDD]/75 leading-relaxed max-w-sm">
              A warm neighbourhood bakery and specialty coffee house crafting slow-fermented breads, buttery viennoiserie, and estate-roasted brews every day.
            </p>

            <div className="pt-2">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#F5EBDD]/90 mb-2.5">
                Morning Oven Dispatch
              </p>
              {subscribed ? (
                <div className="inline-flex items-center gap-2 rounded-xl bg-[#70452F]/40 border border-[#A66B43]/50 px-4 py-2.5 text-xs text-[#F5EBDD]">
                  <Check className="w-4 h-4 text-[#A66B43]" />
                  <span>Thank you! Seasonal menu notes will arrive in your inbox.</span>
                </div>
              ) : (
                <div className="space-y-2 max-w-sm">
                  <form onSubmit={handleSubscribe} className="flex gap-2">
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email"
                      aria-label="Email address for newsletter"
                      className="flex-1 min-w-0 rounded-full bg-[#FAF7F1]/10 border border-[#F5EBDD]/20 px-4 py-2 text-xs text-[#FAF7F1] placeholder:text-[#F5EBDD]/45 focus:border-[#A66B43] focus:outline-none"
                    />
                    <button
                      type="submit"
                      disabled={isSubscribing}
                      className="rounded-full bg-[#A66B43] hover:bg-[#8E5936] text-[#FAF7F1] px-4 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 disabled:opacity-60"
                    >
                      {isSubscribing ? 'Saving...' : 'Subscribe'}
                    </button>
                  </form>
                  {subscribeError && (
                    <p className="text-xs text-red-300">{subscribeError}</p>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold tracking-wider uppercase text-[#F5EBDD]/60 mb-4">
              Explore
            </h3>
            <ul className="space-y-2.5">
              {quickLinks.map((item) => (
                <li key={item.route}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.route)}
                    className="text-sm text-[#F5EBDD]/80 hover:text-white transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Menu Categories */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-wider uppercase text-[#F5EBDD]/60 mb-4">
              Our Menu
            </h3>
            <ul className="grid grid-cols-2 lg:grid-cols-1 gap-2.5">
              {menuCategories.map((category) => (
                <li key={category}>
                  <button
                    type="button"
                    onClick={() => onSelectCategory(category)}
                    className="text-sm text-[#F5EBDD]/80 hover:text-white transition-colors cursor-pointer"
                  >
                    {category}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Opening Hours */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-semibold tracking-wider uppercase text-[#F5EBDD]/60">
              Visit &amp; Hours
            </h3>
            <div className="space-y-2.5 text-sm text-[#F5EBDD]/80">
              <p className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#A66B43] shrink-0 mt-0.5" />
                <span>
                  {CAFE_CONTACT.addressLine1}, {CAFE_CONTACT.addressLine2}
                </span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#A66B43] shrink-0" />
                <span>{CAFE_CONTACT.phone}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#A66B43] shrink-0" />
                <span>{CAFE_CONTACT.email}</span>
              </p>
            </div>

            <div className="pt-2 border-t border-[#F5EBDD]/10 space-y-1 text-xs text-[#F5EBDD]/70">
              {CAFE_CONTACT.hours.map((h) => (
                <div key={h.day} className="flex justify-between gap-2">
                  <span>{h.day}</span>
                  <span className="tabular-nums text-[#F5EBDD]/90">{h.time}</span>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-3 pt-1">
              <a
                href="#instagram"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('contact');
                }}
                aria-label="Tosty on Instagram"
                className="inline-flex items-center gap-1.5 text-xs text-[#F5EBDD]/80 hover:text-white transition-colors"
              >
                <Instagram className="w-4 h-4 text-[#A66B43]" />
                <span>@tostycafebakery</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#F5EBDD]/12 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F5EBDD]/55">
          <p>© {new Date().getFullYear()} Tosty Café &amp; Bakery. All rights reserved.</p>
          <p>Freshly baked daily in Bandra West, Mumbai.</p>
        </div>
      </div>
    </footer>
  );
}
