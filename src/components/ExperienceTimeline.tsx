import { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import type {
  DomainId,
  FocusState,
  PortfolioContent,
} from '../data/portfolio';
import {
  entryMatchesFocus,
  getSectionCounts,
  hasActiveFocus,
} from '../lib/crossRef';
import { BandShell } from './primitives/BandShell';
import { TimelineEntryRow } from './TimelineEntryRow';

type TrackFilter = 'both' | 'engineering' | 'education';

const TRACK_OPTIONS: Array<{ id: TrackFilter; label: string }> = [
  { id: 'both', label: 'Both' },
  { id: 'engineering', label: 'Engineering' },
  { id: 'education', label: 'Education' },
];

interface ExperienceTimelineProps {
  content: PortfolioContent;
  focus: FocusState;
  showPlaceholderNotices: boolean;
  onSelectDomain: (domainId: DomainId | null) => void;
  onSelectSkill: (skillLabel: string) => void;
  onClearFocus: () => void;
}

export function ExperienceTimeline({
  content,
  focus,
  showPlaceholderNotices,
  onSelectDomain,
  onSelectSkill,
  onClearFocus,
}: ExperienceTimelineProps) {
  const [trackFilter, setTrackFilter] = useState<TrackFilter>('both');
  const nodes = content.domainNodes ?? [];
  const counts = getSectionCounts(content);
  const focusActive = hasActiveFocus(focus);

  const showEngineering = trackFilter === 'both' || trackFilter === 'engineering';
  const showEducation = trackFilter === 'both' || trackFilter === 'education';

  const visibleEngineering = content.professionalExperience;
  const visibleTeaching = content.teachingExperience;

  const engRows = showEngineering ? visibleEngineering : [];
  const eduRows = showEducation ? visibleTeaching : [];

  const visibleVerified =
    engRows.filter((e) => !e.isPlaceholder).length +
    eduRows.filter((e) => !e.isPlaceholder).length;
  const visibleDraft =
    engRows.filter((e) => e.isPlaceholder).length +
    eduRows.filter((e) => e.isPlaceholder).length;

  const handleDomainToggle = (domainId: DomainId) => {
    onSelectDomain(focus.domain === domainId ? null : domainId);
  };

  return (
    <BandShell id="experience" surface="carbon" borderedTop={true}>
      {/* Band header + Dual-track filter */}
      <div className="grid grid-cols-1 gap-8 border-b rule-dark pb-8 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <p className="font-mono text-xs tracking-[0.06em] text-ultramarine-light">
            § 03 / § 04
          </p>
          <h2
            id="experience-heading"
            className="mt-2 font-display text-[clamp(2rem,4.2vw,3.5rem)] font-semibold leading-[1.02] tracking-[-0.025em] text-gallery"
          >
            Experience &amp; Teaching
          </h2>
          <p className="mt-3 max-w-[58ch] text-base leading-relaxed text-mist">
            Software engineering roles and Computer Science teaching
            appointments across junior-college, undergraduate, and postgraduate
            cohorts.
          </p>
        </div>

        <div className="lg:col-span-5 lg:flex lg:flex-col lg:items-end">
          <div
            role="group"
            aria-label="Filter timeline tracks"
            className="flex flex-wrap gap-2"
          >
            {TRACK_OPTIONS.map((option) => {
              const active = trackFilter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setTrackFilter(option.id)}
                  className={`min-h-[44px] cursor-pointer rounded-[2px] border px-4 py-2 font-mono text-xs font-medium uppercase tracking-[0.06em] transition-colors focus-visible:outline-gallery ${
                    active
                      ? 'border-ultramarine-light bg-ultramarine-light text-carbon'
                      : 'border-gallery/25 bg-transparent text-gallery hover:border-gallery'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>

          <p aria-live="polite" className="mt-3 font-mono text-xs text-mist">
            Showing {visibleVerified}{' '}
            {visibleVerified === 1 ? 'verified record' : 'verified records'}
            {visibleDraft > 0 ? ` / ${visibleDraft} pending` : ''}
          </p>
        </div>
      </div>

      {/* Global focus banner inside dark band */}
      {focusActive ? (
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border border-ultramarine-light/40 bg-ultramarine-light/10 px-4 py-3 text-xs text-gallery">
          <span className="font-mono">
            Highlighting rows matching active focus; unmatched entries are
            dimmed.
          </span>
          <button
            type="button"
            onClick={onClearFocus}
            className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 border border-gallery/35 px-3 py-1 font-mono text-xs text-gallery transition-colors hover:bg-gallery hover:text-carbon focus-visible:outline-gallery"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Clear focus
          </button>
        </div>
      ) : null}

      {/* Dual-track ledger */}
      <div className="mt-10 space-y-14">
        {/* Track 1: Engineering */}
        {showEngineering ? (
          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4">
              <div className="flex flex-wrap items-baseline gap-3">
                <span className="font-mono text-xs text-ultramarine-light">
                  SE.02
                </span>
                <h3 className="font-display text-2xl font-semibold tracking-[-0.02em] text-gallery">
                  Engineering Track
                </h3>
              </div>
              <p className="font-mono text-xs text-mist">
                {counts.experience.verified} verified
                {counts.experience.draft > 0
                  ? ` / ${counts.experience.draft} confirm required`
                  : ''}
              </p>
            </div>

            {visibleEngineering.length === 0 ? (
              <p className="border border-dashed rule-dark px-5 py-6 text-sm text-mist">
                No engineering records added yet.
              </p>
            ) : (
              <ol className="border-b rule-dark sm:ml-2 sm:border-l sm:pl-6">
                {visibleEngineering.map((entry) => {
                  const matched = entryMatchesFocus(
                    entry,
                    focus,
                    content,
                    'engineering',
                  );
                  return (
                    <TimelineEntryRow
                      key={entry.id}
                      entry={entry}
                      trackLabel="Engineering"
                      nodes={nodes}
                      activeSkill={focus.skill}
                      activeDomain={focus.domain}
                      isHighlighted={focusActive && matched}
                      isDimmed={focusActive && !matched}
                      defaultExpanded={false}
                      showPlaceholderNotices={showPlaceholderNotices}
                      onSelectDomain={handleDomainToggle}
                      onSelectSkill={onSelectSkill}
                    />
                  );
                })}
              </ol>
            )}
          </div>
        ) : null}

        {/* Track 2: Education / Teaching — preserves #teaching anchor always */}
        <div id="teaching" className="scroll-mt-10">
          {showEducation ? (
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4">
                <div className="flex flex-wrap items-baseline gap-3">
                  <span className="font-mono text-xs text-ultramarine-light">
                    § 04 / ED.01
                  </span>
                  <h3 className="font-display text-2xl font-semibold tracking-[-0.02em] text-gallery">
                    Teaching &amp; Education Track
                  </h3>
                </div>
                <p className="font-mono text-xs text-mist">
                  {counts.teaching.verified} verified
                  {counts.teaching.draft > 0
                    ? ` / ${counts.teaching.draft} draft`
                    : ''}
                </p>
              </div>

              {visibleTeaching.length === 0 ? (
                <p className="border border-dashed rule-dark px-5 py-6 text-sm text-mist">
                  No teaching records added yet.
                </p>
              ) : (
                <ol className="border-b rule-dark sm:ml-2 sm:border-l sm:pl-6">
                  {visibleTeaching.map((entry) => {
                    const matched = entryMatchesFocus(
                      entry,
                      focus,
                      content,
                      'education',
                    );
                    return (
                      <TimelineEntryRow
                        key={entry.id}
                        entry={entry}
                        trackLabel="Education"
                        nodes={nodes}
                        activeSkill={focus.skill}
                        activeDomain={focus.domain}
                        isHighlighted={focusActive && matched}
                        isDimmed={focusActive && !matched}
                        defaultExpanded={!entry.isPlaceholder}
                        showPlaceholderNotices={showPlaceholderNotices}
                        onSelectDomain={handleDomainToggle}
                        onSelectSkill={onSelectSkill}
                      />
                    );
                  })}
                </ol>
              )}
            </div>
          ) : (
            <div className="flex flex-wrap items-center justify-between gap-4 border border-dashed rule-dark px-5 py-5">
              <p className="text-sm text-mist">
                § 04 Teaching &amp; Education track is currently hidden by the{' '}
                <strong className="text-gallery">Engineering</strong> filter.
              </p>
              <button
                type="button"
                onClick={() => setTrackFilter('both')}
                className="min-h-[44px] cursor-pointer rounded-[2px] border border-gallery/30 px-4 py-2 font-mono text-xs text-gallery transition-colors hover:border-ultramarine-light hover:text-ultramarine-light"
              >
                Show both tracks
              </button>
            </div>
          )}
        </div>
      </div>
    </BandShell>
  );
}
