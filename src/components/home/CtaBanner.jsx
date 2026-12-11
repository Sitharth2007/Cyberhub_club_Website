import React from 'react';
import { MessageCircle } from 'lucide-react';
import siteData from '../../data/site.json';
import { WHATSAPP_LINK } from '../../config/constants';
import { cleanText } from '../../utils/dataHelpers';
import { GlassCard } from '../common/GlassCard';
import { BrandWordmark } from '../common/BrandWordmark';

/**
 * Final Home CTA banner inviting visitors into the club's WhatsApp community.
 */
export function CtaBanner() {
  const whatsappLink = cleanText(siteData.whatsappLink) || WHATSAPP_LINK;

  return (
    <section className="py-12 pb-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <GlassCard hover={false} className="p-8 text-center sm:p-12">
          <div className="mx-auto max-w-2xl space-y-5">
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
              Ready to join the <BrandWordmark className="text-3xl sm:text-4xl" />?
            </h2>
            <p className="text-sm leading-relaxed text-text-secondary sm:text-base">
              Get instant updates on upcoming CTFs, hands-on security labs, internship prep circles, and campus tech builds.
            </p>
            {whatsappLink && (
              <div className="pt-2">
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="paper-btn-primary inline-flex items-center gap-2.5 px-7 py-3.5 font-mono text-xs uppercase tracking-wider"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Join CYBERHUB</span>
                </a>
              </div>
            )}
          </div>
        </GlassCard>
      </div>
    </section>
  );
}
