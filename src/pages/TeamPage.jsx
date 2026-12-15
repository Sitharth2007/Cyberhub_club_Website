import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import teamData from '../data/team.json';
import siteData from '../data/site.json';
import { WHATSAPP_LINK } from '../config/constants';
import { cleanText } from '../utils/dataHelpers';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { PageTransition } from '../components/common/PageTransition';
import { RevealGroup, RevealItem, RevealSection } from '../components/common/RevealSection';
import { BrandWordmark } from '../components/common/BrandWordmark';
import { GlassCard } from '../components/common/GlassCard';
import { MemberCard } from '../components/team/MemberCard';

const FILTER_TABS = [
  'All',
  'Core',
  'Technical',
  'Content',
  'Design',
  'Editorial',
  'Marketing',
  'Sponsorship',
];

const DOMAIN_TAB_MAP = {
  Core: ['leadership', 'core'],
  technical: ['technical', 'tech'],
  Content: ['content'],
  Design:['Design'],
  Editorial:['editorial'],
  Marketing:['marketing'],
  Sponsorship: ['sponsor']
};

export default function TeamPage() {
  const prefersReduced = useReducedMotion();
  const clubName = cleanText(siteData.clubName) || 'CYBER HUB Club';
  const whatsappLink = cleanText(siteData.whatsappLink) || WHATSAPP_LINK;

  useDocumentTitle(
    'Team',
    `Meet the faculty advisors, student leads, and alumni driving ${clubName}.`
  );

  const [activeDomain, setActiveDomain] = useState('All');

  const faculty = Array.isArray(teamData.facultyAdvisors) ? teamData.facultyAdvisors : [];
  const coreTeam = Array.isArray(teamData.coreTeam) ? teamData.coreTeam : [];
  const alumni = Array.isArray(teamData.alumni) ? teamData.alumni : [];

  const hasDomainField = useMemo(
    () => coreTeam.some((member) => Boolean(cleanText(member.domain))),
    [coreTeam]
  );

  const filteredCore = useMemo(() => {
    if (!hasDomainField || activeDomain === 'All') return coreTeam;
    const accepted = DOMAIN_TAB_MAP[activeDomain.toLowerCase()] || [activeDomain.toLowerCase()];
    return coreTeam.filter((member) =>
      accepted.includes(cleanText(member.domain).toLowerCase())
    );
  }, [coreTeam, activeDomain, hasDomainField]);

  return (
    <PageTransition>
      <div className="mx-auto max-w-7xl space-y-16 px-4 py-14 sm:px-6 lg:px-8">
        {/* Header */}
        <header className="mx-auto max-w-3xl text-center">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-primary">
            The Squad
          </p>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-5xl">
            Meet Our <BrandWordmark className="text-3xl sm:text-5xl" /> Team
          </h1>
          <p className="mt-4 text-text-secondary">
            Mentors, organizers, CTF builders, and designers powering the {cleanText(siteData.shortName) || 'CYBER HUB'} community.
          </p>
        </header>

        {/* Faculty Advisors */}
        {faculty.length > 0 && (
          <RevealSection as="section" className="space-y-6">
            <div className="text-center">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-green-ink">
                Mentorship
              </p>
              <h2 className="mt-1 font-display text-2xl font-bold text-ink sm:text-3xl">
                Faculty Advisors
              </h2>
            </div>
            <RevealGroup className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
              {faculty.map((advisor) => (
                <RevealItem key={advisor.id} className="h-full">
                  <MemberCard member={advisor} large />
                </RevealItem>
              ))}
            </RevealGroup>
          </RevealSection>
        )}

        {/* Core Team */}
        <RevealSection as="section" className="space-y-8">
          <div className="space-y-5 text-center">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                Office Bearers &amp; Leads
              </p>
              <h2 className="mt-1 font-display text-2xl font-bold text-ink sm:text-3xl">
                {activeDomain === 'All' ? 'Cyber Hub Office Bearers' : `${activeDomain} Team`}
              </h2>
            </div>

            {hasDomainField && (
              <div
                role="tablist"
                aria-label="Filter team members by domain"
                className="flex flex-wrap justify-center gap-2"
              >
                {FILTER_TABS.map((tab) => {
                  const active = activeDomain === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveDomain(tab)}
                      className={`rounded-lg border px-3.5 py-1.5 font-mono text-xs font-semibold uppercase tracking-wider transition ${
                        active
                          ? 'border-primary bg-blue-soft text-primary-hover'
                          : 'border-border bg-surface text-text-secondary hover:border-primary hover:text-ink'
                      }`}
                    >
                      {tab}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {filteredCore.length > 0 ? (
            <motion.div
              layout={!prefersReduced}
              className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
            >
              <AnimatePresence mode="popLayout">
                {filteredCore.map((member) => (
                  <motion.div
                    key={member.id}
                    layout={!prefersReduced}
                    initial={prefersReduced ? false : { opacity: 0, scale: 0.96, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: -8 }}
                    transition={{ duration: prefersReduced ? 0 : 0.3, ease: 'easeOut' }}
                    className="h-full"
                  >
                    <MemberCard member={member} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          ) : (
            <GlassCard hover={false} className="p-8 text-center text-text-secondary">
              No members listed under {activeDomain} yet.
            </GlassCard>
          )}
        </RevealSection>

        {/* Optional Alumni */}
        {alumni.length > 0 && (
          <RevealSection as="section" className="space-y-6">
            <div className="text-center">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-green-ink">
                Legacy
              </p>
              <h2 className="mt-1 font-display text-2xl font-bold text-ink sm:text-3xl">
                Notable Alumni
              </h2>
            </div>
            <RevealGroup className="mx-auto grid max-w-5xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {alumni.map((alum) => (
                <RevealItem key={alum.id} className="h-full">
                  <MemberCard member={alum} />
                </RevealItem>
              ))}
            </RevealGroup>
          </RevealSection>
        )}

        {/* Join the Team CTA */}
        <RevealSection as="section">
          <GlassCard hover={false} className="p-8 text-center sm:p-10">
            <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
              Want to Join the Team?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-text-secondary sm:text-base">
              We recruit student coordinators across Leadership, Technical, Creative, PR, and Event Management every semester. Hop into our WhatsApp hub to catch the next recruitment call!
            </p>
            {whatsappLink && (
              <div className="mt-6">
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="paper-btn-primary inline-flex items-center gap-2 px-6 py-3 font-mono text-xs uppercase tracking-wider"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Join CYBERHUB</span>
                </a>
              </div>
            )}
          </GlassCard>
        </RevealSection>
      </div>
    </PageTransition>
  );
}
