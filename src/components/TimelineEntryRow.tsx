import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type {
  DomainId,
  DomainNode,
  TimelineEntry,
} from '../data/portfolio';
import { CrossRefChip } from './primitives/CrossRefChip';
import { DraftMarker } from './primitives/DraftMarker';
import { MarginNote } from './primitives/MarginNote';

interface TimelineEntryRowProps {
  entry: TimelineEntry;
  trackLabel: 'Engineering' | 'Education';
  nodes: DomainNode[];
  activeSkill: string | null;
  activeDomain: DomainId | null;
  isHighlighted: boolean;
  isDimmed: boolean;
  defaultExpanded?: boolean;
  showPlaceholderNotices: boolean;
  onSelectDomain: (domainId: DomainId) => void;
  onSelectSkill: (skillLabel: string) => void;
}

export function TimelineEntryRow({
  entry,
  trackLabel,
  nodes,
  activeSkill,
  activeDomain,
  isHighlighted,
  isDimmed,
  defaultExpanded = false,
  showPlaceholderNotices,
  onSelectDomain,
  onSelectSkill,
}: TimelineEntryRowProps) {
  const [expanded, setExpanded] = useState(defaultExpanded);
  const panelId = `timeline-panel-${entry.id}`;

  const isVerified = !entry.isPlaceholder;
  const badgeLabel =
    entry.verificationLabel ?? (isVerified ? 'Verified' : 'Draft');
  const displayRole = entry.role;
  const displayLocation = entry.location;
  const displaySummary = entry.summary;
  const linkedDomains = (entry.domainIds ?? [])
    .map((id) => nodes.find((node) => node.id === id))
    .filter((node): node is DomainNode => Boolean(node));
  const skillRefs = entry.skillRefs ?? [];

  return (
    <li
      className={`relative border-t rule-dark transition-opacity duration-200 first:border-t-0 ${
        isDimmed ? 'opacity-45 hover:opacity-100' : 'opacity-100'
      }`}
    >
      {/* Timeline axis dot */}
      <span
        aria-hidden="true"
        className={`absolute top-8 -left-[25px] hidden h-3 w-3 rounded-none border sm:block ${
          isVerified
            ? 'border-ultramarine-light bg-ultramarine-light'
            : 'border-brick-light bg-carbon border-dashed'
        }`}
      />

      <div
        className={`py-6 ${
          isHighlighted
            ? 'border-l-2 border-ultramarine-light pl-4 sm:pl-5'
            : ''
        }`}
      >
        {/* Expand/collapse trigger header */}
        <button
          type="button"
          aria-expanded={expanded}
          aria-controls={panelId}
          onClick={() => setExpanded((prev) => !prev)}
          className="group flex w-full cursor-pointer flex-col gap-3 text-left focus-visible:outline-gallery sm:flex-row sm:items-start sm:justify-between sm:gap-6"
        >
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-mono text-xs uppercase tracking-[0.06em] text-mist">
                {trackLabel}
              </span>
              {isVerified ? (
                <span className="inline-flex items-center rounded-[2px] border border-ultramarine-light/55 bg-ultramarine-light/15 px-1.5 py-0.5 font-mono text-xs font-medium leading-tight text-ultramarine-light">
                  {badgeLabel}
                </span>
              ) : (
                <DraftMarker label={badgeLabel} surface="dark" />
              )}
            </div>

            <h4 className="mt-2 font-display text-xl font-semibold leading-snug tracking-[-0.015em] text-gallery transition-colors group-hover:text-ultramarine-light sm:text-[1.35rem]">
              {entry.organization}
            </h4>
            <p
              className={`mt-0.5 text-sm font-medium ${
                isVerified ? 'text-ultramarine-light' : 'text-brick-light'
              }`}
            >
              {displayRole}
            </p>
          </div>

          <div className="flex items-center gap-4 sm:shrink-0 sm:pt-1 sm:text-right">
            <div>
              <p className="font-mono text-xs text-gallery">{entry.period}</p>
              {displayLocation ? (
                <p className="mt-0.5 text-xs text-mist">{displayLocation}</p>
              ) : null}
            </div>
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-gallery/25 text-gallery transition-colors group-hover:border-ultramarine-light group-hover:text-ultramarine-light">
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  expanded ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </span>
          </div>
        </button>

        {/* Smooth CSS grid-row accordion */}
        <div
          id={panelId}
          className="grid transition-[grid-template-rows] duration-300"
          style={{
            gridTemplateRows: expanded ? '1fr' : '0fr',
            transitionTimingFunction: 'var(--ease-reveal)',
          }}
        >
          <div className="overflow-hidden">
            <div className="grid grid-cols-1 gap-6 pt-5 lg:grid-cols-12 lg:gap-8">
              <div className="lg:col-span-8">
                <p
                  className={`max-w-[62ch] text-sm leading-relaxed ${
                    isVerified ? 'text-gallery/90' : 'text-mist'
                  }`}
                >
                  {displaySummary}
                </p>

                {entry.highlights.length > 0 ? (
                  <ul className="mt-4 list-disc space-y-2 pl-4 text-sm leading-relaxed text-gallery/90 marker:text-ultramarine-light">
                    {entry.highlights.map((item, idx) => (
                      <li key={idx} className="max-w-[62ch]">
                        {item}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-3 font-mono text-xs text-mist">
                    {isVerified
                      ? 'Subjects and responsibilities awaiting addition.'
                      : 'Detailed responsibilities pending confirmation.'}
                  </p>
                )}

                {/* Linked domains & skills wired to global focus */}
                {linkedDomains.length > 0 || skillRefs.length > 0 ? (
                  <div className="mt-5 flex flex-wrap gap-2">
                    {linkedDomains.map((node) => (
                      <CrossRefChip
                        key={node.id}
                        code={node.code}
                        label={node.shortLabel}
                        surface="dark"
                        active={activeDomain === node.id}
                        onClick={() => onSelectDomain(node.id)}
                      />
                    ))}
                    {skillRefs.map((skill) => (
                      <CrossRefChip
                        key={skill}
                        label={skill}
                        surface="dark"
                        active={activeSkill === skill}
                        onClick={() => onSelectSkill(skill)}
                      />
                    ))}
                  </div>
                ) : null}
              </div>

              <div className="lg:col-span-4">
                {entry.marginNote &&
                (showPlaceholderNotices || !entry.isPlaceholder) ? (
                  <MarginNote
                    label={isVerified ? 'Appointment note' : 'Confirmation note'}
                    surface="dark"
                  >
                    <p>{entry.marginNote}</p>
                  </MarginNote>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </div>
    </li>
  );
}
