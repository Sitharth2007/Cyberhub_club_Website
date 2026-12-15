import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  CalendarDays,
  CalendarX2,
  Clock,
  ExternalLink,
  Globe,
  MapPin,
  Mic,
  Sparkles,
  Trophy,
  Users
} from 'lucide-react';
import eventsData from '../data/events.json';
import { cleanText, splitAndSortEvents } from '../utils/dataHelpers';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { PageTransition } from '../components/common/PageTransition';
import { LightboxModal } from '../components/events/LightboxModal';

/**
 * Event detail page, opened from an event card on /events.
 * Route: /events/:eventId   (eventId = the "id" field in events.json)
 * Save as: src/pages/EventDetailPage.jsx
 */

const formatDate = (iso) => {
  const value = cleanText(iso);
  if (!value) return 'Date to be announced';
  const d = new Date(`${value}T00:00:00`);
  if (Number.isNaN(d.getTime())) return value;
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
};

function InfoItem({ icon: Icon, label, value }) {
  if (!value) return null;
  return (
    <div className="flex items-start gap-3">
      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-primary/20 bg-blue-soft text-primary-hover">
        <Icon className="h-4 w-4" />
      </span>
      <div>
        <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-text-secondary">
          {label}
        </p>
        <p className="mt-0.5 text-sm font-semibold text-ink sm:text-base">{value}</p>
      </div>
    </div>
  );
}

export default function EventDetailPage() {
  const { eventId } = useParams();
  const [galleryOpen, setGalleryOpen] = useState(false);

  const event = useMemo(() => eventsData.find((e) => e.id === eventId), [eventId]);
  const isUpcoming = useMemo(
    () => splitAndSortEvents(eventsData).upcomingEvents.some((e) => e.id === eventId),
    [eventId]
  );

  const title = cleanText(event?.title) || 'Event';
  useDocumentTitle(
    event ? title : 'Event not found',
    event ? cleanText(event.description) : 'This event could not be found.'
  );

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [eventId]);

  if (!event) {
    return (
      <PageTransition>
        <div className="mx-auto max-w-xl px-4 py-24 text-center">
          <CalendarX2 className="mx-auto mb-4 h-12 w-12 text-primary" />
          <h1 className="font-display text-2xl font-bold text-ink">Event not found</h1>
          <p className="mt-2 text-text-secondary">
            We couldn&apos;t find the event you were looking for.
          </p>
          <Link
            to="/events"
            className="paper-btn-primary mt-6 inline-flex items-center gap-2 px-6 py-3 font-mono text-xs uppercase tracking-wider"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Events</span>
          </Link>
        </div>
      </PageTransition>
    );
  }

  const poster = cleanText(event.poster);
  const type = cleanText(event.type);
  const year = cleanText(event.date).slice(0, 4);
  const description = cleanText(event.description);
  const highlights = cleanText(event.highlights);
  const winners = cleanText(event.winners);
  const gallery = Array.isArray(event.gallery) ? event.gallery.filter(Boolean) : [];
  const registrationLink = cleanText(event.registrationLink);
  const canRegister = isUpcoming && registrationLink && !registrationLink.includes('REPLACE');
  const participants =
    Number(event.participants) > 0 ? `${event.participants} participants` : '';

  return (
    <PageTransition>
      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
        <Link
          to="/events"
          className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-text-secondary transition hover:text-primary"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Events</span>
        </Link>

        <article className="mt-5 overflow-hidden rounded-lg border border-border bg-surface shadow-paper">
          {poster && (
            <img
              src={poster}
              alt={`${title} poster`}
              decoding="async"
              className="aspect-[16/8] w-full bg-[#07111F] object-cover"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
          )}

          <div className="space-y-8 p-6 sm:p-10">
            {/* Badges + title */}
            <header className="space-y-4">
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs font-semibold">
                {type && (
                  <span className="rounded-lg border border-primary/20 bg-blue-soft px-3 py-1 text-primary-hover">
                    {type}
                  </span>
                )}
                {year && (
                  <span className="rounded-lg border border-border bg-bg-alt px-3 py-1 text-text-secondary">
                    {year}
                  </span>
                )}
                <span
                  className={`rounded-lg border px-3 py-1 ${
                    isUpcoming
                      ? 'border-primary/30 bg-blue-soft text-primary-hover'
                      : 'border-green/30 bg-green-soft text-green'
                  }`}
                >
                  {isUpcoming ? 'Upcoming' : 'Completed'}
                </span>
              </div>

              <h1 className="font-display text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl">
                {title}
              </h1>
            </header>

            {/* Details grid (items with empty values are hidden automatically) */}
            <div className="grid gap-5 border-y border-border py-6 sm:grid-cols-2">
              <InfoItem icon={CalendarDays} label="Date" value={formatDate(event.date)} />
              <InfoItem icon={Clock} label="Time" value={cleanText(event.time)} />
              <InfoItem icon={MapPin} label="Venue" value={cleanText(event.venue)} />
              <InfoItem icon={Globe} label="Mode" value={cleanText(event.mode)} />
              <InfoItem icon={Mic} label="Speaker / Guests" value={cleanText(event.speaker)} />
              <InfoItem icon={Users} label="Participation" value={participants} />
              {isUpcoming && cleanText(event.deadline) && (
                <InfoItem
                  icon={CalendarDays}
                  label="Registration deadline"
                  value={formatDate(event.deadline)}
                />
              )}
            </div>

            {/* About */}
            {description && (
              <section>
                <h2 className="font-display text-xl font-bold text-ink">About this event</h2>
                <p className="mt-3 text-base leading-relaxed text-text-secondary">
                  {description}
                </p>
              </section>
            )}

            {/* Highlights */}
            {highlights && (
              <section className="rounded-lg border border-border bg-bg-alt p-5">
                <h2 className="flex items-center gap-2 font-display text-lg font-bold text-ink">
                  <Sparkles className="h-5 w-5 text-primary" />
                  Highlights
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary sm:text-base">
                  {highlights}
                </p>
              </section>
            )}

            {/* Winners */}
            {winners && (
              <section className="rounded-lg border border-border bg-bg-alt p-5">
                <h2 className="flex items-center gap-2 font-display text-lg font-bold text-ink">
                  <Trophy className="h-5 w-5 text-primary" />
                  Winners
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary sm:text-base">
                  {winners}
                </p>
              </section>
            )}

            {/* Gallery */}
            {gallery.length > 0 && (
              <section>
                <h2 className="font-display text-xl font-bold text-ink">Gallery</h2>
                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {gallery.map((src, i) => (
                    <button
                      key={`${src}-${i}`}
                      type="button"
                      onClick={() => setGalleryOpen(true)}
                      aria-label={`Open gallery photo ${i + 1}`}
                      className="overflow-hidden rounded-lg border border-border"
                    >
                      <img
                        src={src}
                        alt={`${title} photo ${i + 1}`}
                        loading="lazy"
                        decoding="async"
                        className="aspect-[4/3] w-full object-cover transition-transform duration-300 hover:scale-105"
                      />
                    </button>
                  ))}
                </div>
              </section>
            )}

            {/* Register button (upcoming events with a real link only) */}
            {canRegister && (
              <div className="pt-2">
                <a
                  href={registrationLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="paper-btn-primary inline-flex items-center gap-2 px-7 py-3.5 font-mono text-xs uppercase tracking-wider"
                >
                  <span>Register now</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            )}
          </div>
        </article>
      </div>

      <LightboxModal
        isOpen={galleryOpen}
        images={gallery}
        title={title}
        onClose={() => setGalleryOpen(false)}
      />
    </PageTransition>
  );
}
