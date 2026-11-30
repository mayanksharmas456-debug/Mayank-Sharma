import React from 'react';
import {
  Award,
  ChefHat,
  Clock,
  HeartHandshake,
  ShieldCheck,
  Wheat,
} from 'lucide-react';
import { BAKERY_IMAGES } from '../data/bakeryData';
import { PageRoute } from '../types';
import { PromoBanner } from '../components/PromoBanner';
import { SafeImage } from '../components/SafeImage';

interface WhyChooseUsPageProps {
  onNavigate: (page: PageRoute) => void;
}

export function WhyChooseUsPage({ onNavigate }: WhyChooseUsPageProps) {
  const differentiators = [
    {
      index: '01',
      title: 'Freshly Prepared Every Day',
      description:
        'Nothing is frozen or held overnight. Our ovens fire at 4:30 AM so breads, buns, and croissants arrive on the counter still radiating gentle warmth.',
      icon: Clock,
    },
    {
      index: '02',
      title: 'Premium Quality Ingredients',
      description:
        'We bake with unbleached stone-milled wheat, European-style cultured butter, Madagascar vanilla pods, and 70% single-origin dark chocolate.',
      icon: Wheat,
    },
    {
      index: '03',
      title: 'Experienced Bakers',
      description:
        'Our pastry and boulangerie kitchen is led by bakers trained in classical French lamination and traditional slow-fermented sourdough craft.',
      icon: ChefHat,
    },
    {
      index: '04',
      title: 'Authentic Taste',
      description:
        'Clean, balanced flavours without excessive sugar or artificial syrups—allowing toasted butter, caramelized crust, and espresso terroir to shine.',
      icon: Award,
    },
    {
      index: '05',
      title: 'Hygienic Preparation',
      description:
        'FSSAI-certified open bakehouse maintained with stainless steel prep surfaces, temperature-monitored proofing rooms, and sealed delivery packaging.',
      icon: ShieldCheck,
    },
    {
      index: '06',
      title: 'Customer Satisfaction',
      description:
        'From remembering your morning milk preference to tailoring an eggless celebration cake, thoughtful hospitality guides every interaction.',
      icon: HeartHandshake,
    },
  ];

  return (
    <div>
      {/* Header */}
      <section className="bg-[#F5EBDD] border-b border-[#70452F]/10 py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs tracking-[0.18em] uppercase text-[#A66B43] font-semibold">
                The Tosty Standard
              </p>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#29221E] leading-tight">
                What Makes Tosty Different,{' '}
                <span className="font-serif italic font-normal text-[#70452F]">
                  Every Single Morning
                </span>
              </h1>
              <p className="text-base text-[#29221E]/75 max-w-2xl leading-relaxed">
                Great cafés are built on quiet habits repeated well: patient fermentation, disciplined roasting, spotless kitchens, and genuine warmth at the counter.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-lg border-4 border-[#FAF7F1]">
                <SafeImage
                  src={BAKERY_IMAGES.butterCroissant}
                  alt="Honeycomb crumb inside a freshly baked French butter croissant"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6 Pillars Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {differentiators.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.title}
                className="flex flex-col bg-white rounded-2xl border border-[#70452F]/10 p-7 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#70452F]/8"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="w-11 h-11 rounded-2xl bg-[#F5EBDD] flex items-center justify-center text-[#70452F]">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-semibold text-[#A66B43] tabular-nums">
                    {item.index}
                  </span>
                </div>
                <h2 className="text-lg font-semibold text-[#29221E] mb-2.5">
                  {item.title}
                </h2>
                <p className="text-sm text-[#29221E]/75 leading-relaxed">
                  {item.description}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      {/* Craft Proof Visual Split */}
      <section className="bg-[#F5EBDD]/65 border-y border-[#70452F]/10 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="aspect-[4/3] rounded-3xl overflow-hidden border-4 border-[#FAF7F1] shadow-md">
              <SafeImage
                src={BAKERY_IMAGES.coffeeBeverages}
                alt="Handcrafted specialty coffee bar at Tosty"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="space-y-4 sm:pl-4">
              <p className="text-xs tracking-[0.18em] uppercase text-[#A66B43] font-semibold">
                Precision Meets Warmth
              </p>
              <h2 className="text-2xl sm:text-3xl font-semibold text-[#29221E]">
                Tested at dawn before the doors open
              </h2>
              <p className="text-base text-[#29221E]/75 leading-relaxed">
                Every espresso dial-in is tasted for sweetness and body before our first guest walks in at 8:00 AM. Combined with daily bake schedules posted at the counter, you always know what just stepped out of the oven.
              </p>
            </div>
          </div>
        </div>
      </section>

      <PromoBanner onOrderNow={() => onNavigate('order-online')} />
    </div>
  );
}
