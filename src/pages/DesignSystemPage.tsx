import React from 'react';
import { FEATURED_CATEGORIES, INITIAL_REVIEWS, MENU_ITEMS } from '../data/bakeryData';
import { PageRoute } from '../types';
import { BrandLogo } from '../components/BrandLogo';
import { Button } from '../components/Button';
import { CategoryCard } from '../components/CategoryCard';
import { InputField, TextareaField } from '../components/InputField';
import { ProductCard } from '../components/ProductCard';
import { PromoBanner } from '../components/PromoBanner';
import { ReviewCard } from '../components/ReviewCard';

interface DesignSystemPageProps {
  onNavigate: (page: PageRoute) => void;
}

export function DesignSystemPage({ onNavigate }: DesignSystemPageProps) {
  const palette = [
    { name: 'Primary Warm Cream', hex: '#F5EBDD', usage: 'Editorial bands & card frames' },
    { name: 'Secondary Coffee Brown', hex: '#70452F', usage: 'Primary buttons, brand logo & accents' },
    { name: 'Caramel Toasted Accent', hex: '#A66B43', usage: 'Kickers, star ratings & warm highlights' },
    { name: 'Off-White Canvas', hex: '#FAF7F1', usage: 'Global page background' },
    { name: 'Dark Espresso Ink', hex: '#29221E', usage: 'Headings, body text & dark footer' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-16">
      {/* Header */}
      <div className="border-b border-[#70452F]/12 pb-8">
        <p className="text-xs tracking-[0.18em] uppercase text-[#A66B43] font-semibold mb-2">
          Brand Architecture
        </p>
        <h1 className="text-3xl sm:text-4xl font-semibold text-[#29221E] mb-3">
          Tosty Design System &amp; Reusable Components
        </h1>
        <p className="text-base text-[#29221E]/75 max-w-2xl">
          Unified colour palette, typography pairings, spacing tokens, and interactive UI components shared across all pages of Tosty Café &amp; Bakery.
        </p>
      </div>

      {/* 1. Colour Palette */}
      <section className="space-y-5">
        <h2 className="text-xl font-semibold text-[#29221E]">01. Colour Palette</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {palette.map((swatch) => (
            <div
              key={swatch.hex}
              className="bg-white rounded-2xl border border-[#70452F]/10 overflow-hidden"
            >
              <div
                className="h-24 w-full border-b border-[#70452F]/10"
                style={{ backgroundColor: swatch.hex }}
              />
              <div className="p-4">
                <p className="text-sm font-semibold text-[#29221E]">{swatch.name}</p>
                <p className="text-xs font-mono text-[#70452F] mt-0.5">{swatch.hex}</p>
                <p className="text-xs text-[#29221E]/65 mt-1">{swatch.usage}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Typography & Logo */}
      <section className="space-y-5">
        <h2 className="text-xl font-semibold text-[#29221E]">
          02. Typography &amp; Brand Wordmark
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 bg-white rounded-3xl border border-[#70452F]/10 p-8">
          <div className="space-y-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#A66B43]">
              Brand Logo Variants
            </p>
            <div className="flex flex-wrap items-center gap-8">
              <div className="p-5 rounded-2xl bg-[#FAF7F1] border border-[#70452F]/10">
                <BrandLogo variant="dark" size="lg" />
              </div>
              <div className="p-5 rounded-2xl bg-[#29221E]">
                <BrandLogo variant="light" size="lg" />
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#A66B43]">
              Editorial &amp; Sans Scale
            </p>
            <p className="font-serif italic text-3xl text-[#70452F]">
              Cormorant Garamond Italic — Promotional Headlines
            </p>
            <p className="text-2xl font-semibold text-[#29221E]">
              Plus Jakarta Sans SemiBold — Section Headings
            </p>
            <p className="text-base text-[#29221E]/75">
              Plus Jakarta Sans Regular (16px) — Clean, legible body copy with tabular numerals (₹260 · ₹1,450).
            </p>
          </div>
        </div>
      </section>

      {/* 3. Buttons & Inputs */}
      <section className="space-y-5">
        <h2 className="text-xl font-semibold text-[#29221E]">
          03. Buttons &amp; Form Inputs
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 bg-white rounded-3xl border border-[#70452F]/10 p-8">
          <div className="space-y-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#A66B43]">
              Button Variants
            </p>
            <div className="flex flex-wrap gap-3">
              <Button variant="primary">Primary Coffee</Button>
              <Button variant="caramel">Caramel Accent</Button>
              <Button variant="secondary">Warm Cream</Button>
              <Button variant="outline">Outline</Button>
            </div>
          </div>

          <div className="space-y-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#A66B43]">
              Input Fields
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <InputField label="Guest Name" placeholder="Enter your name" />
              <InputField label="Email" type="email" placeholder="hello@tostycafe.in" />
            </div>
            <TextareaField label="Special Notes" rows={2} placeholder="Warm sourdough, extra crisp..." />
          </div>
        </div>
      </section>

      {/* 4. Cards Showcase */}
      <section className="space-y-5">
        <h2 className="text-xl font-semibold text-[#29221E]">
          04. Product, Category &amp; Review Cards
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          <ProductCard product={MENU_ITEMS[0]} showQuantityPicker />
          <CategoryCard
            category={FEATURED_CATEGORIES[0]}
            onSelect={() => onNavigate('menu')}
          />
          <ReviewCard review={INITIAL_REVIEWS[0]} />
        </div>
      </section>

      {/* 5. Promotional Banner */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-[#29221E]">
          05. Promotional Banner
        </h2>
        <PromoBanner onOrderNow={() => onNavigate('order-online')} />
      </section>
    </div>
  );
}
