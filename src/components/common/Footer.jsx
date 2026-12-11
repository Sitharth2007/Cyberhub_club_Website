import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Linkedin, Github, Youtube, Mail, MapPin } from 'lucide-react';
import siteData from '../../data/site.json';
import { useIsMobile } from '../../hooks/useIsMobile';
import { cleanText, hasValue } from '../../utils/dataHelpers';
import { BrandWordmark } from './BrandWordmark';
import { Squares } from '../reactbits/Squares';

const QUICK_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/team', label: 'Core Team' },
  { to: '/events', label: 'Events' },
  { to: '/contact', label: 'Contact' }
];

/**
 * Dark-panel footer (#07111F) with electric blue and neon green accents.
 */
export function Footer() {
  const isMobile = useIsMobile();
  const year = new Date().getFullYear();

  const socials = siteData.socials || {};
  const socialItems = [
    { href: socials.instagram, label: 'Instagram', Icon: Instagram },
    { href: socials.linkedin, label: 'LinkedIn', Icon: Linkedin },
    { href: socials.github, label: 'GitHub', Icon: Github },
    { href: socials.youtube, label: 'YouTube', Icon: Youtube }
  ].filter((item) => hasValue(item.href));

  const email = cleanText(siteData.email);
  const collegeName = cleanText(siteData.collegeName);
  const description = cleanText(siteData.description);
  const tagline = cleanText(siteData.tagline);
  const clubName = cleanText(siteData.clubName);

  return (
    <footer className="relative z-10 overflow-hidden border-t border-white/10 bg-dark-panel text-on-dark">
      {/* React Bits Squares background on dark footer only (disabled on small screens for mobile perf) */}
      {!isMobile && (
        <div className="absolute inset-0 z-0 opacity-70" aria-hidden="true">
          <Squares
            direction="diagonal"
            speed={0.25}
            squareSize={48}
            borderColor="rgba(59, 130, 246, 0.14)"
            hoverFillColor="rgba(57, 255, 20, 0.1)"
          />
        </div>
      )}

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Brand column */}
          <div className="space-y-4">
            <Link to="/" className="inline-flex items-center gap-3">
              <img
                src="/logo.png"
                alt={`${clubName || 'Club'} Logo`}
                className="h-11 w-11 rounded-lg object-cover mix-blend-screen"
                loading="lazy"
              />
              <BrandWordmark className="text-xl" dark />
            </Link>
            {description && (
              <p className="max-w-sm text-sm leading-relaxed text-on-dark/80">
                {description}
              </p>
            )}
            {tagline && (
              <p className="font-mono text-xs tracking-[0.18em] text-dark-blue">
                {tagline}
              </p>
            )}
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-on-dark">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-on-dark/80 transition hover:text-dark-blue"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Socials */}
          <div className="space-y-4">
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-on-dark">
              Connect
            </h3>
            <div className="space-y-2 text-sm text-on-dark/80">
              {email && (
                <a
                  href={`mailto:${email}`}
                  className="flex items-center gap-2 break-all transition hover:text-dark-blue"
                >
                  <Mail className="h-4 w-4 shrink-0 text-dark-blue" />
                  <span>{email}</span>
                </a>
              )}
              {collegeName && (
                <p className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-dark-green" />
                  <span>{collegeName}</span>
                </p>
              )}
            </div>

            {socialItems.length > 0 && (
              <div className="flex items-center gap-3 pt-1">
                {socialItems.map(({ href, label, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-on-dark/85 transition hover:border-dark-blue hover:text-dark-blue hover:shadow-dark-blue-glow"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 font-mono text-xs text-on-dark/70 sm:flex-row">
          <p>
            &copy; {year} {clubName}. All rights reserved.
          </p>
          {collegeName && <p className="text-center sm:text-right">{collegeName}</p>}
        </div>
      </div>
    </footer>
  );
}
