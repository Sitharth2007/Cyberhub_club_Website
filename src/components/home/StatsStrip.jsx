import React from 'react';
import { Users, CalendarCheck, Terminal, ShieldCheck } from 'lucide-react';
import statsData from '../../data/stats.json';
import { GlassCard } from '../common/GlassCard';
import { RevealGroup, RevealItem } from '../common/RevealSection';
import { CountUp } from '../reactbits/CountUp';

const ICON_MAP = {
  Users,
  CalendarCheck,
  Terminal,
  ShieldCheck
};

const GRID_COLS_BY_COUNT = {
  1: 'lg:grid-cols-1 max-w-xs mx-auto',
  2: 'lg:grid-cols-2 max-w-2xl mx-auto',
  3: 'lg:grid-cols-3',
  4: 'lg:grid-cols-4',
  5: 'lg:grid-cols-5'
};

function hasNumericValue(value) {
  if (value === '' || value === null || value === undefined) return false;
  return !Number.isNaN(Number(value));
}

function StatItem({ item }) {
  const Icon = ICON_MAP[item.icon] || ShieldCheck;

  return (
    <GlassCard className="flex flex-col items-center p-6 text-center">
      <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-lg border border-primary/20 bg-blue-soft text-primary-hover">
        <Icon className="h-6 w-6" />
      </div>
      <p className="font-display text-3xl font-extrabold text-primary sm:text-4xl">
        <CountUp to={Number(item.value)} duration={1.4} />
        {item.suffix}
      </p>
      <p className="mt-1 font-mono text-xs font-medium uppercase tracking-wider text-text-secondary">
        {item.label}
      </p>
    </GlassCard>
  );
}

/**
 * Animated stats strip using React Bits CountUp, driven by /src/data/stats.json.
 * Counters with empty or non-numeric values are hidden automatically.
 */
export function StatsStrip() {
  const visibleStats = Array.isArray(statsData)
    ? statsData.filter((item) => item && hasNumericValue(item.value))
    : [];

  if (visibleStats.length === 0) {
    return null;
  }

  const gridColsClass =
    GRID_COLS_BY_COUNT[Math.min(visibleStats.length, 5)] || 'lg:grid-cols-4';

  return (
    <section aria-label="Club statistics" className="py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealGroup className={`grid grid-cols-2 gap-4 lg:gap-6 ${gridColsClass}`}>
          {visibleStats.map((item) => (
            <RevealItem key={item.id}>
              <StatItem item={item} />
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
