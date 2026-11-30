import React from 'react';
import { Star } from 'lucide-react';
import { ReviewItem } from '../types';

interface ReviewCardProps {
  review: ReviewItem;
}

export function ReviewCard({ review }: ReviewCardProps) {
  return (
    <article className="flex flex-col justify-between bg-white rounded-2xl border border-[#70452F]/10 p-6 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:shadow-[#70452F]/8">
      <div>
        <div className="flex items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-1" aria-label={`${review.rating} out of 5 stars`}>
            {Array.from({ length: 5 }).map((_, idx) => (
              <Star
                key={idx}
                className={`w-4 h-4 ${
                  idx < review.rating
                    ? 'fill-[#A66B43] text-[#A66B43]'
                    : 'text-[#70452F]/20'
                }`}
              />
            ))}
          </div>
          <span className="text-xs text-[#29221E]/55">{review.date}</span>
        </div>

        <p className="text-sm sm:text-[15px] text-[#29221E]/85 leading-relaxed mb-4">
          “{review.comment}”
        </p>
      </div>

      <div className="pt-4 border-t border-[#70452F]/8 flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-[#F5EBDD] border border-[#70452F]/15 flex items-center justify-center text-xs font-semibold text-[#70452F] shrink-0">
          {review.initials}
        </div>
        <div className="min-w-0">
          <p className="text-sm font-semibold text-[#29221E] truncate">
            {review.name}
          </p>
          <p className="text-xs text-[#29221E]/60 truncate">
            {review.role} · {review.orderedItem}
          </p>
        </div>
      </div>
    </article>
  );
}
