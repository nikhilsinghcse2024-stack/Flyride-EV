import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, ExternalLink, Quote } from 'lucide-react';
import { CUSTOMER_REVIEWS, SITE_CONFIG } from '../data/site';
import { Section } from '../components/ui/Section';
import { Card } from '../components/ui/Card';

export function ReviewsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = CUSTOMER_REVIEWS[activeIndex] ?? CUSTOMER_REVIEWS[0];

  const step = (delta: number) => {
    setActiveIndex(
      (prev) => (prev + delta + CUSTOMER_REVIEWS.length) % CUSTOMER_REVIEWS.length
    );
  };

  return (
    <Section
      id="reviews"
      number="10"
      eyebrow="Customer Voices"
      title="Feedback from Agra riders."
      subtitle="Selected reviews. See all customer feedback on Google."
      action={
        <a
          href={SITE_CONFIG.googleReviews.urlPlaceholder}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-xs sm:text-sm text-[#8B94A0] hover:text-[#F4F6F3] border-b border-white/15 pb-1 transition-colors whitespace-nowrap"
        >
          <span>
            Reviews on Google ({SITE_CONFIG.googleReviews.rating} from{' '}
            {SITE_CONFIG.googleReviews.count} Google reviews)
          </span>
          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      }
    >
      <Card className="relative">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 text-xs text-[#8B94A0] mb-4">
              <span className="text-[#C8F24A] font-medium">{current.sourceLabel}</span>
              <span aria-hidden="true">·</span>
              <span>Category: {current.category}</span>
            </div>

            <blockquote className="relative">
              <Quote
                className="w-7 h-7 text-[#C8F24A]/35 mb-3"
                aria-hidden="true"
              />
              <p className="font-display text-xl sm:text-2xl font-medium text-[#F4F6F3] leading-snug">
                “{current.quote}”
              </p>
            </blockquote>

            <div className="mt-6 flex items-center gap-3 text-xs text-[#8B94A0]">
              <span className="text-[#F4F6F3] font-medium">
                {current.reviewerName}
              </span>
              <span aria-hidden="true">·</span>
              <span>{current.sourceLabel}</span>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0 self-end md:self-center">
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Previous customer review"
              className="w-11 h-11 rounded-full bg-[#0A0C10] border border-white/10 hover:border-[#C8F24A]/60 text-[#F4F6F3] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <span className="font-mono text-xs text-[#8B94A0] px-2 tabular-nums">
              {activeIndex + 1} / {CUSTOMER_REVIEWS.length}
            </span>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Next customer review"
              className="w-11 h-11 rounded-full bg-[#0A0C10] border border-white/10 hover:border-[#C8F24A]/60 text-[#F4F6F3] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="mt-8 pt-5 border-t border-white/[0.06] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#8B94A0]">
          <span>Selected reviews. See all customer feedback on Google.</span>
          <a
            href={SITE_CONFIG.googleReviews.urlPlaceholder}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[#3E8CFF] hover:underline"
          >
            <span>Read all reviews on Google</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </Card>
    </Section>
  );
}
