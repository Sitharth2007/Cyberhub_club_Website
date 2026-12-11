import React, { useEffect, useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X, MessageCircle } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { BrandWordmark } from './BrandWordmark';
import siteData from '../../data/site.json';
import { WHATSAPP_LINK } from '../../config/constants';
import { cleanText } from '../../utils/dataHelpers';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/team', label: 'Team' },
  { to: '/events', label: 'Events' },
  { to: '/contact', label: 'Contact' }
];

/**
 * Sticky paper-surface navbar with active link highlighting and mobile drawer.
 */
export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();
  const whatsappLink = cleanText(siteData.whatsappLink) || WHATSAPP_LINK;
  const clubName = cleanText(siteData.clubName) || 'CYBER HUB Club';

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-surface shadow-paper">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        {/* Brand */}
        <Link
          to="/"
          className="flex items-center gap-2.5 rounded-lg py-1"
        >
          <span className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-lg border border-border bg-dark-panel p-0.5">
            <img
              src="/logo.png"
              alt={`${clubName} Logo`}
              className="h-full w-full object-contain mix-blend-screen"
            />
          </span>
          <BrandWordmark className="text-lg sm:text-xl" />
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'font-semibold text-primary'
                      : 'text-text-secondary hover:text-ink'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="navbar-active-indicator"
                        className="absolute inset-x-2 -bottom-0.5 h-0.5 rounded-lg bg-primary"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Desktop Join CTA */}
        {whatsappLink && (
          <div className="hidden md:block">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="paper-btn-primary inline-flex items-center gap-2 px-4 py-2 font-mono text-xs uppercase tracking-wider"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Join CYBERHUB</span>
            </a>
          </div>
        )}

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-bg text-ink transition hover:border-primary md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile slide-in drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 top-16 z-40 bg-ink/35 md:hidden"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              aria-label="Mobile navigation drawer"
              className="fixed right-0 top-16 z-50 flex h-[calc(100vh-4rem)] w-72 flex-col justify-between border-l border-border bg-surface p-6 shadow-paper md:hidden"
            >
              <ul className="space-y-2">
                {NAV_LINKS.map((item) => (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      end={item.to === '/'}
                      className={({ isActive }) =>
                        `block rounded-lg border px-4 py-3 text-base font-medium transition ${
                          isActive
                            ? 'border-primary bg-blue-soft font-semibold text-primary-hover'
                            : 'border-transparent text-text-secondary hover:border-border hover:bg-bg hover:text-ink'
                        }`
                      }
                    >
                      {item.label}
                    </NavLink>
                  </li>
                ))}
              </ul>

              {whatsappLink && (
                <div className="border-t border-border pt-5">
                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="paper-btn-primary flex w-full items-center justify-center gap-2 px-4 py-3 font-mono text-xs uppercase tracking-wider"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Join CYBERHUB</span>
                  </a>
                </div>
              )}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
