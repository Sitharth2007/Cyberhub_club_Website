import React from 'react';
import siteData from '../../data/site.json';

/**
 * Renders the club shortName (e.g. "CYBER HUB") from site.json in Cyber Blue and Hub Green.
 * Uses light-surface ink tokens by default, or dark-panel neon tokens when `dark` is true.
 */
export function BrandWordmark({ className = '', showClub = false, dark = false }) {
  const words = (siteData.shortName || siteData.clubName || 'CYBER HUB').trim().split(/\s+/);
  const firstWord = words[0] || '';
  const secondWord = words.slice(1).join(' ');

  return (
    <span className={`font-display font-bold tracking-wide ${className}`}>
      <span
        className={
          dark
            ? 'text-dark-blue drop-shadow-[0_0_10px_rgba(59,130,246,0.55)]'
            : 'text-primary'
        }
      >
        {firstWord}
      </span>
      {secondWord && (
        <>
          {' '}
          <span
            className={
              dark
                ? 'text-dark-green drop-shadow-[0_0_10px_rgba(57,255,20,0.45)]'
                : 'text-green'
            }
          >
            {secondWord}
          </span>
        </>
      )}
      {showClub && (
        <span
          className={`ml-2 font-mono text-xs font-medium tracking-[0.25em] align-middle ${
            dark ? 'text-dark-green' : 'text-green-ink'
          }`}
        >
          CLUB
        </span>
      )}
    </span>
  );
}

export function SplitHeading({ as: Tag = 'h2', children, className = '' }) {
  return <Tag className={`font-display font-bold tracking-tight ${className}`}>{children}</Tag>;
}
