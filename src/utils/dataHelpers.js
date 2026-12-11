/**
 * Shared helpers for safely formatting JSON data fields and handling missing/placeholder values.
 */

const BRACKET_PLACEHOLDER_RE = /^\[[^\]]+\]$/;

/**
 * Returns a trimmed string, or '' if the value is missing or a bracketed placeholder like "[NAME]".
 */
export function cleanText(value) {
  if (typeof value !== 'string') return '';
  const trimmed = value.trim();
  if (!trimmed || BRACKET_PLACEHOLDER_RE.test(trimmed)) return '';
  return trimmed;
}

/**
 * Returns true if a link/image value is non-empty and not a bracketed placeholder.
 */
export function hasValue(value) {
  return cleanText(value).length > 0;
}

/**
 * Returns the local calendar date in YYYY-MM-DD format.
 */
export function getLocalDateStr(now = new Date()) {
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Returns true if a string is a valid YYYY-MM-DD calendar date.
 */
export function isValidDateStr(dateStr) {
  if (typeof dateStr !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(dateStr.trim())) {
    return false;
  }
  const parsed = new Date(`${dateStr.trim()}T00:00:00`);
  return !Number.isNaN(parsed.getTime());
}

/**
 * Splits events into Upcoming (nearest date first, TBA/missing dates last)
 * and Past (newest date first).
 */
export function splitAndSortEvents(events, todayStr = getLocalDateStr()) {
  if (!Array.isArray(events)) {
    return { upcomingEvents: [], pastEvents: [] };
  }

  const upcomingDated = [];
  const upcomingTba = [];
  const pastEvents = [];

  events.forEach((evt) => {
    if (!evt) return;
    const dateVal = cleanText(evt.date);
    if (!isValidDateStr(dateVal)) {
      upcomingTba.push(evt);
    } else if (dateVal >= todayStr) {
      upcomingDated.push(evt);
    } else {
      pastEvents.push(evt);
    }
  });

  upcomingDated.sort((a, b) => a.date.localeCompare(b.date));
  pastEvents.sort((a, b) => b.date.localeCompare(a.date));

  return {
    upcomingEvents: [...upcomingDated, ...upcomingTba],
    pastEvents
  };
}

/**
 * Extracts up to 2 uppercase initials from a name for avatar fallbacks.
 */
export function getInitials(name = '') {
  return cleanText(name)
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');
}
