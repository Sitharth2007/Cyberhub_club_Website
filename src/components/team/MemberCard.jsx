import React, { useState } from 'react';
import { Linkedin, Github } from 'lucide-react';
import { cleanText, getInitials } from '../../utils/dataHelpers';
import { GlassCard } from '../common/GlassCard';

/**
 * Team / Faculty / Alumni card with automatic initials avatar fallback when photo is missing,
 * subtle hover effects, and hidden social buttons when links are absent.
 */
export function MemberCard({ member, large = false }) {
  const [imgError, setImgError] = useState(false);
  const name = cleanText(member.name) || 'Club Member';
  const role = cleanText(member.role);
  const department = cleanText(member.department);
  const bio = cleanText(member.bio);
  const domain = cleanText(member.domain);
  const photo = cleanText(member.photo);
  const linkedin = cleanText(member.linkedin);
  const github = cleanText(member.github);
  const hasPhoto = Boolean(photo) && !imgError;

  return (
    <GlassCard
      className={`group relative flex h-full flex-col justify-between text-center transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-md ${
        large ? 'p-7 sm:p-8' : 'p-6'
      }`}
    >
      {/* Top domain badge */}
      {domain && (
        <div className="mb-3 flex justify-center">
          <span className="rounded-lg border border-green/20 bg-green-soft px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-green-ink">
            {domain}
          </span>
        </div>
      )}

      <div className="flex flex-1 flex-col items-center">
        {/* Centered Large Curved-Square Portrait / Initials Avatar */}
        {hasPhoto ? (
          <img
            src={photo}
            alt={name}
            loading="lazy"
            onError={() => setImgError(true)}
            className={`${
              large ? 'h-56 w-56' : 'h-48 w-48'
            } shrink-0 rounded-[18px] border-2 border-border object-cover ring-4 ring-blue-soft/60 transition-all duration-200 group-hover:border-primary group-hover:ring-primary/20`}
          />
        ) : (
          <div
            aria-hidden="true"
            className={`${
              large ? 'h-56 w-56 text-5xl' : 'h-48 w-48 text-4xl'
            } flex shrink-0 items-center justify-center rounded-[18px] border-2 border-primary/25 bg-blue-soft font-display font-bold text-primary-hover ring-4 ring-blue-soft/50 transition-all duration-200 group-hover:border-primary group-hover:ring-primary/20`}
          >
            {getInitials(name) || 'CH'}
          </div>
        )}

        <div className="mt-4 min-w-0 w-full space-y-1">
          <h3
            className={`truncate font-display font-bold text-ink ${
              large ? 'text-xl' : 'text-lg'
            }`}
          >
            {name}
          </h3>
          {role && <p className="text-sm font-semibold text-primary">{role}</p>}
          {department && (
            <p className="font-mono text-xs text-text-secondary">{department}</p>
          )}
        </div>

        {bio && (
          <p className="mt-3 text-sm leading-relaxed text-text-secondary">{bio}</p>
        )}
      </div>

      {(linkedin || github) && (
        <div className="mt-5 flex items-center justify-center gap-2.5 border-t border-border pt-4">
          {linkedin && (
            <a
              href={linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${name} LinkedIn`}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-bg text-text-secondary transition hover:border-primary hover:bg-blue-soft hover:text-primary"
            >
              <Linkedin className="h-4 w-4" />
            </a>
          )}
          {github && (
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${name} GitHub`}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-bg text-text-secondary transition hover:border-primary hover:bg-blue-soft hover:text-primary"
            >
              <Github className="h-4 w-4" />
            </a>
          )}
        </div>
      )}
    </GlassCard>
  );
}
