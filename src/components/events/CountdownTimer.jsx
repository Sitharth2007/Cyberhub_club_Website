import React, { useEffect, useState } from 'react';
import { getLocalDateStr, isValidDateStr } from '../../utils/dataHelpers';

function calculateRemaining(targetDateStr) {
  if (!isValidDateStr(targetDateStr)) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, expired: true, invalid: true };
  }
  const todayStr = getLocalDateStr();
  if (targetDateStr < todayStr) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, expired: true, past: true };
  }
  const target = new Date(`${targetDateStr}T09:00:00`).getTime();
  const diff = Math.max(0, target - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    expired: diff <= 0,
    past: false,
    invalid: false
  };
}

/**
 * Live countdown timer (days, hours, minutes, seconds) to an upcoming event's date.
 * Automatically switches to a "Completed" state once the date has passed.
 */
export function CountdownTimer({ targetDate, onComplete }) {
  const [timeLeft, setTimeLeft] = useState(() => calculateRemaining(targetDate));

  useEffect(() => {
    const next = calculateRemaining(targetDate);
    setTimeLeft(next);
    if (next.past && typeof onComplete === 'function') {
      onComplete();
    }
    if (next.invalid || next.past) return undefined;

    const timer = setInterval(() => {
      const updated = calculateRemaining(targetDate);
      setTimeLeft(updated);
      if (updated.past && typeof onComplete === 'function') {
        onComplete();
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate, onComplete]);

  if (timeLeft.invalid) {
    return (
      <span className="inline-block rounded-lg border border-border bg-bg px-3 py-1 font-mono text-xs font-medium text-text-secondary">
        Date to be announced
      </span>
    );
  }

  if (timeLeft.past) {
    return (
      <span className="inline-block rounded-lg border border-border bg-bg-alt px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-text-secondary">
        Completed
      </span>
    );
  }

  if (timeLeft.expired) {
    return (
      <span className="inline-block rounded-lg bg-green-soft px-3 py-1 font-mono text-xs font-semibold text-green-ink">
        Happening Today
      </span>
    );
  }

  const units = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hrs', value: timeLeft.hours },
    { label: 'Min', value: timeLeft.minutes },
    { label: 'Sec', value: timeLeft.seconds }
  ];

  return (
    <div className="grid grid-cols-4 gap-2" aria-label="Event countdown">
      {units.map((unit) => (
        <div
          key={unit.label}
          className="rounded-lg border border-border bg-bg py-1.5 text-center"
        >
          <p className="font-mono text-sm font-bold text-primary">
            {String(unit.value).padStart(2, '0')}
          </p>
          <p className="font-mono text-[10px] uppercase tracking-wider text-text-secondary">
            {unit.label}
          </p>
        </div>
      ))}
    </div>
  );
}
