import { useNavigate } from 'react-router-dom';
import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, CalendarX2, MessageCircle } from 'lucide-react';
import eventsData from '../data/events.json';
import siteData from '../data/site.json';
import { WHATSAPP_LINK } from '../config/constants';
import { cleanText, splitAndSortEvents } from '../utils/dataHelpers';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { PageTransition } from '../components/common/PageTransition';
import { RevealSection } from '../components/common/RevealSection';
import { BrandWordmark } from '../components/common/BrandWordmark';
import { GlassCard } from '../components/common/GlassCard';
import { EventCard } from '../components/events/EventCard';
import { LightboxModal } from '../components/events/LightboxModal';

const CATEGORY_CHIPS = [
  'All',
  'Workshops',
  'CTF',
  'Guest Lectures',
  'Hackathons',
  'Technical Competitions',
  'Webinars'
];

const CATEGORY_MATCH_MAP = {
  workshops: ['workshop', 'workshops'],
  ctf: ['ctf', 'ctfs'],
  'guest lectures': ['guest lecture', 'guest lectures'],
  hackathons: ['hackathon', 'hackathons'],
  'technical competitions': ['technical competition', 'technical competitions'],
  webinars: ['webinar', 'webinars']
};

export default function EventsPage() {
  const prefersReduced = useReducedMotion();
  const navigate = useNavigate();
  const clubName = cleanText(siteData.clubName) || 'CYBER HUB Club';
  const whatsappLink = cleanText(siteData.whatsappLink) || WHATSAPP_LINK;

  useDocumentTitle(
    'Events',
    `Explore upcoming and past ${clubName} workshops, CTFs, guest lectures, and hackathons.`
  );

  const [activeTab, setActiveTab] = useState('upcoming');
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState('All');
  const [galleryEvent, setGalleryEvent] = useState(null);

  const { upcomingEvents, pastEvents } = useMemo(
    () => splitAndSortEvents(eventsData),
    []
  );

  const nextUpcomingId = upcomingEvents[0]?.id;

  const displayedEvents = useMemo(() => {
    const source = activeTab === 'upcoming' ? upcomingEvents : pastEvents;
    const q = searchQuery.trim().toLowerCase();
    const acceptedTypes =
      typeFilter === 'All'
        ? null
        : CATEGORY_MATCH_MAP[typeFilter.toLowerCase()] || [typeFilter.toLowerCase()];

    return source.filter((evt) => {
      const evtType = cleanText(evt.type).toLowerCase();
      const matchesType = !acceptedTypes || acceptedTypes.includes(evtType);
      const matchesQuery =
        !q ||
        cleanText(evt.title).toLowerCase().includes(q) ||
        cleanText(evt.description).toLowerCase().includes(q) ||
        cleanText(evt.venue).toLowerCase().includes(q) ||
        cleanText(evt.speaker).toLowerCase().includes(q);
      return matchesType && matchesQuery;
    });
  }, [activeTab, upcomingEvents, pastEvents, searchQuery, typeFilter]);

  return (
    <PageTransition>
      <div className="mx-auto max-w-7xl space-y-10 px-4 py-14 sm:px-6 lg:px-8">
        {/* Header */}
        <header className="mx-auto max-w-3xl text-center">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-primary">
            Workshops &bull; CTFs &bull; Hackathons
          </p>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-5xl">
            <BrandWordmark className="text-3xl sm:text-5xl" /> Events &amp; Arenas
          </h1>
          <p className="mt-4 text-text-secondary">
            Automatically updated schedule of upcoming sessions and highlights from our past tech events.
          </p>
        </header>

        {/* Tabs + Search + Category Filter Chips */}
        <RevealSection className="space-y-5 border-b border-border pb-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            {/* Tabs with animated underline */}
            <div role="tablist" aria-label="Event status tabs" className="flex gap-6">
              {[
                { id: 'upcoming', label: `Upcoming (${upcomingEvents.length})` },
                { id: 'past', label: `Past (${pastEvents.length})` }
              ].map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative pb-3 font-mono text-sm font-bold uppercase tracking-wider transition ${
                      isActive
                        ? 'text-primary'
                        : 'text-text-secondary hover:text-ink'
                    }`}
                  >
                    {tab.label}
                    {isActive && (
                      <motion.span
                        layoutId={prefersReduced ? undefined : 'events-tab-underline'}
                        className="absolute inset-x-0 bottom-0 h-0.5 rounded-lg bg-primary"
                        transition={
                          prefersReduced
                            ? { duration: 0 }
                            : { type: 'spring', stiffness: 360, damping: 28 }
                        }
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Search */}
            <div className="relative w-full sm:w-72">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-secondary" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search events..."
                aria-label="Search events"
                className="w-full rounded-lg border border-border bg-surface py-2 pl-9 pr-4 text-sm text-ink placeholder:text-text-secondary focus:border-primary focus:outline-none"
              />
            </div>
          </div>

          {/* Category Filter Chips */}
          <div
            role="group"
            aria-label="Filter events by category"
            className="flex flex-wrap gap-2"
          >
            {CATEGORY_CHIPS.map((chip) => {
              const isSelected = typeFilter === chip;
              return (
                <button
                  key={chip}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setTypeFilter(chip)}
                  className={`rounded-lg border px-3 py-1.5 font-mono text-xs font-semibold transition ${
                    isSelected
                      ? 'border-primary bg-blue-soft text-primary-hover'
                      : 'border-border bg-surface text-text-secondary hover:border-primary hover:text-ink'
                  }`}
                >
                  {chip}
                </button>
              );
            })}
          </div>
        </RevealSection>

        {/* Event Grid or Empty State */}
        {displayedEvents.length > 0 ? (
          <motion.div
            layout={!prefersReduced}
            className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {displayedEvents.map((event) => (
                <div
              role="link"
              tabIndex={0}
              aria-label={`View details for ${cleanText(event.title)}`}
              onClick={(e) => {
                if (e.target.closest('a, button')) return; // keep Register / View Gallery buttons working
                navigate(`/events/${event.id}`);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && e.target === e.currentTarget) navigate(`/events/${event.id}`);
              }}
              className="h-full cursor-pointer rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
            >
              <EventCard
                event={event}
                isUpcoming={activeTab === 'upcoming'}
                isNextUpcoming={activeTab === 'upcoming' && event.id === nextUpcomingId}
                onOpenGallery={(evt) => setGalleryEvent(evt)}
              />
            </div>
              ))}
            </AnimatePresence>
          </motion.div>
        ) : activeTab === 'upcoming' && upcomingEvents.length === 0 ? (
          <GlassCard hover={false} className="mx-auto max-w-xl p-10 text-center">
            <CalendarX2 className="mx-auto mb-4 h-12 w-12 text-primary" />
            <h2 className="font-display text-xl font-bold text-ink">
              Our first events are coming soon
            </h2>
            <p className="mt-2 text-sm text-text-secondary">
              Our first events are coming soon. Join our WhatsApp community to stay updated.
            </p>
            {whatsappLink && (
              <div className="mt-6">
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="paper-btn-primary inline-flex items-center gap-2 px-6 py-3 font-mono text-xs uppercase tracking-wider"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Join CYBERHUB</span>
                </a>
              </div>
            )}
          </GlassCard>
        ) : (
          <GlassCard hover={false} className="p-10 text-center text-text-secondary">
            {activeTab === 'upcoming' && !searchQuery && typeFilter === 'All'
              ? 'Our first events are coming soon. Join our WhatsApp community to stay updated.'
              : 'No matching events found. Try clearing your search or changing the category filter.'}
          </GlassCard>
        )}
      </div>

      <LightboxModal
        isOpen={Boolean(galleryEvent)}
        images={galleryEvent?.gallery || []}
        title={cleanText(galleryEvent?.title)}
        onClose={() => setGalleryEvent(null)}
      />
    </PageTransition>
  );
}
