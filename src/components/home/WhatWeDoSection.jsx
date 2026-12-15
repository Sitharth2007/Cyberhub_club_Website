import React from 'react';
import { Terminal, Flag, Mic, Cpu, Compass, Code2 } from 'lucide-react';
import activitiesData from '../../data/activities.json';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { BrandWordmark } from '../common/BrandWordmark';
import { Reveal, RevealGroup, RevealItem } from '../common/RevealSection';
import SpotlightCard from '../reactbits/SpotlightCard';

const ICON_MAP = {
  Terminal,
  Flag,
  Mic,
  Cpu,
  Compass,
  Code2
};

/**
 * "What We Do" 6-card grid loaded from /src/data/activities.json.
 */
export function WhatWeDoSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-primary">
            Core Pillars
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            What We Do at <BrandWordmark className="text-3xl sm:text-4xl" />
          </h2>
          <p className="mt-3 text-text-secondary">
            From beginner-friendly Linux bootcamps to high-stakes national CTFs, explore how we learn and build together.
          </p>
        </Reveal>

        <RevealGroup className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {activitiesData.map((item) => {
            const Icon = ICON_MAP[item.icon] || Terminal;
            return (
              <RevealItem key={item.id} className="h-full">
                <SpotlightCard
                  spotlightColor="rgba(21, 88, 214, 0.12)"
                  intensity={1}
                  borderGlow={0.6}
                  className={`flex h-full flex-col !p-6 ${
                    prefersReduced ? '' : 'transition-transform duration-200 hover:-translate-y-0.5'
                  }`}
                  style={{
                    '--spotlight-card-surface': '#FFFFFF',
                    '--spotlight-card-border': '#D9D6CC',
                    '--spotlight-card-shadow': '0 1px 2px rgba(11, 27, 43, 0.08)'
                  }}
                >
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg border border-primary/20 bg-blue-soft text-primary-hover">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-ink">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                    {item.description}
                  </p>
                </SpotlightCard>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}
