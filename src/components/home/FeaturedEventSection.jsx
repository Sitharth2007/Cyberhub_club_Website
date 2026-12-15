import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Clock, MapPin, ExternalLink, ArrowRight, ShieldCheck } from 'lucide-react';
import eventsData from '../../data/events.json';
import { cleanText, isValidDateStr, splitAndSortEvents } from '../../utils/dataHelpers';
import { GlassCard } from '../common/GlassCard';
import { Reveal } from '../common/RevealSection';
import { CountdownTimer } from '../events/CountdownTimer';

/**
 * Displays the nearest upcoming event automatically computed from events.json,
 * complete with a live countdown and missing-field fallbacks.
 */
export function FeaturedEventSection() {
  const [posterError, setPosterError] = useState(false);
  const { upcomingEvents } = splitAndSortEvents(eventsData);
  const featured = upcomingEvents[0];

  if (!featured) {
    return null;
  }

  const title = cleanText(featured.title);
  const dateText = isValidDateStr(featured.date) ? featured.date : 'Date to be announced';
  const timeText = cleanText(featured.time);
  const venueText = cleanText(featured.venue);
  const modeText = cleanText(featured.mode);
  const typeText = cleanText(featured.type);
  const description = cleanText(featured.description);
  const poster = cleanText(featured.poster);
  const registrationLink = cleanText(featured.registrationLink);
  const hasPoster = Boolean(poster) && !posterError;

  return (
    <section className="border-y border-border bg-bg-alt py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-green-ink">
              Next Up
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Featured Upcoming Event
            </h2>
          </div>
          <Link
            to="/events"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition hover:text-primary-hover"
          >
            <span>Explore all events</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Reveal>

        <Reveal delay={0.08}>
          <GlassCard hover={false} className="overflow-hidden">
          <div className="grid items-center lg:grid-cols-12">
            <div className="relative h-64 overflow-hidden border-b border-border bg-dark-panel lg:col-span-5 lg:h-full lg:min-h-[320px] lg:border-b-0 lg:border-r">
              {hasPoster ? (
                <img
                  src={poster}
                  alt={`${title} poster`}
                  loading="lazy"
                  onError={() => setPosterError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center text-on-dark/80">
                  <ShieldCheck className="h-12 w-12 text-dark-blue" />
                  <p className="font-display text-lg font-bold text-on-dark">{title}</p>
                </div>
              )}
              {typeText && (
                <span className="absolute left-4 top-4 rounded-lg border border-green/30 bg-green-soft px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-green-ink">
                  {typeText}
                </span>
              )}
            </div>

            <div className="space-y-5 p-6 sm:p-8 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs font-medium text-text-secondary">
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-bg px-3 py-1.5">
                  <Calendar className="h-3.5 w-3.5 text-green" />
                  {dateText}
                </span>
                {timeText && (
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-bg px-3 py-1.5">
                    <Clock className="h-3.5 w-3.5 text-green" />
                    {timeText}
                  </span>
                )}
                {(venueText || modeText) && (
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-bg px-3 py-1.5">
                    <MapPin className="h-3.5 w-3.5 text-green" />
                    {venueText}
                    {venueText && modeText ? ` (${modeText})` : modeText}
                  </span>
                )}
              </div>

              <h3 className="font-display text-2xl font-bold text-ink sm:text-3xl">
                {title}
              </h3>

              {description && (
                <p className="text-sm leading-relaxed text-text-secondary sm:text-base">
                  {description}
                </p>
              )}

              {isValidDateStr(featured.date) && (
                <div className="max-w-sm">
                  <CountdownTimer targetDate={featured.date} />
                </div>
              )}

              <div className="flex flex-wrap items-center gap-4 pt-2">
                {registrationLink && (
                  <a
                    href={registrationLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="paper-btn-primary inline-flex items-center gap-2 px-6 py-3 font-mono text-xs uppercase tracking-wider"
                  >
                    <span>Register Now</span>
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}
                <Link
                  to="/events"
                  className="inline-flex items-center gap-2 rounded-lg border border-border bg-bg px-5 py-3 text-sm font-medium text-ink transition hover:border-primary hover:text-primary"
                >
                  View Countdown &amp; Details
                </Link>
              </div>
            </div>
          </div>
        </GlassCard>
        </Reveal>
      </div>
    </section>
  );
}
