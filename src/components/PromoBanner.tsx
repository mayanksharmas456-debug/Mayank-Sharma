import React from 'react';
import { ArrowRight } from 'lucide-react';
import { BAKERY_IMAGES } from '../data/bakeryData';
import { Button } from './Button';
import { SafeImage } from './SafeImage';

interface PromoBannerProps {
  onOrderNow: () => void;
  onSecondaryAction?: () => void;
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  ctaText?: string;
}

export function PromoBanner({
  onOrderNow,
  onSecondaryAction,
  eyebrow = 'Baked Fresh Daily',
  title = 'Your Favourite Treat Is Just a Click Away',
  subtitle = 'From crisp laminated croissants to single-origin flat whites, order warm artisan comforts straight to your table or doorstep.',
  ctaText = 'Order Now',
}: PromoBannerProps) {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch rounded-3xl overflow-hidden bg-[#70452F] text-[#FAF7F1] shadow-xl shadow-[#70452F]/15">
        <div className="lg:col-span-6 flex flex-col justify-center p-8 sm:p-12 lg:p-14">
          <span className="text-xs tracking-[0.18em] uppercase text-[#F5EBDD]/80 mb-3">
            {eyebrow}
          </span>
          <h2 className="font-serif italic text-3xl sm:text-4xl lg:text-[42px] leading-[1.15] text-[#FAF7F1] mb-4">
            {title}
          </h2>
          <p className="text-sm sm:text-base text-[#F5EBDD]/85 leading-relaxed mb-8 max-w-md">
            {subtitle}
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Button variant="cream" size="lg" onClick={onOrderNow}>
              <span>{ctaText}</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
            {onSecondaryAction && (
              <button
                type="button"
                onClick={onSecondaryAction}
                className="px-5 py-3 text-sm font-medium text-[#F5EBDD] hover:text-white underline underline-offset-4 cursor-pointer whitespace-nowrap"
              >
                Explore Menu
              </button>
            )}
          </div>
        </div>

        <div className="lg:col-span-6 relative min-h-[260px] lg:min-h-[380px]">
          <SafeImage
            src={BAKERY_IMAGES.cafeInterior}
            alt="Sunlit interior of Tosty Café & Bakery with oak tables and fresh bakes"
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
