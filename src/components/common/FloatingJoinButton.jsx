import React from 'react';
import { MessageCircle } from 'lucide-react';
import siteData from '../../data/site.json';
import { WHATSAPP_LINK } from '../../config/constants';
import { cleanText } from '../../utils/dataHelpers';
import { BrandWordmark } from './BrandWordmark';

/**
 * Floating WhatsApp CTA in Paper & Ink style:
 * - Desktop: fixed right-edge surface tab with solid 1px border and subtle shadow.
 * - Mobile: compact button at the bottom-right corner.
 */
export function FloatingJoinButton() {
  const whatsappLink = cleanText(siteData.whatsappLink) || WHATSAPP_LINK;
  const clubName = cleanText(siteData.clubName) || 'CYBER HUB';

  if (!whatsappLink) return null;

  return (
    <>
      {/* Desktop right-side floating tab */}
      <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Join ${clubName} on WhatsApp`}
        className="fixed right-0 top-1/2 z-40 hidden -translate-y-1/2 items-center gap-2.5 rounded-l-lg border border-r-0 border-border bg-surface px-3.5 py-2.5 text-sm font-semibold text-ink shadow-paper transition-all duration-150 hover:border-green hover:pr-5 md:flex"
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-green-soft text-green-ink">
          <MessageCircle className="h-4 w-4" />
        </span>
        <span className="font-display text-xs font-bold tracking-wide">
          Join <BrandWordmark className="text-xs" />
        </span>
      </a>

      {/* Mobile bottom-right compact icon button */}
      <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Join ${clubName} on WhatsApp`}
        className="fixed bottom-5 right-4 z-40 flex h-12 w-12 items-center justify-center rounded-lg border border-green bg-green text-white shadow-paper transition-colors hover:bg-green-ink md:hidden"
      >
        <MessageCircle className="h-6 w-6" />
      </a>
    </>
  );
}
