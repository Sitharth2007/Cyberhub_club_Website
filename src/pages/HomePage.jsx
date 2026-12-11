import React from 'react';
import siteData from '../data/site.json';
import { cleanText } from '../utils/dataHelpers';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { PageTransition } from '../components/common/PageTransition';
import { RevealSection } from '../components/common/RevealSection';
import { HeroSection } from '../components/home/HeroSection';
import { StatsStrip } from '../components/home/StatsStrip';
import ScrollVelocity from '../components/reactbits/ScrollVelocity';
import { WhatWeDoSection } from '../components/home/WhatWeDoSection';
import { FeaturedEventSection } from '../components/home/FeaturedEventSection';
import { TestimonialsSlider } from '../components/home/TestimonialsSlider';
import { CtaBanner } from '../components/home/CtaBanner';

export default function HomePage() {
  const prefersReduced = useReducedMotion();
  const tagline = cleanText(siteData.tagline);
  const clubName = cleanText(siteData.clubName) || 'CYBER HUB Club';
  const description = cleanText(siteData.description);

  useDocumentTitle('Home', `${clubName} — ${description}`);

  return (
    <PageTransition>
      <HeroSection />
      <RevealSection>
        <StatsStrip />
      </RevealSection>

      {tagline && (
        <div
          aria-label="Club motto"
          className="my-4 overflow-hidden border-y border-border/80 bg-bg-alt/50 py-2.5"
        >
          {prefersReduced ? (
            <p className="px-4 text-center font-mono text-xs font-medium uppercase tracking-[0.22em] text-muted sm:text-sm">
              {tagline}
            </p>
          ) : (
            <ScrollVelocity
              texts={[tagline]}
              velocity={32}
              numCopies={6}
              gap={56}
              fontSize="0.8125rem"
              fontWeight={500}
              color="rgb(var(--color-muted))"
              fadeEdges
              scrollerClassName="!font-mono tracking-[0.22em] !drop-shadow-none !leading-6"
              className="font-mono uppercase"
            />
          )}
        </div>
      )}

      <RevealSection>
        <WhatWeDoSection />
      </RevealSection>
      <RevealSection>
        <FeaturedEventSection />
      </RevealSection>
      <RevealSection>
        <TestimonialsSlider />
      </RevealSection>
      <RevealSection>
        <CtaBanner />
      </RevealSection>
    </PageTransition>
  );
}
