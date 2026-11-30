import React from 'react';
import { ArrowRight } from 'lucide-react';
import { FeaturedCategory, MenuCategory } from '../types';
import { SafeImage } from './SafeImage';

interface CategoryCardProps {
  category: FeaturedCategory;
  onSelect: (targetCategory: MenuCategory) => void;
}

export function CategoryCard({ category, onSelect }: CategoryCardProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(category.targetCategory)}
      className="group text-left flex flex-col bg-white rounded-2xl border border-[#70452F]/10 overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#70452F]/8 cursor-pointer"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F5EBDD]">
        <SafeImage
          src={category.image}
          alt={category.title}
          fallbackTitle={category.title}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <span className="text-xs text-[#A66B43] font-medium mb-1">
          {category.itemCountLabel}
        </span>
        <div className="flex items-center justify-between gap-2 mb-1.5">
          <h3 className="text-base font-semibold text-[#29221E]">
            {category.title}
          </h3>
          <ArrowRight className="w-4 h-4 text-[#70452F] transition-transform duration-150 group-hover:translate-x-1 shrink-0" />
        </div>
        <p className="text-sm text-[#29221E]/70 leading-relaxed">
          {category.subtitle}
        </p>
      </div>
    </button>
  );
}
