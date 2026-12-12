import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { ArrowRight, MessageCircle, Terminal } from 'lucide-react';
import siteData from '../../data/site.json';
import { WHATSAPP_LINK } from '../../config/constants';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useIsMobile } from '../../hooks/useIsMobile';
import { cleanText } from '../../utils/dataHelpers';
import { BlurText } from '../reactbits/BlurText';
import DotGrid from '../reactbits/DotGrid';

/**
 * Home Hero section with React Bits BlurText heading reveal,
 * DotGrid background, Paper & Ink typography, and data-driven copy from site.json.
 */
export function HeroSection() {
  const prefersReduced = useReducedMotion();
  const isMobile = useIsMobile();
  const phrases = Array.isArray(siteData.typingPhrases) && siteData.typingPhrases.length > 0
    ? siteData.typingPhrases
    : ['Learn Security', 'Hack Ethically', 'Build Together'];
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [displayText, setDisplayText] = useState(prefersReduced ? phrases[0] : '');
  const [isDeleting, setIsDeleting] = useState(false);

  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const smoothRotateX = useSpring(tiltX, { stiffness: 180, damping: 20 });
  const smoothRotateY = useSpring(tiltY, { stiffness: 180, damping: 20 });

  const handleLogoMove = (e) => {
    if (prefersReduced || isMobile) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    tiltX.set(-yPct * 12);
    tiltY.set(xPct * 12);
  };

  const handleLogoLeave = () => {
    tiltX.set(0);
    tiltY.set(0);
  };

  const tagline = cleanText(siteData.tagline);
  const description = cleanText(siteData.description);
  const clubName = cleanText(siteData.clubName) || 'CYBER HUB Club';
  const shortWords = (cleanText(siteData.shortName) || 'CYBER HUB').split(/\s+/);
  const whatsappLink = cleanText(siteData.whatsappLink) || WHATSAPP_LINK;

  const headingSegments = [
    ...(shortWords[0] ? [{ text: shortWords[0], className: 'text-primary' }] : []),
    ...(shortWords[1] ? [{ text: shortWords.slice(1).join(' '), className: 'text-green' }] : []),
    {
      text: 'CLUB',
      className: 'text-ink text-2xl sm:text-3xl font-bold tracking-[0.18em]'
    }
  ];

  useEffect(() => {
    if (prefersReduced) {
      setDisplayText(phrases[0]);
      return undefined;
    }

    const currentPhrase = phrases[phraseIndex];
    let timeout;

    if (!isDeleting && displayText === currentPhrase) {
      timeout = setTimeout(() => setIsDeleting(true), 1600);
    } else if (isDeleting && displayText === '') {
      setIsDeleting(false);
      setPhraseIndex((prev) => (prev + 1) % phrases.length);
    } else {
      const step = isDeleting ? 45 : 80;
      timeout = setTimeout(() => {
        setDisplayText((prev) =>
          isDeleting
            ? currentPhrase.slice(0, prev.length - 1)
            : currentPhrase.slice(0, prev.length + 1)
        );
      }, step);
    }

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, phraseIndex, phrases, prefersReduced]);

  return (
    <section className="relative overflow-hidden py-14 sm:py-20 lg:py-24">
      {/* React Bits DotGrid background for Home hero only (hidden on small screens for mobile perf) */}
      {!isMobile && (
        <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
          <DotGrid
            dotSize={3}
            gap={28}
            baseColor="#D9D6CC"
            activeColor="#1558D6"
            proximity={110}
            strength={0.65}
            glow={0.55}
            fade={0.3}
            opacity={0.8}
            intro={!prefersReduced}
            paused={prefersReduced}
            mouseInteraction={!prefersReduced}
            clickShock={!prefersReduced}
          />
        </div>
      )}

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left Text Column */}
        <div className="space-y-6 text-center lg:col-span-7 lg:text-left">
          {tagline && (
            <div className="inline-flex items-center gap-2 rounded-lg border border-primary/20 bg-blue-soft px-3.5 py-1.5 font-mono text-xs font-medium tracking-wider text-primary-hover">
              <Terminal className="h-3.5 w-3.5 shrink-0 text-primary" />
              <span>{tagline}</span>
            </div>
          )}

          <h1 className="font-display text-4xl font-extrabold tracking-tight text-ink sm:text-5xl lg:text-6xl">
            <BlurText
              delay={120}
              direction="top"
              className="justify-center lg:justify-start"
              segments={headingSegments}
            />
          </h1>

          {/* Rotating phrase line */}
          <div className="flex h-9 items-center justify-center gap-2 font-mono text-base font-semibold text-primary-hover sm:text-lg lg:justify-start">
            <span className="text-primary">&gt;_</span>
            <span>{displayText}</span>
            {!prefersReduced && (
              <span
                aria-hidden="true"
                className="inline-block h-5 w-0.5 animate-pulse bg-primary"
              />
            )}
          </div>

          {description && (
            <p className="mx-auto max-w-2xl text-base leading-relaxed text-text-secondary sm:text-lg lg:mx-0">
              {description}
            </p>
          )}

          <div className="flex flex-col items-center justify-center gap-4 pt-2 sm:flex-row lg:justify-start">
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
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-border bg-surface px-7 py-3.5 font-mono text-xs font-semibold uppercase tracking-wider text-ink shadow-paper transition hover:border-primary hover:text-primary sm:w-auto"
            >
              <span>View Events</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Right Dark-Panel Logo Showcase (#07111F) */}
        <div className="relative flex items-center justify-center lg:col-span-5 [perspective:900px]">
          <motion.div
            onMouseMove={handleLogoMove}
            onMouseLeave={handleLogoLeave}
            whileTap={prefersReduced ? undefined : { scale: 0.97 }}
            style={
              prefersReduced || isMobile
                ? undefined
                : { rotateX: smoothRotateX, rotateY: smoothRotateY, transformStyle: 'preserve-3d' }
            }
            className="relative flex h-72 w-72 items-center justify-center overflow-hidden rounded-lg border border-border bg-dark-panel p-5 shadow-paper transition-colors duration-200 hover:border-dark-blue/60 sm:h-96 sm:w-96"
          >
            {/* Subtle ambient cyber aura */}
            {!prefersReduced && (
              <motion.div
                aria-hidden="true"
                animate={{ opacity: [0.35, 0.7, 0.35], scale: [0.95, 1.05, 0.95] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="pointer-events-none absolute inset-6 rounded-full bg-gradient-to-tr from-dark-blue/25 via-transparent to-dark-green/25 blur-2xl"
              />
            )}

            {/* ElectricLogo WebGL2 outline & arc effect */}
            

            <motion.img
              src="/logo.png"
              alt={`${clubName} Emblem`}
              animate={prefersReduced ? undefined : { y: [-5, 5, -5] }}
              transition={
                prefersReduced
                  ? undefined
                  : { duration: 4.5, repeat: Infinity, ease: 'easeInOut' }
              }
              className="relative z-10 h-full w-full rounded-lg object-contain mix-blend-screen"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
