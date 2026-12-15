import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Mail,
  Phone,
  MapPin,
  ExternalLink,
  ChevronDown,
  MessageCircle,
  Instagram,
  Linkedin,
  Github,
  Youtube
} from 'lucide-react';
import siteData from '../data/site.json';
import faqData from '../data/faq.json';
import { WHATSAPP_LINK } from '../config/constants';
import { cleanText, hasValue } from '../utils/dataHelpers';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { PageTransition } from '../components/common/PageTransition';
import { RevealGroup, RevealItem, RevealSection } from '../components/common/RevealSection';
import { BrandWordmark } from '../components/common/BrandWordmark';
import { GlassCard } from '../components/common/GlassCard';

export default function ContactPage() {
  const prefersReduced = useReducedMotion();
  const clubName = cleanText(siteData.clubName) || 'CYBER HUB Club';
  const whatsappLink = cleanText(siteData.whatsappLink) || WHATSAPP_LINK;
  const email = cleanText(siteData.email);
  const address = cleanText(siteData.address);
  const mapUrl = cleanText(siteData.mapUrl) || 'https://maps.app.goo.gl/4xZ37SpMtx3sQzYVA';
  const mapEmbedUrl = cleanText(siteData.mapEmbedUrl);

  useDocumentTitle(
    'Contact',
    `Get in touch with ${clubName} for collaborations, speaker invites, campus location, or membership questions.`
  );

  const [openFaq, setOpenFaq] = useState(faqData[0]?.id || null);

  const siteSocials = siteData.socials || {};
  const socials = [
    { href: siteSocials.instagram, label: 'Instagram', Icon: Instagram },
    { href: siteSocials.linkedin, label: 'LinkedIn', Icon: Linkedin },
    { href: siteSocials.github, label: 'GitHub', Icon: Github },
    { href: siteSocials.youtube, label: 'YouTube', Icon: Youtube }
  ].filter((item) => hasValue(item.href));

  return (
    <PageTransition>
      <div className="mx-auto max-w-7xl space-y-16 px-4 py-14 sm:px-6 lg:px-8">
        {/* Header */}
        <header className="mx-auto max-w-3xl text-center">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-primary">
            Establish Connection
          </p>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-5xl">
            Contact <BrandWordmark className="text-3xl sm:text-5xl" />
          </h1>
          <p className="mt-4 text-text-secondary">
            Have a question about workshops, sponsorships, guest talks, or joining the club? Send us a message or visit us on campus.
          </p>
        </header>

        {/* Campus Map + Direct Info Cards */}
        <RevealSection as="section" className="grid gap-8 lg:grid-cols-12">
          {/* Left: Campus Location Map Card */}
          <GlassCard hover={false} className="flex min-w-0 flex-col overflow-hidden p-4 sm:p-5 lg:col-span-7">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-primary/20 bg-blue-soft text-primary-hover">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <h2 className="font-display text-lg font-bold text-ink sm:text-xl">
                    Campus Location
                  </h2>
                  <p className="font-mono text-xs text-text-secondary">
                    Find {clubName} on Google Maps
                  </p>
                </div>
              </div>

              {mapUrl && (
                <a
                  href={mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="paper-btn-primary inline-flex items-center gap-2 px-4 py-2 font-mono text-xs uppercase tracking-wider"
                >
                  <span>Open in Maps</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>

            {mapEmbedUrl ? (
              <iframe
                title="College Campus Location Map"
                src={mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="min-h-[340px] w-full flex-1 rounded-lg border border-border"
              />
            ) : (
              <div className="relative flex min-h-[340px] flex-1 flex-col items-center justify-center overflow-hidden rounded-lg border border-border bg-bg p-6 text-center">
                <div className="paper-dot-bg pointer-events-none absolute inset-0 opacity-70" />
                <div className="relative z-10 max-w-md space-y-4">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-lg border border-primary/20 bg-blue-soft text-primary-hover">
                    <MapPin className="h-7 w-7" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-ink">
                    View Our Exact Campus Pin
                  </h3>
                  {address && (
                    <p className="text-sm leading-relaxed text-text-secondary">
                      {address}
                    </p>
                  )}
                  {mapUrl && (
                    <div className="pt-1">
                      <a
                        href={mapUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="paper-btn-primary inline-flex items-center gap-2 px-5 py-2.5 font-mono text-xs uppercase tracking-wider"
                      >
                        <span>Launch Google Maps</span>
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    </div>
                  )}
                </div>
              </div>
            )}
          </GlassCard>

          {/* Right: Info Cards & WhatsApp */}
          <div className="min-w-0 space-y-5 lg:col-span-5">
            {email && (
              <GlassCard className="p-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-primary/20 bg-blue-soft text-primary-hover">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-ink">
                      Official Email
                    </h3>
                    <a
                      href={`mailto:${email}`}
                      className="mt-1 block break-all text-sm font-medium text-primary hover:text-primary-hover hover:underline"
                    >
                      {email}
                    </a>
                  </div>
                </div>
              </GlassCard>
            )}

            {Array.isArray(siteData.phones) && siteData.phones.length > 0 && (
              <GlassCard className="p-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-primary/20 bg-blue-soft text-primary-hover">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 space-y-1">
                    <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-ink">
                      Coordinator Desk
                    </h3>
                    {siteData.phones.map((phone) => (
                      <p key={phone.label} className="text-sm text-text-secondary">
                        <span className="font-medium text-ink">{phone.label}:</span>{' '}
                        <a
                          href={`tel:${phone.number.replace(/\s+/g, '')}`}
                          className="font-mono hover:text-primary"
                        >
                          {phone.number}
                        </a>
                      </p>
                    ))}
                  </div>
                </div>
              </GlassCard>
            )}

            {address && (
              <GlassCard className="p-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-primary/20 bg-blue-soft text-primary-hover">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-ink">
                      Campus Address
                    </h3>
                    <p className="mt-1 break-words text-sm leading-relaxed text-text-secondary">
                      {address}
                    </p>
                  </div>
                </div>
              </GlassCard>
            )}

            <GlassCard className="p-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="font-display text-base font-bold text-ink">
                    Join our WhatsApp Hub
                  </h3>
                  <p className="text-xs text-text-secondary">
                    Instant event alerts &amp; peer discussions.
                  </p>
                </div>
                {whatsappLink && (
                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="paper-btn-primary inline-flex items-center justify-center gap-2 px-4 py-2.5 font-mono text-xs uppercase tracking-wider"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Join CYBERHUB</span>
                  </a>
                )}
              </div>

              {socials.length > 0 && (
                <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-border pt-4">
                  {socials.map(({ href, label, Icon }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-bg text-text-secondary transition hover:border-primary hover:text-primary"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  ))}
                </div>
              )}
            </GlassCard>
          </div>
        </RevealSection>

        {/* Full-Width Smooth FAQ Accordion */}
        {Array.isArray(faqData) && faqData.length > 0 && (
          <RevealSection as="section" className="w-full space-y-6">
            <div className="text-center sm:text-left">
              <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
                Frequently Asked Questions
              </h2>
              <p className="mt-1.5 text-sm text-text-secondary">
                Everything you need to know about joining, events, and squads at {clubName}.
              </p>
            </div>

            <RevealGroup className="space-y-3">
              {faqData.map((faq) => {
                const isOpen = openFaq === faq.id;
                return (
                  <RevealItem key={faq.id}>
                    <GlassCard hover={false} className="w-full overflow-hidden">
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : faq.id)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left text-base font-semibold text-ink transition hover:text-primary"
                      >
                        <span>{faq.question}</span>
                        <ChevronDown
                          className={`h-5 w-5 shrink-0 text-primary transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={prefersReduced ? false : { height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={prefersReduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
                            transition={{
                              duration: prefersReduced ? 0 : 0.25,
                              ease: 'easeOut'
                            }}
                            className="overflow-hidden"
                          >
                            <div className="border-t border-border bg-bg/60 px-6 py-4 text-sm leading-relaxed text-text-secondary sm:text-base">
                              {faq.answer}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </GlassCard>
                  </RevealItem>
                );
              })}
            </RevealGroup>
          </RevealSection>
        )}
      </div>
    </PageTransition>
  );
}
