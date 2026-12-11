import React, { useCallback, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Calendar,
  Clock,
  MapPin,
  ExternalLink,
  Users,
  Trophy,
  Sparkles,
  Image as ImageIcon,
  UserCheck,
  ChevronDown,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';
import { cleanText, getInitials, isValidDateStr } from '../../utils/dataHelpers';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { GlassCard } from '../common/GlassCard';
import { CountdownTimer } from './CountdownTimer';

/**
 * Renders either an Upcoming or Past/Completed event card using the shared events.json schema.
 * Supports expandable multi-round details (e.g. CYBERVERSE 2026) and missing-value fallbacks.
 */
export function EventCard({ event, isUpcoming, isNextUpcoming = false, onOpenGallery }) {
  const prefersReduced = useReducedMotion();
  const [posterError, setPosterError] = useState(false);
  const [roundsExpanded, setRoundsExpanded] = useState(false);
  const [hasExpiredToPast, setHasExpiredToPast] = useState(false);

  const handleTimerComplete = useCallback(() => {
    setHasExpiredToPast(true);
  }, []);

  const showAsUpcoming = isUpcoming && !hasExpiredToPast;

  const title = cleanText(event.title) || 'Untitled Event';
  const typeText = cleanText(event.type);
  const modeText = cleanText(event.mode);
  const hasDate = isValidDateStr(event.date);
  const dateText = hasDate ? event.date : 'Date to be announced';
  const timeText = cleanText(event.time);
  const venueText = cleanText(event.venue);
  const speakerText = cleanText(event.speaker);
  const description = cleanText(event.description);
  const deadlineText = cleanText(event.deadline);
  const registrationLink = cleanText(event.registrationLink);
  const poster = cleanText(event.poster);
  const hasPoster = Boolean(poster) && !posterError;
  const winners = cleanText(event.winners);
  const highlights = cleanText(event.highlights);
  const rounds = Array.isArray(event.rounds) ? event.rounds : [];
  const gallery = Array.isArray(event.gallery)
    ? event.gallery.filter((src) => cleanText(src))
    : [];

  return (
    <GlassCard className="flex h-full flex-col overflow-hidden">
      {/* Poster with initials/emblem fallback */}
      <div className="relative h-48 overflow-hidden border-b border-border bg-dark-panel">
        {hasPoster ? (
          <img
            src={poster}
            alt={`${title} poster`}
            loading="lazy"
            onError={() => setPosterError(true)}
            className={`h-full w-full object-cover ${
              prefersReduced ? '' : 'transition-transform duration-300 hover:scale-105'
            }`}
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-dark-panel p-4 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-dark-blue/40 bg-dark-blue/10 font-display text-lg font-bold text-dark-blue">
              {getInitials(title) || <ShieldCheck className="h-6 w-6" />}
            </div>
            <p className="line-clamp-2 font-display text-sm font-bold text-on-dark">
              {title}
            </p>
          </div>
        )}
        {typeText && (
          <span className="absolute left-3 top-3 rounded-lg bg-blue-soft px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-primary-hover">
            {typeText}
          </span>
        )}
        {showAsUpcoming ? (
          modeText && (
            <span className="absolute right-3 top-3 rounded-lg bg-green-soft px-2.5 py-1 font-mono text-[11px] font-semibold text-green-ink">
              {modeText}
            </span>
          )
        ) : (
          <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-lg border border-white/15 bg-dark-panel/90 px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-dark-green">
            <CheckCircle2 className="h-3 w-3" />
            Completed
          </span>
        )}
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col justify-between p-6">
        <div className="space-y-3">
          <h3 className="font-display text-xl font-bold text-ink">{title}</h3>

          <div className="space-y-1.5 font-mono text-xs text-text-secondary">
            <p className="flex items-center gap-2">
              <Calendar className="h-3.5 w-3.5 shrink-0 text-primary" />
              <span>{dateText}</span>
            </p>
            {timeText && (
              <p className="flex items-center gap-2">
                <Clock className="h-3.5 w-3.5 shrink-0 text-primary" />
                <span>{timeText}</span>
              </p>
            )}
            {venueText && (
              <p className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-primary" />
                <span>{venueText}</span>
              </p>
            )}
            {speakerText && (
              <p className="flex items-center gap-2">
                <UserCheck className="h-3.5 w-3.5 shrink-0 text-primary" />
                <span>{speakerText}</span>
              </p>
            )}
          </div>

          {description && (
            <p className="text-sm leading-relaxed text-text-secondary">{description}</p>
          )}

          {/* Expandable Rounds (e.g. CYBERVERSE 2026 3-round structure) */}
          {rounds.length > 0 && (
            <div className="pt-1">
              <button
                type="button"
                onClick={() => setRoundsExpanded((prev) => !prev)}
                aria-expanded={roundsExpanded}
                className="inline-flex w-full items-center justify-between rounded-lg border border-border bg-bg px-3.5 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-ink transition hover:border-primary hover:text-primary"
              >
                <span>{roundsExpanded ? `Hide ${rounds.length} Rounds` : `View ${rounds.length} Rounds`}</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    roundsExpanded ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <AnimatePresence initial={false}>
                {roundsExpanded && (
                  <motion.div
                    initial={prefersReduced ? false : { height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={prefersReduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
                    transition={{ duration: prefersReduced ? 0 : 0.25, ease: 'easeOut' }}
                    className="overflow-hidden"
                  >
                    <ol className="mt-2.5 space-y-2 rounded-lg border border-border bg-bg p-3">
                      {rounds.map((round, idx) => (
                        <li key={round.title || round.name || idx} className="text-xs">
                          <p className="font-mono font-semibold text-primary">
                            Round {idx + 1}: {cleanText(round.title || round.name)}
                          </p>
                          {cleanText(round.description || round.details) && (
                            <p className="mt-0.5 text-text-secondary">
                              {cleanText(round.description || round.details)}
                            </p>
                          )}
                        </li>
                      ))}
                    </ol>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}
        </div>

        {/* Bottom action / metadata */}
        <div className="mt-5 space-y-4 border-t border-border pt-4">
          {showAsUpcoming ? (
            <>
              {isNextUpcoming && hasDate && (
                <CountdownTimer targetDate={event.date} onComplete={handleTimerComplete} />
              )}
              {!isNextUpcoming && hasDate && (
                <span className="inline-block rounded-lg border border-primary/20 bg-blue-soft px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-primary-hover">
                  Scheduled: {event.date}
                </span>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3">
                {deadlineText ? (
                  <span className="font-mono text-xs text-text-secondary">
                    Deadline: <strong className="text-ink">{deadlineText}</strong>
                  </span>
                ) : (
                  <span />
                )}

                {registrationLink && (
                  <a
                    href={registrationLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="paper-btn-primary inline-flex items-center gap-1.5 px-4 py-2 font-mono text-xs uppercase tracking-wider"
                  >
                    <span>Register</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </>
          ) : (
            <div className="space-y-2.5 text-xs">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1 rounded-lg border border-border bg-bg-alt px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-text-secondary">
                  <CheckCircle2 className="h-3 w-3 text-green" />
                  Completed
                </span>
                {event.participants > 0 && (
                  <span className="flex items-center gap-1.5 text-text-secondary">
                    <Users className="h-3.5 w-3.5 text-primary" />
                    <strong className="text-ink">{event.participants}</strong> Participants
                  </span>
                )}
              </div>
              {winners && (
                <p className="flex items-start gap-2 text-text-secondary">
                  <Trophy className="mt-0.5 h-3.5 w-3.5 shrink-0 text-green" />
                  <span>{winners}</span>
                </p>
              )}
              {highlights && (
                <p className="flex items-start gap-2 text-text-secondary">
                  <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                  <span>{highlights}</span>
                </p>
              )}

              {gallery.length > 0 && (
                <button
                  type="button"
                  onClick={() => onOpenGallery(event)}
                  className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-border bg-bg px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-ink transition hover:border-primary hover:text-primary"
                >
                  <ImageIcon className="h-4 w-4" />
                  <span>View Gallery ({gallery.length})</span>
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </GlassCard>
  );
}
