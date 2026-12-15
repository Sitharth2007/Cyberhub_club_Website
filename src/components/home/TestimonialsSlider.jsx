import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import testimonialsData from '../../data/testimonials.json';
import { cleanText } from '../../utils/dataHelpers';
import { GlassCard } from '../common/GlassCard';
import { Reveal } from '../common/RevealSection';

/**
 * Member testimonials slider. Automatically hidden if testimonials.json has no valid quotes.
 */
export function TestimonialsSlider() {
  const [index, setIndex] = useState(0);

  const validTestimonials = Array.isArray(testimonialsData)
    ? testimonialsData.filter((t) => t && cleanText(t.quote) && cleanText(t.name))
    : [];

  if (validTestimonials.length === 0) {
    return null;
  }

  const safeIndex = index % validTestimonials.length;
  const current = validTestimonials[safeIndex];

  const handlePrev = () => {
    setIndex((prev) => (prev - 1 + validTestimonials.length) % validTestimonials.length);
  };

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % validTestimonials.length);
  };

  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-10 text-center">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-primary">
            Community Voices
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Member Stories
          </h2>
        </Reveal>

        <Reveal delay={0.08}>
          <GlassCard hover={false} className="relative p-6 sm:p-10">
          <Quote className="mb-4 h-9 w-9 text-primary/40" aria-hidden="true" />
          <blockquote className="text-base leading-relaxed text-text sm:text-xl">
            &ldquo;{current.quote}&rdquo;
          </blockquote>

          <div className="mt-6 flex flex-col items-start justify-between gap-4 border-t border-border pt-5 sm:flex-row sm:items-center">
            <div>
              <p className="font-display text-base font-bold text-ink">{cleanText(current.name)}</p>
              {cleanText(current.role) && (
                <p className="font-mono text-xs text-text-secondary sm:text-sm">
                  {cleanText(current.role)}
                </p>
              )}
            </div>

            {validTestimonials.length > 1 && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous testimonial"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-bg text-ink transition hover:border-primary hover:text-primary"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <span className="px-2 font-mono text-xs text-text-secondary">
                  {safeIndex + 1} / {validTestimonials.length}
                </span>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next testimonial"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-bg text-ink transition hover:border-primary hover:text-primary"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>
        </GlassCard>
        </Reveal>
      </div>
    </section>
  );
}
