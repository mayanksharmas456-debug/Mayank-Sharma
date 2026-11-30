import React, { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { MENU_CATEGORIES, MENU_ITEMS } from '../data/bakeryData';
import { MenuCategory } from '../types';
import { ProductCard } from '../components/ProductCard';
import { PromoBanner } from '../components/PromoBanner';

interface MenuPageProps {
  selectedCategory: MenuCategory;
  onSelectCategory: (category: MenuCategory) => void;
  initialSearch?: string;
  onOrderOnline: () => void;
}

export function MenuPage({
  selectedCategory,
  onSelectCategory,
  initialSearch = '',
  onOrderOnline,
}: MenuPageProps) {
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [dietaryFilter, setDietaryFilter] = useState<'All' | 'Eggless' | 'Vegan Option'>('All');

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      const matchCategory =
        selectedCategory === 'All Items' || item.category === selectedCategory;
      const matchDietary =
        dietaryFilter === 'All' || item.dietary === dietaryFilter;
      const matchQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchCategory && matchDietary && matchQuery;
    });
  }, [selectedCategory, dietaryFilter, searchQuery]);

  return (
    <div>
      {/* Page Header */}
      <section className="bg-[#F5EBDD] border-b border-[#70452F]/10 py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs tracking-[0.18em] uppercase text-[#A66B43] font-semibold mb-2">
            Baked &amp; Brewed Daily
          </p>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#29221E] mb-3">
                Our Bakery &amp; Café Menu
              </h1>
              <p className="text-base text-[#29221E]/75 max-w-xl">
                Every loaf, pastry, cake, and espresso is prepared in small batches throughout the day. All prices are in Indian Rupees (₹).
              </p>
            </div>

            {/* Search Input */}
            <div className="relative w-full md:w-80">
              <Search className="w-4 h-4 text-[#70452F]/60 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search menu items..."
                aria-label="Search menu items"
                className="w-full rounded-full bg-[#FAF7F1] border border-[#70452F]/20 pl-10 pr-9 py-2.5 text-sm text-[#29221E] placeholder:text-[#29221E]/45 focus:bg-white focus:border-[#70452F] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#29221E]/50 hover:text-[#29221E] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-[#70452F]/10">
          {/* Category Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {MENU_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => onSelectCategory(category)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#70452F] text-[#FAF7F1]'
                      : 'bg-[#F5EBDD]/75 text-[#29221E]/80 hover:bg-[#F5EBDD] hover:text-[#29221E]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Dietary Segmented Control */}
          <div className="inline-flex items-center gap-1 p-1 rounded-full bg-[#F5EBDD]/70 self-start lg:self-auto shrink-0">
            {(['All', 'Eggless', 'Vegan Option'] as const).map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => setDietaryFilter(opt)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  dietaryFilter === opt
                    ? 'bg-white text-[#70452F] shadow-sm'
                    : 'text-[#29221E]/70 hover:text-[#29221E]'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Menu Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-16">
        <div className="flex items-center justify-between mb-6 text-xs text-[#29221E]/65">
          <span>
            Showing <strong className="text-[#29221E] tabular-nums">{filteredItems.length}</strong> items in{' '}
            <strong className="text-[#70452F]">{selectedCategory}</strong>
          </span>
          {(selectedCategory !== 'All Items' || searchQuery || dietaryFilter !== 'All') && (
            <button
              type="button"
              onClick={() => {
                onSelectCategory('All Items');
                setSearchQuery('');
                setDietaryFilter('All');
              }}
              className="text-[#70452F] font-medium hover:underline cursor-pointer"
            >
              Reset all filters
            </button>
          )}
        </div>

        {filteredItems.length === 0 ? (
          <div className="bg-white rounded-3xl border border-[#70452F]/10 py-16 px-6 text-center">
            <h2 className="text-lg font-semibold text-[#29221E] mb-2">
              No matching menu items found
            </h2>
            <p className="text-sm text-[#29221E]/65 mb-6 max-w-md mx-auto">
              Try clearing your search or switching to All Items to explore our full daily bake list.
            </p>
            <button
              type="button"
              onClick={() => {
                onSelectCategory('All Items');
                setSearchQuery('');
                setDietaryFilter('All');
              }}
              className="px-5 py-2.5 rounded-full bg-[#70452F] text-[#FAF7F1] text-sm font-medium hover:bg-[#5A3624] cursor-pointer"
            >
              Show All Menu Items
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {filteredItems.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

      <PromoBanner
        eyebrow="Custom Orders &amp; Hampers"
        title="Planning a celebration or office morning?"
        subtitle="Pre-order artisan pastry boxes, custom celebration cakes, or chilled cold brew bottles with seamless doorstep delivery."
        ctaText="Order Online"
        onOrderNow={onOrderOnline}
      />
    </div>
  );
}
