import React, { useEffect, useState } from 'react';
import SpotlightCard from '../components/reactbits/SpotlightCard';
import { motion } from 'framer-motion';
import {
  Target,
  Eye,
  CheckCircle2,
  ShieldAlert,
  GlobeLock,
  Network,
  SearchCode,
  CloudCog,
  Cpu,
  Award,
  Quote
} from 'lucide-react';
import aboutData from '../data/about.json';
import timelineData from '../data/timeline.json';
import siteData from '../data/site.json';
import { cleanText } from '../utils/dataHelpers';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { PageTransition } from '../components/common/PageTransition';
import { RevealGroup, RevealItem, RevealSection } from '../components/common/RevealSection';
import { BrandWordmark } from '../components/common/BrandWordmark';
import { GlassCard } from '../components/common/GlassCard';

const DOMAIN_ICONS = {
  ShieldAlert,
  GlobeLock,
  Network,
  SearchCode,
  CloudCog,
  Cpu
};

function getDomainIcon(domain) {
  if (domain.icon && DOMAIN_ICONS[domain.icon]) {
    return DOMAIN_ICONS[domain.icon];
  }
  if ((domain.title || '').toLowerCase().includes('artificial intelligence')) {
    return Cpu;
  }
  return ShieldAlert;
}

export default function AboutPage() {
  const prefersReduced = useReducedMotion();
  const [forceVisible, setForceVisible] = useState(prefersReduced);

  useEffect(() => {
    if (prefersReduced || forceVisible) return undefined;
    const timer = setTimeout(() => setForceVisible(true), 1500);
    return () => clearTimeout(timer);
  }, [prefersReduced, forceVisible]);
  const clubName = cleanText(siteData.clubName) || 'CYBER HUB Club';

  useDocumentTitle(
    'About',
    `Learn about ${clubName} — our mission, vision, focus domains, milestones, and faculty leadership.`
  );

  const achievements = Array.isArray(aboutData.achievements) ? aboutData.achievements : [];
  const timeline = Array.isArray(timelineData) ? timelineData : aboutData.timeline || [];
  const photos = Array.isArray(aboutData.whoWeAre?.photos)
    ? aboutData.whoWeAre.photos.filter((p) => cleanText(p?.src))
    : [];
  const facultyMessage = aboutData.facultyMessage;
  const facultyQuote = cleanText(facultyMessage?.quote);
  const facultyName = cleanText(facultyMessage?.name);
  const facultyDesignation = cleanText(facultyMessage?.designation);

  return (
    <PageTransition>
      <div className="mx-auto max-w-7xl space-y-20 px-4 py-14 sm:px-6 lg:px-8">
        {/* Page Header */}
        <header className="mx-auto max-w-3xl text-center">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-primary">
            About The Club
          </p>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-5xl">
            About <BrandWordmark className="text-3xl sm:text-5xl" />
          </h1>
          <p className="mt-4 text-base text-text-secondary sm:text-lg">
            {cleanText(aboutData.whoWeAre?.title)}
          </p>
        </header>

        {/* Who We Are */}
        <RevealSection as="section" className="grid items-center gap-10 lg:grid-cols-12">
          <div className={`space-y-4 ${photos.length > 0 ? 'lg:col-span-6' : 'lg:col-span-12'}`}>
            <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
              Who We Are
            </h2>
            {(aboutData.whoWeAre?.paragraphs || []).map((text, idx) => (
              <p key={idx} className="leading-relaxed text-text-secondary">
                {text}
              </p>
            ))}
          </div>

          {photos.length > 0 && (
            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
              {photos.map((photo, idx) => (
                <GlassCard key={photo.src} className="overflow-hidden p-2">
                  <img
                    src={photo.src}
                    alt={cleanText(photo.alt) || `${clubName} photo ${idx + 1}`}
                    loading="lazy"
                    className={`h-56 w-full rounded-lg object-cover ${
                      idx === 1 ? 'sm:mt-6' : ''
                    }`}
                  />
                </GlassCard>
              ))}
            </div>
          )}
        </RevealSection>

        {/* Mission & Vision (animated entrance on scroll) */}
        <section className="grid gap-6 md:grid-cols-2">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, x: -18 }}
            animate={forceVisible ? { opacity: 1, x: 0 } : undefined}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
          >
            <GlassCard className="h-full p-7 sm:p-8">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg border border-primary/20 bg-blue-soft text-primary-hover">
                <Target className="h-6 w-6" />
              </div>
              <h2 className="font-display text-2xl font-bold text-ink">
                {aboutData.mission.title}
              </h2>
              <p className="mt-3 leading-relaxed text-text-secondary">
                {aboutData.mission.description}
              </p>
            </GlassCard>
          </motion.div>

          <motion.div
            initial={prefersReduced ? false : { opacity: 0, x: 18 }}
            animate={forceVisible ? { opacity: 1, x: 0 } : undefined}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.45, delay: 0.08, ease: 'easeOut' }}
          >
            <GlassCard className="h-full p-7 sm:p-8">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg border border-primary/20 bg-blue-soft text-primary-hover">
                <Eye className="h-6 w-6" />
              </div>
              <h2 className="font-display text-2xl font-bold text-ink">
                {aboutData.vision.title}
              </h2>
              <p className="mt-3 leading-relaxed text-text-secondary">
                {aboutData.vision.description}
              </p>
            </GlassCard>
          </motion.div>
        </section>

        {/* Objectives */}
        {Array.isArray(aboutData.objectives) && aboutData.objectives.length > 0 && (
          <RevealSection as="section">
            <GlassCard hover={false} className="p-7 sm:p-10">
              <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
                Core Objectives
              </h2>
              <RevealGroup as="ul" className="mt-6 grid gap-4 md:grid-cols-2">
                {aboutData.objectives.map((item, idx) => (
                  <RevealItem
                    as="li"
                    key={idx}
                    className="flex items-start gap-3 rounded-lg border border-border bg-bg p-4"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-green" />
                    <span className="text-sm leading-relaxed text-text sm:text-base">
                      {item}
                    </span>
                  </RevealItem>
                ))}
              </RevealGroup>
            </GlassCard>
          </RevealSection>
        )}

        {/* Focus Domains */}
        {Array.isArray(aboutData.focusDomains) && aboutData.focusDomains.length > 0 && (
          <RevealSection as="section">
            <div className="mb-10 text-center">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-primary">
                Specializations
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-ink sm:text-4xl">
                Focus Domains
              </h2>
            </div>

            <RevealGroup className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {aboutData.focusDomains.map((domain, idx) => {
                const Icon = getDomainIcon(domain);
                return (
                  <RevealItem
                    key={domain.title}
                    className="h-full"
                  >
                    <SpotlightCard
                      spotlightColor="rgba(21, 88, 214, 0.12)"
                      intensity={1}
                      borderGlow={0.6}
                      className="group flex h-full flex-col !p-6 transition-all duration-200 hover:-translate-y-0.5"
                      style={{
                        '--spotlight-card-surface': '#FFFFFF',
                        '--spotlight-card-border': '#D9D6CC',
                        '--spotlight-card-shadow': '0 1px 2px rgba(11, 27, 43, 0.08)'
                      }}
                    >
                      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg border border-primary/20 bg-blue-soft text-primary-hover transition-colors duration-200 group-hover:border-primary group-hover:bg-primary group-hover:text-white">
                        <Icon className="h-6 w-6" />
                      </div>
                      <h3 className="font-display text-lg font-bold text-ink">
                        {domain.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                        {domain.description}
                      </p>
                    </SpotlightCard>
                  </RevealItem>
                );
              })}
            </RevealGroup>
          </RevealSection>
        )}

        {/* Club Journey Vertical Timeline */}
        {timeline.length > 0 && (
          <section>
            <RevealSection className="mb-12 text-center">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-green-ink">
                Milestones
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-ink sm:text-4xl">
                Club Journey
              </h2>
            </RevealSection>

            <div className="relative mx-auto max-w-3xl pl-8 sm:pl-0">
              {/* Solid paper border spine */}
              <div
                aria-hidden="true"
                className="absolute bottom-2 left-3 top-2 w-0.5 bg-border sm:left-1/2 sm:-translate-x-1/2"
              />

              <div className="space-y-8">
                {timeline.map((step, idx) => {
                  const isLeft = idx % 2 === 0;
                  return (
                    <motion.div
                      key={`${step.year}-${step.title}`}
                      initial={
                        prefersReduced
                          ? false
                          : { opacity: 0, x: isLeft ? -18 : 18, y: 16 }
                      }
                      animate={forceVisible ? { opacity: 1, x: 0, y: 0 } : undefined}
                      whileInView={{ opacity: 1, x: 0, y: 0 }}
                      viewport={{ once: true, amount: 0.1 }}
                      transition={{ duration: 0.45, delay: idx * 0.08, ease: 'easeOut' }}
                      className={`relative flex flex-col sm:flex-row ${
                        isLeft ? 'sm:justify-start' : 'sm:justify-end'
                      }`}
                    >
                      {/* Timeline node dot */}
                      <span
                        aria-hidden="true"
                        className="absolute -left-[25px] top-6 h-4 w-4 rounded-full border-2 border-bg bg-green sm:left-1/2 sm:-translate-x-1/2"
                      />

                      <div className="w-full sm:w-[46%]">
                        <GlassCard className="p-6">
                          <span className="inline-block rounded-lg bg-green-soft px-2.5 py-0.5 font-mono text-xs font-semibold text-green-ink">
                            {step.year}
                          </span>
                          <h3 className="mt-2 font-display text-lg font-bold text-ink">
                            {step.title}
                          </h3>
                          <p className="mt-1.5 text-sm leading-relaxed text-text-secondary">
                            {step.description}
                          </p>
                        </GlassCard>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {/* Optional Achievements */}
        {achievements.length > 0 && (
          <RevealSection as="section">
            <div className="mb-8 text-center">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-green-ink">
                Recognition
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-ink sm:text-4xl">
                Club Achievements
              </h2>
            </div>
            <RevealGroup className="grid gap-6 md:grid-cols-3">
              {achievements.map((ach) => (
                <RevealItem key={ach.title} className="h-full">
                  <GlassCard className="h-full p-6">
                    <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-green-soft text-green-ink">
                      <Award className="h-5 w-5" />
                    </div>
                    <h3 className="font-display text-lg font-bold text-ink">{ach.title}</h3>
                    <p className="mt-2 text-sm text-text-secondary">{ach.detail}</p>
                  </GlassCard>
                </RevealItem>
              ))}
            </RevealGroup>
          </RevealSection>
        )}

        {/* Optional Faculty Coordinator Message */}
        {facultyQuote && (
          <RevealSection as="section">
            <GlassCard hover={false} className="p-7 sm:p-10">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-primary/20 bg-blue-soft text-primary-hover">
                  <Quote className="h-6 w-6" />
                </div>
                <div>
                  <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                    Faculty Coordinator Message
                  </p>
                  <blockquote className="mt-3 text-base leading-relaxed text-text sm:text-lg">
                    &ldquo;{facultyQuote}&rdquo;
                  </blockquote>
                  {facultyName && (
                    <p className="mt-4 font-display text-sm font-bold text-ink">
                      {facultyName}
                    </p>
                  )}
                  {facultyDesignation && (
                    <p className="font-mono text-xs text-text-secondary">
                      {facultyDesignation}
                    </p>
                  )}
                </div>
              </div>
            </GlassCard>
          </RevealSection>
        )}
      </div>
    </PageTransition>
  );
}
