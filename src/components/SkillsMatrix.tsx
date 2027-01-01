import { ArrowUpRight, RotateCcw } from 'lucide-react';
import type {
  FocusState,
  PortfolioContent,
  SkillEntry,
  SkillVerification,
} from '../data/portfolio';
import {
  getAllSkillEntries,
  getSectionCounts,
  getSkillUsage,
  hasActiveFocus,
  skillEntryMatchesFocus,
} from '../lib/crossRef';
import { BandShell } from './primitives/BandShell';
import { CrossRefChip } from './primitives/CrossRefChip';
import { DraftMarker } from './primitives/DraftMarker';

interface SkillsMatrixProps {
  content: PortfolioContent;
  focus: FocusState;
  showPlaceholderNotices: boolean;
  onSelectSkill: (skillLabel: string) => void;
  onClearFocus: () => void;
}

interface TierSpec {
  id: SkillVerification;
  code: string;
  title: string;
  description: string;
  badgeLabel?: string;
}

const TIER_SPECS: TierSpec[] = [
  {
    id: 'confirmed',
    code: 'T.01',
    title: 'Confirmed Experience',
    description:
      'Established technical experience and teaching domain supported by existing professional history.',
  },
  {
    id: 'focus-area',
    code: 'T.02',
    title: 'Active Focus & Tool Usage',
    description:
      'Genuine AI tool usage and active learning areas—explicitly distinct from confirmed commercial AI engineering.',
    badgeLabel: 'Active focus',
  },
  {
    id: 'confirm-required',
    code: 'T.03',
    title: 'Confirmation Pending',
    description:
      'Web stack skills held pending explicit proficiency confirmation before publishing as established.',
    badgeLabel: 'Confirm pending',
  },
  {
    id: 'placeholder',
    code: 'T.04',
    title: 'Placeholder Slots',
    description:
      'Awaiting verified SDKs, frameworks, courses, or certifications.',
    badgeLabel: 'Placeholder',
  },
];

export function SkillsMatrix({
  content,
  focus,
  showPlaceholderNotices,
  onSelectSkill,
  onClearFocus,
}: SkillsMatrixProps) {
  const allEntries = getAllSkillEntries(content);
  const counts = getSectionCounts(content);
  const focusActive = hasActiveFocus(focus);
  const nodes = content.domainNodes ?? [];

  const getDomainCode = (domainId: string) =>
    nodes.find((n) => n.id === domainId)?.code ?? domainId.toUpperCase();

  const visibleTiers = TIER_SPECS.filter((tier) => {
    if (tier.id === 'placeholder' && !showPlaceholderNotices) return false;
    return allEntries.some((entry) => entry.verification === tier.id);
  });

  const renderRow = (entry: SkillEntry) => {
    const matched = skillEntryMatchesFocus(entry, focus, content);
    const usage = getSkillUsage(content, entry.label);
    const isInteractive = entry.verification !== 'placeholder';
    const isSelected = focus.skill === entry.label;

    return (
      <div
        key={entry.label}
        className={`grid grid-cols-1 gap-3 border-t rule-light py-4 transition-opacity duration-200 sm:grid-cols-12 sm:items-center sm:gap-4 ${
          focusActive && !matched ? 'opacity-40 hover:opacity-100' : 'opacity-100'
        } ${isSelected ? 'bg-burnt-tint/55 px-3 -mx-3' : ''}`}
      >
        <div className="sm:col-span-5">
          {isInteractive ? (
            <CrossRefChip
              label={entry.label}
              active={isSelected}
              muted={entry.verification !== 'confirmed'}
              onClick={() => onSelectSkill(entry.label)}
              title={entry.note}
            />
          ) : (
            <span className="inline-flex items-center rounded-[2px] border border-dashed border-brick/50 bg-burnt-tint px-2.5 py-1 text-xs font-medium text-brick">
              {entry.label}
            </span>
          )}
          {entry.note ? (
            <p className="mt-1.5 text-xs leading-relaxed text-charcoal">
              {entry.note}
            </p>
          ) : null}
        </div>

        <div className="flex flex-wrap gap-1.5 sm:col-span-3">
          {entry.domainIds.map((dId) => (
            <span
              key={dId}
              className="rounded-[2px] border rule-light bg-ivory px-2 py-0.5 font-mono text-xs text-charcoal"
            >
              {getDomainCode(dId)}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between gap-2 font-mono text-xs text-charcoal sm:col-span-4 sm:justify-end">
          <span>
            <strong className="text-charcoal">{usage.verifiedTotal}</strong>{' '}
            verified /{' '}
            <strong className={usage.draftTotal > 0 ? 'text-brick' : 'text-charcoal'}>
              {usage.draftTotal}
            </strong>{' '}
            draft
          </span>
          {isSelected ? (
            <a
              href="#system-map"
              className="inline-flex items-center gap-0.5 font-medium text-burnt-deep hover:underline"
            >
              Map
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ) : null}
        </div>
      </div>
    );
  };

  return (
    <BandShell id="skills" surface="vellum-grid" borderedTop={true}>
      <div className="grid grid-cols-1 gap-8 border-b rule-light pb-8 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <p className="font-mono text-xs tracking-[0.06em] text-burnt-deep">
            § 05
          </p>
          <h2
            id="skills-heading"
            className="mt-2 font-display text-[clamp(2rem,4.2vw,3.5rem)] font-semibold leading-[1.02] tracking-[-0.025em] text-charcoal"
          >
            Skills &amp; Evidence Matrix
          </h2>
          <p className="mt-3 max-w-[60ch] text-base leading-relaxed text-charcoal">
            Structured by verification tier rather than arbitrary progress bars.
            Click any skill to highlight linked records and inspect its evidence
            in the System Map.
          </p>
        </div>

        <div className="lg:col-span-5 lg:flex lg:flex-col lg:items-end">
          <dl className="flex flex-wrap gap-x-5 gap-y-2 font-mono text-xs">
            <div>
              <dt className="inline text-charcoal">Confirmed: </dt>
              <dd className="inline font-semibold text-charcoal">
                {counts.skills.confirmed}
              </dd>
            </div>
            <div>
              <dt className="inline text-charcoal">Active focus: </dt>
              <dd className="inline font-semibold text-burnt-deep">
                {counts.skills.focusArea}
              </dd>
            </div>
            {counts.skills.confirmRequired > 0 ? (
              <div>
                <dt className="inline text-charcoal">Pending: </dt>
                <dd className="inline font-semibold text-brick">
                  {counts.skills.confirmRequired}
                </dd>
              </div>
            ) : null}
          </dl>

          {focusActive ? (
            <button
              type="button"
              onClick={onClearFocus}
              className="mt-3 inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-[2px] border border-charcoal/30 bg-ivory px-3.5 py-1.5 font-mono text-xs text-charcoal transition-colors hover:border-burnt hover:text-burnt-deep"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Clear focus
            </button>
          ) : null}
        </div>
      </div>

      {/* Column legend on sm+ */}
      <div className="mt-10 space-y-12">
        {visibleTiers.map((tier) => {
          const entries = allEntries.filter((e) => e.verification === tier.id);
          return (
            <section
              key={tier.id}
              aria-labelledby={`skills-tier-${tier.id}`}
              className="border rule-light bg-ivory p-5 sm:p-7"
            >
              <div className="flex flex-col gap-2 pb-5 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-mono text-xs text-burnt-deep">
                      {tier.code}
                    </span>
                    <h3
                      id={`skills-tier-${tier.id}`}
                      className="font-display text-xl font-semibold tracking-[-0.015em] text-charcoal"
                    >
                      {tier.title}
                    </h3>
                    {tier.badgeLabel ? (
                      <DraftMarker label={tier.badgeLabel} />
                    ) : null}
                  </div>
                  <p className="mt-1.5 max-w-[62ch] text-sm text-charcoal">
                    {tier.description}
                  </p>
                </div>
                <p className="shrink-0 font-mono text-xs text-charcoal">
                  {entries.length} {entries.length === 1 ? 'item' : 'items'}
                </p>
              </div>

              <div className="hidden grid-cols-12 gap-4 pb-2 font-mono text-xs uppercase tracking-[0.06em] text-charcoal sm:grid">
                <span className="col-span-5">Capability</span>
                <span className="col-span-3">Domains</span>
                <span className="col-span-4 text-right">
                  Linked Evidence (V / D)
                </span>
              </div>

              <div>{entries.map(renderRow)}</div>
            </section>
          );
        })}
      </div>
    </BandShell>
  );
}
