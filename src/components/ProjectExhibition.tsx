import { useState } from 'react';
import { ArrowUpRight, LayoutList, Layers, RotateCcw } from 'lucide-react';
import type {
  DomainId,
  FocusState,
  PortfolioContent,
  ProjectCategory,
  ProjectItem,
} from '../data/portfolio';
import {
  getSectionCounts,
  hasActiveFocus,
  projectMatchesFocus,
} from '../lib/crossRef';
import { isSafeExternalUrl } from '../lib/url';
import { ArchitectureDiagram, type DiagramSurface } from './ArchitectureDiagram';
import { BandShell } from './primitives/BandShell';
import { CrossRefChip } from './primitives/CrossRefChip';
import { DraftMarker } from './primitives/DraftMarker';

type ViewMode = 'exhibit' | 'index';
type CategoryFilter = 'All' | ProjectCategory;

const CATEGORY_OPTIONS: CategoryFilter[] = [
  'All',
  'Software',
  'AI Apps',
  'Teaching',
];

interface ProjectExhibitionProps {
  content: PortfolioContent;
  focus: FocusState;
  showPlaceholderNotices: boolean;
  onOpenCaseStudy: (
    projectId: string,
    trigger: HTMLButtonElement | null,
  ) => void;
  onSelectDomain: (domainId: DomainId | null) => void;
  onSelectSkill: (skillLabel: string) => void;
  onClearFocus: () => void;
}

export function ProjectExhibition({
  content,
  focus,
  showPlaceholderNotices,
  onOpenCaseStudy,
  onSelectDomain,
  onSelectSkill,
  onClearFocus,
}: ProjectExhibitionProps) {
  const [viewMode, setViewMode] = useState<ViewMode>('exhibit');
  const [category, setCategory] = useState<CategoryFilter>('All');

  const nodes = content.domainNodes ?? [];
  const counts = getSectionCounts(content);
  const focusActive = hasActiveFocus(focus);

  const filtered = content.projects.filter((project) => {
    if (category !== 'All' && project.category !== category) return false;
    return projectMatchesFocus(project, focus, content);
  });

  const filteredVerified = filtered.filter((p) => !p.isPlaceholder).length;
  const filteredDraft = filtered.length - filteredVerified;

  const handleDomainToggle = (domainId: DomainId) => {
    onSelectDomain(focus.domain === domainId ? null : domainId);
  };

  const renderExhibitPlate = (project: ProjectItem, index: number) => {
    // Alternating Swiss exhibition polarity across plates
    const tone: DiagramSurface =
      index % 3 === 1 ? 'ultramarine' : index % 3 === 2 ? 'vellum' : 'light';
    const isUltra = tone === 'ultramarine';
    const isVellum = tone === 'vellum';
    const plateBg = isUltra
      ? 'bg-ultramarine text-gallery border-ultramarine'
      : isVellum
        ? 'bg-vellum text-carbon rule-light'
        : 'bg-gallery text-carbon rule-light';

    const linkedDomains = (project.domainIds ?? [])
      .map((id) => nodes.find((node) => node.id === id))
      .filter((node): node is typeof nodes[number] => Boolean(node));
    const badgeLabel =
      project.stageLabel ?? (project.isPlaceholder ? 'Draft' : 'Verified');
    const safeLive = isSafeExternalUrl(project.liveUrl) ? project.liveUrl : null;
    const safeRepo = isSafeExternalUrl(project.repoUrl) ? project.repoUrl : null;

    return (
      <article
        key={project.id}
        className={`grid grid-cols-1 gap-8 border p-6 sm:p-8 lg:grid-cols-12 lg:gap-10 lg:p-10 ${plateBg}`}
      >
        <div className="flex flex-col lg:col-span-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2.5">
              <span
                className={`font-mono text-xs font-semibold ${
                  isUltra ? 'text-gallery' : 'text-ultramarine'
                }`}
              >
                {project.code ?? `EX.0${index + 1}`}
              </span>
              <span
                className={`font-mono text-xs ${
                  isUltra ? 'text-gallery/80' : 'text-slate'
                }`}
              >
                {project.category}
              </span>
            </div>

            {project.isPlaceholder ? (
              <DraftMarker
                label={badgeLabel}
                surface={isUltra ? 'ultramarine' : 'light'}
              />
            ) : (
              <span
                className={`rounded-[2px] border px-1.5 py-0.5 font-mono text-xs font-medium ${
                  isUltra
                    ? 'border-gallery/60 text-gallery'
                    : 'border-ultramarine/40 bg-ultramarine/10 text-ultramarine'
                }`}
              >
                Verified
              </span>
            )}
          </div>

          <h3
            className="mt-4 font-display text-[clamp(1.75rem,3.6vw,2.75rem)] font-semibold leading-[0.98] tracking-[-0.025em] transition-all duration-300"
            style={{
              fontVariationSettings: isUltra ? '"wdth" 114' : '"wdth" 100',
            }}
          >
            {project.title}
          </h3>

          <p
            className={`mt-4 max-w-[54ch] font-serif text-base leading-relaxed ${
              isUltra ? 'text-gallery/90' : 'text-slate'
            }`}
          >
            {project.summary}
          </p>

          {/* Linked domain & skill cross-references */}
          {linkedDomains.length > 0 || (project.skillRefs ?? []).length > 0 ? (
            <div className="mt-5 flex flex-wrap gap-2">
              {linkedDomains.map((node) => (
                <CrossRefChip
                  key={node.id}
                  code={node.code}
                  label={node.shortLabel}
                  surface={isUltra ? 'ultramarine' : 'light'}
                  active={focus.domain === node.id}
                  onClick={() => handleDomainToggle(node.id)}
                />
              ))}
              {(project.skillRefs ?? []).map((skill) => (
                <CrossRefChip
                  key={skill}
                  label={skill}
                  surface={isUltra ? 'ultramarine' : 'light'}
                  active={focus.skill === skill}
                  onClick={() => onSelectSkill(skill)}
                />
              ))}
            </div>
          ) : null}

          <div className="mt-auto flex flex-wrap items-center gap-3 pt-7">
            <button
              type="button"
              onClick={(event) => onOpenCaseStudy(project.id, event.currentTarget)}
              className={`inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-[2px] px-5 py-2.5 text-sm font-medium transition-colors ${
                isUltra
                  ? 'bg-gallery text-ultramarine hover:bg-carbon hover:text-gallery focus-visible:outline-gallery'
                  : 'bg-carbon text-gallery hover:bg-ultramarine'
              }`}
            >
              <span>Inspect specification</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>

            {safeLive ? (
              <a
                href={safeLive}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex min-h-[44px] items-center gap-1 rounded-[2px] border px-4 py-2 text-xs font-medium transition-colors ${
                  isUltra
                    ? 'border-gallery/55 text-gallery hover:bg-gallery/10'
                    : 'border-carbon/25 text-carbon hover:border-ultramarine hover:text-ultramarine'
                }`}
              >
                Live demo
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ) : null}

            {safeRepo ? (
              <a
                href={safeRepo}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex min-h-[44px] items-center gap-1 rounded-[2px] border px-4 py-2 text-xs font-medium transition-colors ${
                  isUltra
                    ? 'border-gallery/55 text-gallery hover:bg-gallery/10'
                    : 'border-carbon/25 text-carbon hover:border-ultramarine hover:text-ultramarine'
                }`}
              >
                Source
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ) : null}
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 lg:col-span-6">
          {project.architectureSteps && project.architectureSteps.length > 0 ? (
            <ArchitectureDiagram
              title={project.title}
              steps={project.architectureSteps}
              isConceptual={Boolean(project.diagramIsConceptual || project.isPlaceholder)}
              stageLabel={project.stageLabel}
              variant="compact"
              surface={tone}
            />
          ) : null}

          <p
            className={`border-t pt-3 font-mono text-xs leading-relaxed ${
              isUltra
                ? 'border-gallery/20 text-gallery/85'
                : 'rule-light text-slate'
            }`}
          >
            {project.year} — {project.problemAndApproach}
          </p>
        </div>
      </article>
    );
  };

  return (
    <BandShell id="projects" surface="gallery" borderedTop={true}>
      {/* Band Header + View Mode Toggle */}
      <div className="grid grid-cols-1 gap-8 border-b rule-light pb-8 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <p className="font-mono text-xs tracking-[0.06em] text-ultramarine">
            § 06
          </p>
          <h2
            id="projects-heading"
            className="mt-2 font-display text-[clamp(2rem,4.2vw,3.5rem)] font-semibold leading-[1.02] tracking-[-0.025em] text-carbon"
          >
            Project Exhibition
          </h2>
          <p className="mt-3 max-w-[60ch] text-base leading-relaxed text-slate">
            Technical exhibition plates and specification sheets. Planned
            concepts such as <strong className="text-carbon">StudyShelf</strong>{' '}
            and{' '}
            <strong className="text-carbon">AI Lead Qualification Agent</strong>{' '}
            are marked conceptual until built and verified.
          </p>
        </div>

        <div className="flex flex-col gap-3 lg:col-span-5 lg:items-end">
          <div
            role="group"
            aria-label="Project exhibition view mode"
            className="inline-flex border rule-light"
          >
            <button
              type="button"
              aria-pressed={viewMode === 'exhibit'}
              onClick={() => setViewMode('exhibit')}
              className={`inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 px-4 py-2 font-mono text-xs font-medium uppercase tracking-[0.05em] transition-colors ${
                viewMode === 'exhibit'
                  ? 'bg-carbon text-gallery'
                  : 'bg-gallery text-slate hover:text-carbon'
              }`}
            >
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              Exhibit View
            </button>
            <button
              type="button"
              aria-pressed={viewMode === 'index'}
              onClick={() => setViewMode('index')}
              className={`inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 border-l rule-light px-4 py-2 font-mono text-xs font-medium uppercase tracking-[0.05em] transition-colors ${
                viewMode === 'index'
                  ? 'bg-carbon text-gallery'
                  : 'bg-gallery text-slate hover:text-carbon'
              }`}
            >
              <LayoutList className="h-3.5 w-3.5" aria-hidden="true" />
              Spec Index
            </button>
          </div>

          <p className="font-mono text-xs text-slate">
            Total: {counts.projects.verified} verified / {counts.projects.draft}{' '}
            planned or draft
          </p>
        </div>
      </div>

      {/* Category Filter + Active Focus Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b rule-light py-5">
        <div
          role="group"
          aria-label="Filter projects by category"
          className="flex flex-wrap gap-2"
        >
          {CATEGORY_OPTIONS.map((opt) => {
            const active = category === opt;
            return (
              <button
                key={opt}
                type="button"
                aria-pressed={active}
                onClick={() => setCategory(opt)}
                className={`min-h-[40px] cursor-pointer rounded-[2px] border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? 'border-ultramarine bg-ultramarine text-gallery'
                    : 'rule-light bg-vellum/50 text-carbon hover:border-ultramarine hover:text-ultramarine'
                }`}
              >
                {opt}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {focusActive ? (
            <button
              type="button"
              onClick={onClearFocus}
              className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-[2px] border border-brick/45 bg-brick-tint px-3 py-1 font-mono text-xs text-brick transition-colors hover:border-brick"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Clear focus
            </button>
          ) : null}
          <p aria-live="polite" className="font-mono text-xs text-slate">
            Showing {filteredVerified} verified / {filteredDraft} draft
          </p>
        </div>
      </div>

      {/* Empty State */}
      {filtered.length === 0 ? (
        <div className="mt-10 border border-dashed rule-light bg-vellum/50 px-6 py-12 text-center">
          <p className="text-sm text-slate">
            No exhibits match the current category and active focus filter.
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => {
                setCategory('All');
                onClearFocus();
              }}
              className="min-h-[44px] cursor-pointer rounded-[2px] border border-carbon/30 bg-gallery px-4 py-2 font-mono text-xs font-medium text-carbon transition-colors hover:border-ultramarine hover:text-ultramarine"
            >
              Reset filters
            </button>
          </div>
        </div>
      ) : viewMode === 'exhibit' ? (
        <div className="mt-10 space-y-8">
          {filtered.map((project, index) => renderExhibitPlate(project, index))}
        </div>
      ) : (
        /* Swiss Spec Index Table */
        <div className="mt-8 overflow-x-auto border rule-light">
          <table className="w-full min-w-[640px] border-collapse text-left">
            <thead>
              <tr className="border-b rule-light bg-vellum font-mono text-xs uppercase tracking-[0.06em] text-slate">
                <th className="px-4 py-3 font-medium">ID</th>
                <th className="px-4 py-3 font-medium">Exhibit</th>
                <th className="px-4 py-3 font-medium">Category</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium">Year</th>
                <th className="px-4 py-3 text-right font-medium">Spec</th>
              </tr>
            </thead>
            <tbody className="divide-y rule-light bg-gallery text-sm">
              {filtered.map((project, index) => {
                const badgeLabel =
                  project.stageLabel ??
                  (project.isPlaceholder ? 'Draft' : 'Verified');
                return (
                  <tr
                    key={project.id}
                    className="transition-colors hover:bg-vellum/45"
                  >
                    <td className="px-4 py-4 font-mono text-xs font-semibold text-ultramarine">
                      {project.code ?? `EX.0${index + 1}`}
                    </td>
                    <td className="px-4 py-4 font-display font-semibold text-carbon">
                      {project.title}
                    </td>
                    <td className="px-4 py-4 font-mono text-xs text-slate">
                      {project.category}
                    </td>
                    <td className="px-4 py-4">
                      {project.isPlaceholder ? (
                        <DraftMarker label={badgeLabel} />
                      ) : (
                        <span className="rounded-[2px] border border-ultramarine/40 bg-ultramarine/10 px-1.5 py-0.5 font-mono text-xs font-medium text-ultramarine">
                          Verified
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-4 font-mono text-xs text-slate">
                      {project.year}
                    </td>
                    <td className="px-4 py-4 text-right">
                      <button
                        type="button"
                        onClick={(event) =>
                          onOpenCaseStudy(project.id, event.currentTarget)
                        }
                        className="inline-flex min-h-[40px] cursor-pointer items-center gap-1 rounded-[2px] border border-carbon/25 px-3 py-1.5 font-mono text-xs font-medium text-carbon transition-colors hover:border-ultramarine hover:text-ultramarine"
                      >
                        Inspect
                        <ArrowUpRight
                          className="h-3.5 w-3.5"
                          aria-hidden="true"
                        />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {showPlaceholderNotices ? (
        <p className="mt-8 font-mono text-xs text-slate">
          External links appear only when populated with verified{' '}
          <code>http://</code> or <code>https://</code> URLs.
        </p>
      ) : null}
    </BandShell>
  );
}
