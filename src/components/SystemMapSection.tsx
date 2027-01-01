import { ArrowDownRight, RotateCcw } from 'lucide-react';
import type {
  DomainId,
  EdgeId,
  FocusState,
  PortfolioContent,
} from '../data/portfolio';
import {
  getAllSkillEntries,
  getDomainCounts,
  getIntersectionCounts,
  getSkillUsage,
  hasActiveFocus,
  skillEntryMatchesFocus,
} from '../lib/crossRef';
import { BandShell } from './primitives/BandShell';
import { CrossRefChip } from './primitives/CrossRefChip';
import { DraftMarker } from './primitives/DraftMarker';
import { MarginNote } from './primitives/MarginNote';
import { DomainGraph } from './DomainGraph';

interface SystemMapSectionProps {
  content: PortfolioContent;
  focus: FocusState;
  showPlaceholderNotices: boolean;
  onSelectDomain: (id: DomainId | null) => void;
  onSelectEdge: (id: EdgeId | null) => void;
  onSelectSkill: (skillLabel: string) => void;
  onClearFocus: () => void;
}

export function SystemMapSection({
  content,
  focus,
  showPlaceholderNotices,
  onSelectDomain,
  onSelectEdge,
  onSelectSkill,
  onClearFocus,
}: SystemMapSectionProps) {
  const nodes = content.domainNodes ?? [];
  const intersections = content.domainIntersections ?? [];

  const activeNode = focus.domain
    ? nodes.find((item) => item.id === focus.domain) ?? null
    : null;
  const activeIntersection = focus.edge
    ? intersections.find((item) => item.id === focus.edge) ?? null
    : null;

  const nodeCounts = focus.domain
    ? getDomainCounts(content, focus.domain)
    : null;
  const edgeCounts = focus.edge
    ? getIntersectionCounts(content, focus.edge)
    : null;
  const activeSkillEntry = focus.skill
    ? getAllSkillEntries(content).find((s) => s.label === focus.skill) ?? null
    : null;
  const activeSkillUsage = focus.skill
    ? getSkillUsage(content, focus.skill)
    : null;

  const allSkills = getAllSkillEntries(content);
  const matchingSkills = hasActiveFocus(focus)
    ? allSkills.filter((skill) => skillEntryMatchesFocus(skill, focus, content))
    : [];

  const confirmedTotal = allSkills.filter(
    (s) => s.verification === 'confirmed',
  ).length;
  const focusAreaTotal = allSkills.filter(
    (s) => s.verification === 'focus-area',
  ).length;
  const confirmPendingTotal = allSkills.filter(
    (s) => s.verification === 'confirm-required',
  ).length;
  const verifiedRecordsTotal =
    content.professionalExperience.filter((e) => !e.isPlaceholder).length +
    content.teachingExperience.filter((e) => !e.isPlaceholder).length +
    content.projects.filter((p) => !p.isPlaceholder).length +
    content.publications.filter((p) => !p.isPlaceholder).length;
  const draftRecordsTotal =
    content.professionalExperience.filter((e) => e.isPlaceholder).length +
    content.teachingExperience.filter((e) => e.isPlaceholder).length +
    content.projects.filter((p) => p.isPlaceholder).length +
    content.publications.filter((p) => p.isPlaceholder).length;

  return (
    <BandShell id="system-map" surface="vellum-grid" borderedTop={true}>
      <div className="mb-10 grid grid-cols-1 gap-6 border-b rule-light pb-8 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <p className="font-mono text-xs tracking-[0.06em] text-ultramarine">
            § 02
          </p>
          <h2
            id="system-map-heading"
            className="mt-2 font-display text-[clamp(2rem,4.2vw,3.5rem)] font-semibold leading-[1.02] tracking-[-0.025em] text-carbon"
          >
            System Map
          </h2>
          <p className="mt-3 max-w-[58ch] text-base leading-relaxed text-slate">
            Explore how Computer Science Education, Software Engineering, and
            active Applied AI exploration intersect—with verified evidence kept
            strictly separate from draft records.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 lg:col-span-5 lg:justify-end">
          {hasActiveFocus(focus) ? (
            <button
              type="button"
              onClick={onClearFocus}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-[2px] border border-carbon/25 bg-gallery px-4 py-2 font-mono text-xs font-medium text-carbon transition-colors hover:border-ultramarine hover:text-ultramarine"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Clear active focus
            </button>
          ) : (
            <p className="font-mono text-xs text-slate">
              Select a node or edge intersection
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
        {/* Expanded interactive triangle & intersection hotspots */}
        <div className="lg:col-span-7">
          <DomainGraph
            nodes={nodes}
            intersections={intersections}
            activeDomain={focus.domain}
            activeEdge={focus.edge}
            onSelectDomain={onSelectDomain}
            onSelectEdge={onSelectEdge}
            variant="expanded"
          />
          <p className="mt-3 font-mono text-xs text-slate">
            Primary nodes focus one domain; brick tags inspect intersections
            between two domains.
          </p>
        </div>

        {/* Live specification readout panel */}
        <div
          aria-live="polite"
          className="border rule-light bg-gallery p-6 sm:p-8 lg:col-span-5"
        >
          {activeNode && nodeCounts ? (
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b rule-light pb-4">
                <span className="font-mono text-xs font-medium text-ultramarine">
                  {activeNode.code}
                </span>
                {activeNode.id === 'ai' ? (
                  <DraftMarker label="Active focus" />
                ) : (
                  <span className="font-mono text-xs text-slate">
                    Primary domain
                  </span>
                )}
              </div>

              <h3 className="mt-4 font-display text-2xl font-semibold tracking-[-0.02em] text-carbon">
                {activeNode.title}
              </h3>

              <p className="mt-3 font-serif text-base leading-relaxed text-slate">
                {activeNode.thesis}
              </p>

              {/* Truthful verified vs draft counts table */}
              <dl className="mt-6 grid grid-cols-2 gap-3 border-y rule-light py-4 font-mono text-xs">
                <div>
                  <dt className="text-slate">Confirmed skills</dt>
                  <dd className="mt-0.5 text-lg font-semibold text-carbon">
                    {nodeCounts.skills.confirmed}
                  </dd>
                </div>
                <div>
                  <dt className="text-slate">Active focus / pending</dt>
                  <dd className="mt-0.5 text-lg font-semibold text-carbon">
                    {nodeCounts.skills.focusArea +
                      nodeCounts.skills.confirmRequired}
                  </dd>
                </div>
                <div>
                  <dt className="text-slate">Verified records</dt>
                  <dd className="mt-0.5 text-lg font-semibold text-carbon">
                    {nodeCounts.experience.verified +
                      nodeCounts.teaching.verified +
                      nodeCounts.projects.verified +
                      nodeCounts.publications.verified}
                  </dd>
                </div>
                <div>
                  <dt className="text-slate">Draft records</dt>
                  <dd className="mt-0.5 text-lg font-semibold text-brick">
                    {nodeCounts.experience.draft +
                      nodeCounts.teaching.draft +
                      nodeCounts.projects.draft +
                      nodeCounts.publications.draft}
                  </dd>
                </div>
              </dl>

              {matchingSkills.length > 0 ? (
                <div className="mt-5">
                  <p className="font-mono text-xs uppercase tracking-[0.06em] text-slate">
                    Linked skills (click to focus)
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {matchingSkills.map((skill) => (
                      <CrossRefChip
                        key={skill.label}
                        label={skill.label}
                        muted={skill.verification !== 'confirmed'}
                        active={focus.skill === skill.label}
                        onClick={() => onSelectSkill(skill.label)}
                        title={skill.note}
                      />
                    ))}
                  </div>
                </div>
              ) : null}

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={`#${activeNode.targetSectionId}`}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[2px] bg-ultramarine px-4 py-2 text-xs font-medium text-gallery transition-colors hover:bg-ultramarine-deep"
                >
                  <span>Go to {activeNode.targetSectionId}</span>
                  <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>

              {showPlaceholderNotices ? (
                <MarginNote label="Evidence note" className="mt-6">
                  <p>{activeNode.marginNote}</p>
                </MarginNote>
              ) : null}
            </div>
          ) : activeIntersection && edgeCounts ? (
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b rule-light pb-4">
                <span className="font-mono text-xs font-medium text-brick">
                  {activeIntersection.code}
                </span>
                <span className="font-mono text-xs text-slate">
                  Intersection
                </span>
              </div>

              <h3 className="mt-4 font-display text-2xl font-semibold tracking-[-0.02em] text-carbon">
                {activeIntersection.label}
              </h3>

              <p className="mt-3 font-serif text-base leading-relaxed text-slate">
                {activeIntersection.annotation}
              </p>

              <dl className="mt-6 grid grid-cols-2 gap-3 border-y rule-light py-4 font-mono text-xs">
                <div>
                  <dt className="text-slate">Confirmed skills</dt>
                  <dd className="mt-0.5 text-lg font-semibold text-carbon">
                    {edgeCounts.skills.confirmed}
                  </dd>
                </div>
                <div>
                  <dt className="text-slate">Active focus / pending</dt>
                  <dd className="mt-0.5 text-lg font-semibold text-carbon">
                    {edgeCounts.skills.focusArea +
                      edgeCounts.skills.confirmRequired}
                  </dd>
                </div>
                <div>
                  <dt className="text-slate">Verified records</dt>
                  <dd className="mt-0.5 text-lg font-semibold text-carbon">
                    {edgeCounts.experience.verified +
                      edgeCounts.teaching.verified +
                      edgeCounts.projects.verified}
                  </dd>
                </div>
                <div>
                  <dt className="text-slate">Draft records</dt>
                  <dd className="mt-0.5 text-lg font-semibold text-brick">
                    {edgeCounts.experience.draft +
                      edgeCounts.teaching.draft +
                      edgeCounts.projects.draft}
                  </dd>
                </div>
              </dl>

              {matchingSkills.length > 0 ? (
                <div className="mt-5">
                  <p className="font-mono text-xs uppercase tracking-[0.06em] text-slate">
                    Shared skills
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {matchingSkills.map((skill) => (
                      <CrossRefChip
                        key={skill.label}
                        label={skill.label}
                        muted={skill.verification !== 'confirmed'}
                        active={focus.skill === skill.label}
                        onClick={() => onSelectSkill(skill.label)}
                        title={skill.note}
                      />
                    ))}
                  </div>
                </div>
              ) : null}

              <div className="mt-6">
                <a
                  href={`#${activeIntersection.targetSectionId}`}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[2px] bg-carbon px-4 py-2 text-xs font-medium text-gallery transition-colors hover:bg-ultramarine"
                >
                  <span>Jump to {activeIntersection.targetSectionId}</span>
                  <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          ) : activeSkillUsage ? (
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b rule-light pb-4">
                <span className="font-mono text-xs font-medium text-ultramarine">
                  SKILL REF
                </span>
                {activeSkillEntry?.verification === 'confirmed' ? (
                  <span className="font-mono text-xs text-carbon">
                    Confirmed experience
                  </span>
                ) : activeSkillEntry?.verification === 'focus-area' ? (
                  <DraftMarker label="Active focus" />
                ) : activeSkillEntry?.verification === 'confirm-required' ? (
                  <DraftMarker label="Confirm pending" />
                ) : (
                  <DraftMarker label="Placeholder" />
                )}
              </div>

              <h3 className="mt-4 font-display text-2xl font-semibold tracking-[-0.02em] text-carbon">
                {activeSkillUsage.skill}
              </h3>

              {activeSkillEntry?.note ? (
                <p className="mt-2 font-serif text-sm italic leading-relaxed text-slate">
                  {activeSkillEntry.note}
                </p>
              ) : null}

              <dl className="mt-6 grid grid-cols-2 gap-3 border-y rule-light py-4 font-mono text-xs">
                <div>
                  <dt className="text-slate">Verified links</dt>
                  <dd className="mt-0.5 text-lg font-semibold text-carbon">
                    {activeSkillUsage.verifiedTotal}
                  </dd>
                </div>
                <div>
                  <dt className="text-slate">Draft links</dt>
                  <dd className="mt-0.5 text-lg font-semibold text-brick">
                    {activeSkillUsage.draftTotal}
                  </dd>
                </div>
                <div>
                  <dt className="text-slate">Experience (V / D)</dt>
                  <dd className="mt-0.5 font-semibold text-carbon">
                    {activeSkillUsage.experience.verified} /{' '}
                    {activeSkillUsage.experience.draft}
                  </dd>
                </div>
                <div>
                  <dt className="text-slate">Teaching / Projects (V / D)</dt>
                  <dd className="mt-0.5 font-semibold text-carbon">
                    {activeSkillUsage.teaching.verified +
                      activeSkillUsage.projects.verified}{' '}
                    /{' '}
                    {activeSkillUsage.teaching.draft +
                      activeSkillUsage.projects.draft}
                  </dd>
                </div>
              </dl>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="#skills"
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[2px] bg-ultramarine px-4 py-2 text-xs font-medium text-gallery transition-colors hover:bg-ultramarine-deep"
                >
                  <span>View in Skills</span>
                  <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={onClearFocus}
                  className="inline-flex min-h-[44px] cursor-pointer items-center rounded-[2px] border border-carbon/25 px-4 py-2 text-xs font-medium text-carbon transition-colors hover:border-ultramarine hover:text-ultramarine"
                >
                  Back to baseline
                </button>
              </div>
            </div>
          ) : (
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.06em] text-slate">
                Evidence Baseline
              </p>
              <h3 className="mt-3 font-display text-2xl font-semibold tracking-[-0.02em] text-carbon">
                Verified facts vs. active drafts
              </h3>
              <p className="mt-3 font-serif text-base leading-relaxed text-slate">
                Every count below derives directly from the portfolio data
                module. Draft placeholders are never counted as verified
                experience, projects, or publications.
              </p>

              <dl className="mt-6 grid grid-cols-2 gap-4 border-y rule-light py-5 font-mono text-xs">
                <div>
                  <dt className="text-slate">Confirmed skills</dt>
                  <dd className="mt-1 text-2xl font-semibold text-carbon">
                    {confirmedTotal}
                  </dd>
                </div>
                <div>
                  <dt className="text-slate">Active AI focus</dt>
                  <dd className="mt-1 text-2xl font-semibold text-carbon">
                    {focusAreaTotal}
                  </dd>
                </div>
                <div>
                  <dt className="text-slate">Confirm pending</dt>
                  <dd className="mt-1 text-2xl font-semibold text-brick">
                    {confirmPendingTotal}
                  </dd>
                </div>
                <div>
                  <dt className="text-slate">Verified / Draft items</dt>
                  <dd className="mt-1 text-2xl font-semibold text-carbon">
                    {verifiedRecordsTotal}
                    <span className="text-sm font-normal text-slate">
                      {' '}
                      / {draftRecordsTotal}
                    </span>
                  </dd>
                </div>
              </dl>

              <p className="mt-5 text-xs leading-relaxed text-slate">
                Click any node (<span className="font-mono text-carbon">ED.01</span>,{' '}
                <span className="font-mono text-carbon">SE.02</span>,{' '}
                <span className="font-mono text-carbon">AI.03</span>) or brick
                intersection tag to filter linked skills and inspect section
                breakdowns.
              </p>
            </div>
          )}
        </div>
      </div>
    </BandShell>
  );
}
