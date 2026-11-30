import React from 'react';
import { ArrowRight } from 'lucide-react';
import { BAKERY_IMAGES } from '../data/bakeryData';
import { PageRoute } from '../types';
import { Button } from '../components/Button';
import { PromoBanner } from '../components/PromoBanner';
import { SafeImage } from '../components/SafeImage';

interface AboutPageProps {
  onNavigate: (page: PageRoute) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div>
      {/* Hero Editorial Intro */}
      <section className="bg-[#F5EBDD] border-b border-[#70452F]/10 py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs tracking-[0.18em] uppercase text-[#A66B43] font-semibold">
                Our Story · Est. 2019
              </p>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#29221E] leading-tight">
                Born from a love of{' '}
                <span className="font-serif italic font-normal text-[#70452F]">
                  warm bread &amp; unhurried mornings.
                </span>
              </h1>
              <p className="text-base text-[#29221E]/75 leading-relaxed">
                Tosty Café &amp; Bakery began in a sunlit corner of Bandra West with a single stone deck oven, a wild sourdough starter named “Malt”, and a simple conviction: great baking cannot be rushed.
              </p>
              <p className="text-base text-[#29221E]/75 leading-relaxed">
                Every morning at 4:30 AM, our kitchen lights flicker on. Croissant dough is proofed, loaves are scored by hand, and single-origin espresso is dialled in so the neighbourhood wakes up to warmth.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-xl shadow-[#70452F]/12 border-4 border-[#FAF7F1]">
                <SafeImage
                  src={BAKERY_IMAGES.artisanDough}
                  alt="Head baker shaping sourdough loaves at Tosty"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white rounded-3xl border border-[#70452F]/10 p-8 sm:p-10">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#A66B43]">
              01 · Our Mission
            </span>
            <h2 className="text-2xl font-semibold text-[#29221E] mt-2 mb-4">
              Honest ingredients, baked fresh every single day
            </h2>
            <p className="text-base text-[#29221E]/75 leading-relaxed">
              We bake exclusively in small daily batches using unbleached stone-ground flours, real cultured butter, and whole spices—never relying on artificial improvers, preservatives, or shortcuts. Every item unsold at closing is shared with local community kitchens.
            </p>
          </div>

          <div className="bg-white rounded-3xl border border-[#70452F]/10 p-8 sm:p-10">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#A66B43]">
              02 · Our Vision
            </span>
            <h2 className="text-2xl font-semibold text-[#29221E] mt-2 mb-4">
              A welcoming third place for every neighbourhood
            </h2>
            <p className="text-base text-[#29221E]/75 leading-relaxed">
              We envision Tosty as more than a café—a familiar refuge between home and work where solo readers, creative teams, and families gather over flaky pastries and thoughtfully roasted Indian coffee.
            </p>
          </div>
        </div>
      </section>

      {/* Passion for Baking */}
      <section className="bg-[#F5EBDD]/65 border-y border-[#70452F]/10 py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-lg border-4 border-[#FAF7F1]">
                <SafeImage
                  src={BAKERY_IMAGES.freshBreads}
                  alt="Artisan sourdough loaves, baguettes, and focaccia"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2 space-y-5">
              <p className="text-xs tracking-[0.18em] uppercase text-[#A66B43] font-semibold">
                Our Passion for Baking
              </p>
              <h2 className="text-3xl font-semibold text-[#29221E] leading-tight">
                36-hour fermentation &amp; 27 buttery layers
              </h2>
              <p className="text-base text-[#29221E]/75 leading-relaxed">
                Our sourdoughs rest for 36 hours in temperature-controlled proofing boxes to develop complex acidity, blistered crusts, and gentle digestibility. Meanwhile, our viennoiserie undergoes a three-day cold lamination cycle so every croissant shatters delicately at first bite.
              </p>
              <div className="pt-2">
                <Button variant="primary" onClick={() => onNavigate('menu')}>
                  <span>Explore Today’s Bake</span>
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Café Atmosphere */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5 space-y-5">
            <p className="text-xs tracking-[0.18em] uppercase text-[#A66B43] font-semibold">
              Our Café Atmosphere
            </p>
            <h2 className="text-3xl font-semibold text-[#29221E] leading-tight">
              Sunlit plaster walls, oak tables &amp; quiet warmth
            </h2>
            <p className="text-base text-[#29221E]/75 leading-relaxed">
              Designed with natural linen, caramel leather banquettes, hand-thrown ceramic tableware, and greenery framed by arched windows, our dining room invites you to linger as long as you wish.
            </p>
            <Button variant="outline" onClick={() => onNavigate('contact')}>
              <span>Visit Us in Bandra West</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>

          <div className="lg:col-span-7">
            <div className="aspect-[16/9] rounded-3xl overflow-hidden shadow-xl shadow-[#70452F]/12">
              <SafeImage
                src={BAKERY_IMAGES.cafeInterior}
                alt="Sunlit interior of Tosty Café & Bakery"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <PromoBanner onOrderNow={() => onNavigate('order-online')} />
    </div>
  );
}
