import React, { useState } from 'react';
import { CheckCircle2, Star } from 'lucide-react';
import { ReviewItem } from '../types';
import { submitReview } from '../lib/api';
import { Button } from '../components/Button';
import { InputField, TextareaField } from '../components/InputField';
import { ReviewCard } from '../components/ReviewCard';

interface ReviewsPageProps {
  reviews: ReviewItem[];
  onAddReview: (review: ReviewItem) => void;
}

export function ReviewsPage({ reviews, onAddReview }: ReviewsPageProps) {
  const [ratingFilter, setRatingFilter] = useState<'all' | 5 | 4>('all');
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [orderedItem, setOrderedItem] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const avgRating =
    reviews.length > 0
      ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
      : '4.9';

  const filteredReviews =
    ratingFilter === 'all'
      ? reviews
      : reviews.filter((r) => r.rating === ratingFilter);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !comment.trim()) return;
    setIsSubmitting(true);
    setSubmitError('');

    try {
      const { review } = await submitReview({
        name: name.trim(),
        role: role.trim() || 'Café Guest',
        orderedItem: orderedItem.trim() || 'Bakery & Coffee Selection',
        rating,
        comment: comment.trim(),
      });
      onAddReview(review);
      setName('');
      setRole('');
      setOrderedItem('');
      setRating(5);
      setComment('');
      setSubmitted(true);
    } catch (err) {
      setSubmitError(
        err instanceof Error ? err.message : 'Unable to publish review right now.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      {/* Rating Overview Header */}
      <section className="bg-[#F5EBDD] border-b border-[#70452F]/10 py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs tracking-[0.18em] uppercase text-[#A66B43] font-semibold">
                Guest Voices
              </p>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#29221E]">
                Loved by Neighbourhood Regulars &amp; Coffee Purists
              </h1>
              <p className="text-base text-[#29221E]/75 max-w-2xl leading-relaxed">
                Every review reflects real mornings spent at our oak tables, custom celebration cakes, and doorstep deliveries across Mumbai.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-white rounded-3xl border border-[#70452F]/10 p-6 sm:p-8 shadow-sm">
                <div className="flex items-baseline gap-3 mb-2">
                  <span className="text-5xl font-semibold text-[#70452F] tabular-nums">
                    {avgRating}
                  </span>
                  <span className="text-sm text-[#29221E]/60">out of 5.0</span>
                </div>
                <div className="flex items-center gap-1 mb-4">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 fill-[#A66B43] text-[#A66B43]"
                    />
                  ))}
                </div>
                <p className="text-xs text-[#29221E]/70 mb-5">
                  Based on <strong className="tabular-nums">{1420 + reviews.length}</strong> verified guest reviews
                </p>

                <div className="space-y-2 text-xs">
                  {[
                    { label: '5 Stars', pct: 92 },
                    { label: '4 Stars', pct: 7 },
                    { label: '3 Stars', pct: 1 },
                  ].map((row) => (
                    <div key={row.label} className="flex items-center gap-3">
                      <span className="w-14 text-[#29221E]/75">{row.label}</span>
                      <div className="flex-1 h-2 rounded-full bg-[#F5EBDD] overflow-hidden">
                        <div
                          className="h-full bg-[#A66B43] rounded-full"
                          style={{ width: `${row.pct}%` }}
                        />
                      </div>
                      <span className="w-9 text-right tabular-nums text-[#29221E]/65">
                        {row.pct}%
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter & Review Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <h2 className="text-2xl font-semibold text-[#29221E]">
            Recent Guest Testimonials
          </h2>
          <div className="inline-flex items-center gap-1 p-1 rounded-full bg-[#F5EBDD]">
            {[
              { id: 'all', label: 'All Ratings' },
              { id: 5, label: '5 Stars' },
              { id: 4, label: '4 Stars' },
            ].map((tab) => (
              <button
                key={tab.label}
                type="button"
                onClick={() => setRatingFilter(tab.id as 'all' | 5 | 4)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                  ratingFilter === tab.id
                    ? 'bg-white text-[#70452F] shadow-sm'
                    : 'text-[#29221E]/70 hover:text-[#29221E]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {filteredReviews.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>

        {/* Interactive Write a Review Form */}
        <div className="max-w-3xl mx-auto bg-white rounded-3xl border border-[#70452F]/12 p-8 sm:p-10">
          <div className="mb-6">
            <p className="text-xs tracking-[0.18em] uppercase text-[#A66B43] font-semibold mb-1">
              Share Your Visit
            </p>
            <h3 className="text-2xl font-semibold text-[#29221E]">
              Leave a Review for Tosty
            </h3>
          </div>

          {submitted ? (
            <div className="rounded-2xl bg-[#F5EBDD]/60 border border-[#70452F]/15 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-[#70452F] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-semibold text-[#29221E]">
                    Thank you for sharing your review!
                  </h4>
                  <p className="text-xs text-[#29221E]/70 mt-1">
                    Your testimonial has been added to our guest wall above.
                  </p>
                </div>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setSubmitted(false)}
              >
                Write Another
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="flex flex-col gap-1.5">
                <span className="text-xs font-medium text-[#29221E]/80">
                  Your Rating
                </span>
                <div className="flex items-center gap-1.5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      aria-label={`Rate ${star} stars`}
                      className="p-1 cursor-pointer"
                    >
                      <Star
                        className={`w-6 h-6 transition-colors ${
                          star <= rating
                            ? 'fill-[#A66B43] text-[#A66B43]'
                            : 'text-[#70452F]/25'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <InputField
                  label="Your Name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Priya Kulkarni"
                />
                <InputField
                  label="Role or Neighbourhood"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  placeholder="Bandra Regular"
                />
                <InputField
                  label="Favourite Item"
                  value={orderedItem}
                  onChange={(e) => setOrderedItem(e.target.value)}
                  placeholder="Almond Croissant"
                />
              </div>

              <TextareaField
                label="Your Experience"
                required
                rows={3}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Tell us about your coffee, pastry, or café visit..."
              />

              {submitError && (
                <p className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-xl px-4 py-2.5">
                  {submitError}
                </p>
              )}

              <div className="pt-2">
                <Button type="submit" variant="primary" disabled={isSubmitting}>
                  {isSubmitting ? 'Publishing...' : 'Publish Review'}
                </Button>
              </div>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
