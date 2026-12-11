import React from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

/**
 * Paper-and-ink loading skeleton for lazy route loads and data sections.
 */
export function PageSkeleton() {
  const prefersReduced = useReducedMotion();
  const pulse = prefersReduced ? '' : 'animate-pulse';

  return (
    <div
      role="status"
      aria-label="Loading page content"
      className="mx-auto max-w-7xl space-y-10 px-4 py-14 sm:px-6 lg:px-8"
    >
      <div className={`mx-auto max-w-2xl space-y-3 text-center ${pulse}`}>
        <div className="mx-auto h-3 w-28 rounded bg-border/80" />
        <div className="mx-auto h-9 w-3/4 rounded bg-border/80" />
        <div className="mx-auto h-4 w-5/6 rounded bg-border/60" />
      </div>

      <div className={`grid gap-6 sm:grid-cols-2 lg:grid-cols-3 ${pulse}`}>
        {[1, 2, 3].map((item) => (
          <div key={item} className="paper-card space-y-4 p-6">
            <div className="h-10 w-10 rounded-lg bg-border/70" />
            <div className="h-5 w-2/3 rounded bg-border/80" />
            <div className="space-y-2">
              <div className="h-3.5 w-full rounded bg-border/60" />
              <div className="h-3.5 w-4/5 rounded bg-border/60" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * Compact card grid skeleton for filtered/async data lists.
 */
export function CardGridSkeleton({ count = 3 }) {
  const prefersReduced = useReducedMotion();
  const pulse = prefersReduced ? '' : 'animate-pulse';

  return (
    <div
      role="status"
      aria-label="Loading items"
      className={`grid gap-6 sm:grid-cols-2 lg:grid-cols-3 ${pulse}`}
    >
      {Array.from({ length: count }).map((_, idx) => (
        <div key={idx} className="paper-card space-y-4 p-6">
          <div className="h-36 w-full rounded-lg bg-border/60" />
          <div className="h-5 w-3/4 rounded bg-border/80" />
          <div className="h-3.5 w-full rounded bg-border/60" />
          <div className="h-3.5 w-2/3 rounded bg-border/60" />
        </div>
      ))}
    </div>
  );
}
