import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown, MessageCircle } from 'lucide-react';
import siteData from '../../data/site.json';
import { WHATSAPP_LINK } from '../../config/constants';
import { cleanText } from '../../utils/dataHelpers';
import { BlurText } from '../reactbits/BlurText';

/**
 * Home Hero: full-screen club group photo, text anchored at the bottom over a
 * dark fade so the faces at the top stay bright and clear.
 *
 * Photo: public/images/hero/club-group.jpeg  (change the extension if yours differs)
 */
const HERO_IMAGE = '/images/hero/club-group.jpeg';

export function HeroSection() {
  const tagline = cleanText(siteData.tagline);
  const description = cleanText(siteData.description);
  const clubName = cleanText(siteData.clubName) || 'CYBER HUB Club';
  const shortWords = (cleanText(siteData.shortName) || 'CYBER HUB').split(/\s+/);
  const whatsappLink = cleanText(siteData.whatsappLink) || WHATSAPP_LINK;

  const headingSegments = [
    ...(shortWords[0] ? [{ text: shortWords[0], className: 'text-white' }] : []),
    ...(shortWords[1]
      ? [{ text: shortWords.slice(1).join(' '), className: 'text-[#39FF14]' }]
      : []),
    {
      text: 'CLUB',
      className: 'text-white/90 text-xl sm:text-2xl font-bold tracking-[0.18em]'
    }
  ];

  return (
    <section className="relative isolate flex min-h-[92svh] items-end overflow-hidden bg-[#07111F]">
      {/* Background photo (crop anchored near the top so faces stay in view) */}
      <img
        src={HERO_IMAGE}
        alt={`${clubName} members group photo`}
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-[center_22%]"
        onError={(e) => {
          e.currentTarget.style.display = 'none';
        }}
      />

      {/* Fade: nearly clear at the top (faces), dark at the bottom (text) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10"
        style={{
          background:
            'linear-gradient(to top, rgba(7,17,31,0.96) 0%, rgba(7,17,31,0.88) 28%, rgba(7,17,31,0.45) 52%, rgba(7,17,31,0.08) 75%, rgba(7,17,31,0.15) 100%)'
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-14 pt-40 sm:px-6 sm:pb-16 lg:px-8">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-4 text-center md:mx-0 md:items-start md:text-left">
          {tagline && (
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#39FF14] sm:text-sm">
              {tagline}
            </p>
          )}

          <h1 className="font-display text-4xl font-extrabold tracking-tight text-white [text-shadow:0_2px_20px_rgba(0,0,0,0.5)] sm:text-5xl lg:text-6xl">
            <BlurText
              delay={120}
              direction="top"
              className="justify-center md:justify-start"
              segments={headingSegments}
            />
          </h1>

          {description && (
            <p className="max-w-xl text-sm leading-relaxed text-white/85 sm:text-base">
              {description}
            </p>
          )}

          <div className="flex w-full flex-col items-center gap-3 pt-2 sm:w-auto sm:flex-row">
            {whatsappLink && (
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="paper-btn-primary inline-flex w-full items-center justify-center gap-2.5 px-7 py-3.5 font-mono text-xs uppercase tracking-wider sm:w-auto"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Join CYBERHUB</span>
              </a>
            )}

            <Link
              to="/events"
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-white/70 px-7 py-3.5 font-mono text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-white hover:text-[#0B1B2B] sm:w-auto"
            >
              <span>View Events</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>

      <div
        className="absolute bottom-4 left-1/2 hidden -translate-x-1/2 text-white/70 motion-safe:animate-bounce md:block"
        aria-hidden="true"
      >
        <ChevronDown size={24} />
      </div>
    </section>
  );
}

export default HeroSection;