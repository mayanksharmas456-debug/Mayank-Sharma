import React from 'react';
import { ArrowRight, Award, Coffee, Sparkles, Star, Sun, Wheat } from 'lucide-react';
import {
  BAKERY_IMAGES,
  FEATURED_CATEGORIES,
  MENU_ITEMS,
} from '../data/bakeryData';
import { MenuCategory, PageRoute, ReviewItem } from '../types';
import { Button } from '../components/Button';
import { CategoryCard } from '../components/CategoryCard';
import { LoyaltySection } from '../components/LoyaltySection';
import { ProductCard } from '../components/ProductCard';
import { PromoBanner } from '../components/PromoBanner';
import { ReviewCard } from '../components/ReviewCard';
import { SafeImage } from '../components/SafeImage';

interface HomePageProps {
  reviews: ReviewItem[];
  onNavigate: (page: PageRoute) => void;
  onSelectCategory: (category: MenuCategory) => void;
}

export function HomePage({
  reviews,
  onNavigate,
  onSelectCategory,
}: HomePageProps) {
  const bestSellers = MENU_ITEMS.filter((item) => item.isBestSeller).slice(0, 6);
  const featuredReviews = reviews.slice(0, 3);

  const pillars = [
    {
      index: '01 / Sourcing',
      title: 'Fresh Ingredients',
      description:
        'Stone-milled unbleached flour, cultured grass-fed butter, and seasonal berries sourced daily from trusted farms.',
      icon: Wheat,
    },
    {
      index: '02 / Craft',
      title: 'Expert Bakers',
      description:
        'Long cold fermentation and hand-laminated pastry doughs shaped at dawn by classically trained bakers.',
      icon: Award,
    },
    {
      index: '03 / Roasting',
      title: 'Quality Coffee',
      description:
        'Single-estate Chikmagalur and Coorg Arabica beans roasted in small weekly batches for balanced sweetness.',
      icon: Coffee,
    },
    {
      index: '04 / Space',
      title: 'Comfortable Ambience',
      description:
        'Sunlit arched windows, warm oak tables, and calm acoustics designed for unhurried mornings and conversation.',
      icon: Sun,
    },
  ];

  return (
    <div>
      {/* 1. Hero Section: Full-width warm interior backdrop + signature arch showcase */}
      <section className="relative overflow-hidden bg-[#F5EBDD]">
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <SafeImage
            src={BAKERY_IMAGES.cafeInterior}
            alt=""
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#F5EBDD] via-[#F5EBDD]/90 to-[#F5EBDD]/75" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Hero Copy */}
            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs tracking-[0.2em] uppercase text-[#70452F] font-semibold">
                Tosty Café &amp; Bakery · Neighbourhood Bakehouse
              </p>

              <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-semibold tracking-[-0.02em] text-[#29221E] leading-[1.08]">
                Freshly Baked,{' '}
                <span className="font-serif italic font-normal text-[#70452F] block sm:inline">
                  Perfectly Brewed.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-[#29221E]/75 leading-relaxed max-w-xl">
                Experience the warmth of freshly baked delights and handcrafted coffee. From golden flaky croissants to slow-fermented sourdough, every morning starts warm at Tosty.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <Button
                  variant="primary"
                  size="lg"
                  onClick={() => onNavigate('menu')}
                >
                  <span>Explore Our Menu</span>
                  <ArrowRight className="w-4 h-4" />
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => onNavigate('order-online')}
                >
                  Order Online
                </Button>
              </div>

              <p className="text-xs text-[#29221E]/60 pt-2">
                Open daily from 8:00 AM · Bandra West, Mumbai
              </p>
            </div>

            {/* Signature Arch Hero Frame inspired by reference */}
            <div className="lg:col-span-6 flex justify-center lg:justify-end">
              <div className="relative w-full max-w-[520px] aspect-[4/3] rounded-t-[190px] rounded-b-3xl overflow-hidden shadow-2xl shadow-[#70452F]/15 border-4 border-[#FAF7F1]">
                <SafeImage
                  src={BAKERY_IMAGES.heroLatteCroissant}
                  alt="Warm latte art in stoneware cup beside golden butter croissants at Tosty Café"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Featured Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs tracking-[0.18em] uppercase text-[#A66B43] font-semibold mb-2">
              Daily Selection
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold text-[#29221E]">
              Crafted across four signature counters
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('menu')}
            className="text-sm font-medium text-[#70452F] hover:underline inline-flex items-center gap-1.5 cursor-pointer self-start sm:self-auto"
          >
            <span>Browse full menu</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURED_CATEGORIES.map((category) => (
            <CategoryCard
              key={category.id}
              category={category}
              onSelect={onSelectCategory}
            />
          ))}
        </div>
      </section>

      {/* 3. Our Best Sellers */}
      <section className="bg-white/60 border-y border-[#70452F]/8 py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs tracking-[0.18em] uppercase text-[#A66B43] font-semibold mb-2">
                Guest Favourites
              </p>
              <h2 className="text-2xl sm:text-3xl font-semibold text-[#29221E]">
                Our Best Sellers
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('menu')}
              className="text-sm font-medium text-[#70452F] hover:underline inline-flex items-center gap-1.5 cursor-pointer self-start sm:self-auto"
            >
              <span>View the full menu</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {bestSellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. About Tosty Editorial Section */}
      <section className="bg-[#F5EBDD] py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6">
              <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-xl shadow-[#70452F]/12 border-4 border-[#FAF7F1]">
                <SafeImage
                  src={BAKERY_IMAGES.artisanDough}
                  alt="Tosty baker kneading artisan sourdough dough on a flour-dusted oak bench"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs tracking-[0.18em] uppercase text-[#A66B43] font-semibold">
                About Tosty · Slow Craft
              </p>
              <h2 className="text-3xl sm:text-4xl font-semibold text-[#29221E] leading-tight">
                Some things are worth{' '}
                <span className="font-serif italic font-normal text-[#70452F]">
                  slowing down for.
                </span>
              </h2>
              <p className="text-base text-[#29221E]/75 leading-relaxed">
                The first loaf out of the deck oven at sunrise. The warm aroma of freshly ground Chikmagalur beans. That unhurried conversation over a butter-flaked pastry.
              </p>
              <p className="text-base text-[#29221E]/75 leading-relaxed">
                Tosty Café &amp; Bakery is our love letter to simple, honest pleasures—baked in small batches with natural fermentation and brewed with care.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Button variant="primary" onClick={() => onNavigate('about')}>
                  <span>Get to Know Us</span>
                  <ArrowRight className="w-4 h-4" />
                </Button>
                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="text-sm font-medium text-[#70452F] hover:underline cursor-pointer"
                >
                  Explore Catering &amp; Services
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Why Customers Love Us */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs tracking-[0.18em] uppercase text-[#A66B43] font-semibold mb-2">
            Good Things, Done Properly
          </p>
          <h2 className="text-2xl sm:text-3xl font-semibold text-[#29221E]">
            Why Customers Love Us
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="flex flex-col bg-white rounded-2xl border border-[#70452F]/10 p-6 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-medium text-[#A66B43]">
                    {pillar.index}
                  </span>
                  <div className="w-9 h-9 rounded-full bg-[#F5EBDD] flex items-center justify-center text-[#70452F]">
                    <Icon className="w-4 h-4" />
                  </div>
                </div>
                <h3 className="text-base font-semibold text-[#29221E] mb-2">
                  {pillar.title}
                </h3>
                <p className="text-sm text-[#29221E]/70 leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 6. Customer Reviews Spotlight */}
      <section className="bg-[#F5EBDD]/70 border-y border-[#70452F]/8 py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Editorial Pull Quote inspired by reference */}
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-flex items-center gap-1 mb-4" aria-label="5 star rating">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-[#A66B43] text-[#A66B43]" />
              ))}
            </div>
            <blockquote className="font-serif italic text-2xl sm:text-3xl lg:text-4xl text-[#70452F] leading-snug mb-3">
              “The kind of place that turns a quick coffee into your favourite part of the day.”
            </blockquote>
            <p className="text-xs tracking-wider uppercase text-[#29221E]/60">
              Rated 4.9 / 5 by over 1,400 local bakery guests
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {featuredReviews.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>

          <div className="text-center">
            <Button variant="outline" onClick={() => onNavigate('reviews')}>
              <span>Read All Guest Reviews</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* 7. Loyalty Program Section */}
      <LoyaltySection onOrderNow={() => onNavigate('order-online')} />

      {/* 8. Call to Action */}
      <PromoBanner
        onOrderNow={() => onNavigate('order-online')}
        onSecondaryAction={() => onNavigate('menu')}
      />
    </div>
  );
}
