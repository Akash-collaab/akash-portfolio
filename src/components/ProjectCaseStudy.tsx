import { useEffect, useRef } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Code2,
  X,
} from 'lucide-react';
import type {
  DomainId,
  DomainNode,
  FocusState,
  ProjectItem,
} from '../data/portfolio';
import { isSafeExternalUrl } from '../lib/url';
import { ArchitectureDiagram } from './ArchitectureDiagram';
import { CrossRefChip } from './primitives/CrossRefChip';
import { DraftMarker } from './primitives/DraftMarker';
import { MarginNote } from './primitives/MarginNote';

interface ProjectCaseStudyProps {
  project: ProjectItem | null;
  projects: ProjectItem[];
  nodes: DomainNode[];
  focus: FocusState;
  showPlaceholderNotices: boolean;
  onClose: () => void;
  onSelectProject: (projectId: string) => void;
  onSelectDomain: (domainId: DomainId) => void;
  onSelectSkill: (skillLabel: string) => void;
  restoreFocusRef: React.RefObject<HTMLButtonElement | null>;
}

export function ProjectCaseStudy({
  project,
  projects,
  nodes,
  focus,
  showPlaceholderNotices,
  onClose,
  onSelectProject,
  onSelectDomain,
  onSelectSkill,
  restoreFocusRef,
}: ProjectCaseStudyProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const wasOpenRef = useRef(false);

  const currentIdx = project
    ? projects.findIndex((item) => item.id === project.id)
    : -1;
  const prevProject =
    currentIdx >= 0 && projects.length > 1
      ? projects[(currentIdx - 1 + projects.length) % projects.length]
      : null;
  const nextProject =
    currentIdx >= 0 && projects.length > 1
      ? projects[(currentIdx + 1) % projects.length]
      : null;

  useEffect(() => {
    if (!project) {
      if (wasOpenRef.current) {
        wasOpenRef.current = false;
        restoreFocusRef.current?.focus();
      }
      return;
    }

    wasOpenRef.current = true;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const frame = window.requestAnimationFrame(() => {
      closeBtnRef.current?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === 'ArrowLeft' && prevProject) {
        event.preventDefault();
        onSelectProject(prevProject.id);
        return;
      }

      if (event.key === 'ArrowRight' && nextProject) {
        event.preventDefault();
        onSelectProject(nextProject.id);
        return;
      }

      if (event.key === 'Tab' && panelRef.current) {
        const focusable = Array.from(
          panelRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), summary, [tabindex]:not([tabindex="-1"])',
          ),
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [project, prevProject, nextProject, onClose, onSelectProject, restoreFocusRef]);

  if (!project) return null;

  const isConceptual = Boolean(project.diagramIsConceptual || project.isPlaceholder);
  const badgeLabel =
    project.stageLabel ?? (project.isPlaceholder ? 'Draft' : 'Verified');
  const safeLiveUrl = isSafeExternalUrl(project.liveUrl)
    ? project.liveUrl
    : null;
  const safeRepoUrl = isSafeExternalUrl(project.repoUrl)
    ? project.repoUrl
    : null;
  const linkedDomains = (project.domainIds ?? [])
    .map((id) => nodes.find((node) => node.id === id))
    .filter((node): node is DomainNode => Boolean(node));
  const skillRefs = project.skillRefs ?? [];

  const visibleStack = showPlaceholderNotices
    ? project.stack
    : project.stack.filter((item) => !item.startsWith('[Placeholder:'));

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      className="fixed inset-0 z-50 flex justify-end bg-carbon/65"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        ref={panelRef}
        className="flex h-full w-full flex-col overflow-y-auto border-l rule-light bg-gallery text-carbon lg:max-w-3xl"
      >
        {/* Sticky RFC Drawer Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b rule-light bg-gallery px-5 py-4 sm:px-8">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-mono text-xs font-semibold text-ultramarine">
              {project.code ?? 'EX'}
            </span>
            <span className="font-mono text-xs text-slate">
              {project.category}
            </span>
            {project.isPlaceholder ? (
              <DraftMarker label={badgeLabel} />
            ) : (
              <span className="rounded-[2px] border border-ultramarine/40 bg-ultramarine/10 px-1.5 py-0.5 font-mono text-xs font-medium text-ultramarine">
                Verified
              </span>
            )}
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close specification sheet"
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-[2px] border border-carbon/25 px-3.5 font-mono text-xs font-medium text-carbon transition-colors hover:border-ultramarine hover:text-ultramarine"
          >
            <span>Close</span>
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* RFC Content Body */}
        <div className="flex-1 space-y-9 px-5 py-8 sm:px-8 sm:py-10">
          <div>
            <p className="font-mono text-xs text-slate">{project.year}</p>
            <h2
              id="case-study-title"
              className="mt-2 font-display text-[clamp(1.75rem,4vw,2.65rem)] font-semibold leading-[1.05] tracking-[-0.025em] text-carbon"
            >
              {project.title}
            </h2>
            <p className="mt-4 max-w-[60ch] font-serif text-lg leading-relaxed text-slate">
              {project.summary}
            </p>
          </div>

          {/* § 01 Problem */}
          <section aria-labelledby="cs-problem" className="border-t rule-light pt-6">
            <h3
              id="cs-problem"
              className="font-mono text-xs uppercase tracking-[0.06em] text-ultramarine"
            >
              § 01 Problem
            </h3>
            <p className="mt-2.5 max-w-[62ch] text-sm leading-relaxed text-slate">
              {project.problem ?? project.summary}
            </p>
          </section>

          {/* § 02 Objective */}
          <section aria-labelledby="cs-objective" className="border-t rule-light pt-6">
            <h3
              id="cs-objective"
              className="font-mono text-xs uppercase tracking-[0.06em] text-ultramarine"
            >
              § 02 Objective
            </h3>
            <p className="mt-2.5 max-w-[62ch] text-sm leading-relaxed text-slate">
              {project.objective ??
                'Objective documentation pending verified scope.'}
            </p>
          </section>

          {/* § 03 Architecture & Schematic */}
          <section aria-labelledby="cs-architecture" className="border-t rule-light pt-6">
            <h3
              id="cs-architecture"
              className="font-mono text-xs uppercase tracking-[0.06em] text-ultramarine"
            >
              § 03 Architecture &amp; Schematic
            </h3>
            <p className="mt-2.5 mb-5 max-w-[62ch] text-sm leading-relaxed text-slate">
              {project.problemAndApproach}
            </p>
            {project.architectureSteps && project.architectureSteps.length > 0 ? (
              <ArchitectureDiagram
                key={project.id}
                title={project.title}
                steps={project.architectureSteps}
                isConceptual={isConceptual}
                stageLabel={project.stageLabel}
                variant="expanded"
                surface="vellum"
              />
            ) : null}
          </section>

          {/* § 04 Tech Stack */}
          <section aria-labelledby="cs-stack" className="border-t rule-light pt-6">
            <h3
              id="cs-stack"
              className="font-mono text-xs uppercase tracking-[0.06em] text-ultramarine"
            >
              § 04 Tech Stack
            </h3>
            {visibleStack.length > 0 ? (
              <ul className="mt-3 flex flex-wrap gap-2">
                {visibleStack.map((tech) => {
                  const isDraftChip = tech.startsWith('[Placeholder:');
                  return (
                    <li
                      key={tech}
                      className={`rounded-[2px] border px-2.5 py-1 font-mono text-xs ${
                        isDraftChip
                          ? 'border-dashed border-brick/55 bg-brick-tint/65 text-brick'
                          : 'rule-light bg-vellum text-carbon'
                      }`}
                    >
                      {tech}
                    </li>
                  );
                })}
              </ul>
            ) : (
              <p className="mt-2.5 text-sm text-slate">
                Confirmed stack not yet finalized.
              </p>
            )}
          </section>

          {/* § 05 Implementation */}
          <section aria-labelledby="cs-impl" className="border-t rule-light pt-6">
            <h3
              id="cs-impl"
              className="font-mono text-xs uppercase tracking-[0.06em] text-ultramarine"
            >
              § 05 Implementation
            </h3>
            <p className="mt-2.5 max-w-[62ch] text-sm leading-relaxed text-slate">
              {project.implementationNote ??
                'Implementation notes pending build completion.'}
            </p>
          </section>

          {/* § 06 Evidence & Links */}
          <section aria-labelledby="cs-evidence" className="border-t rule-light pt-6">
            <h3
              id="cs-evidence"
              className="font-mono text-xs uppercase tracking-[0.06em] text-ultramarine"
            >
              § 06 Evidence &amp; Cross-References
            </h3>
            <p className="mt-2.5 max-w-[62ch] text-sm leading-relaxed text-slate">
              {project.evidenceNote ??
                (project.isPlaceholder
                  ? 'Draft record awaiting verified project evidence.'
                  : 'Verified project record.')}
            </p>

            {/* Safe validated external links ONLY */}
            {safeLiveUrl || safeRepoUrl ? (
              <div className="mt-5 flex flex-wrap gap-3">
                {safeLiveUrl ? (
                  <a
                    href={safeLiveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[2px] bg-ultramarine px-4 py-2 text-xs font-medium text-gallery transition-colors hover:bg-ultramarine-deep"
                  >
                    <span>Live demo</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : null}
                {safeRepoUrl ? (
                  <a
                    href={safeRepoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[2px] border border-carbon/30 px-4 py-2 text-xs font-medium text-carbon transition-colors hover:border-ultramarine hover:text-ultramarine"
                  >
                    <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>GitHub repository</span>
                  </a>
                ) : null}
              </div>
            ) : showPlaceholderNotices ? (
              <p className="mt-4 font-mono text-xs text-brick">
                No validated GitHub or live-demo URL published yet.
              </p>
            ) : null}

            {/* Cross-reference chips */}
            {linkedDomains.length > 0 || skillRefs.length > 0 ? (
              <div className="mt-5 flex flex-wrap gap-2">
                {linkedDomains.map((node) => (
                  <CrossRefChip
                    key={node.id}
                    code={node.code}
                    label={node.shortLabel}
                    active={focus.domain === node.id}
                    onClick={() => {
                      onSelectDomain(node.id);
                      onClose();
                    }}
                  />
                ))}
                {skillRefs.map((skill) => (
                  <CrossRefChip
                    key={skill}
                    label={skill}
                    active={focus.skill === skill}
                    onClick={() => {
                      onSelectSkill(skill);
                      onClose();
                    }}
                  />
                ))}
              </div>
            ) : null}

            {project.marginNote && showPlaceholderNotices ? (
              <MarginNote label="Status note" className="mt-6">
                <p>{project.marginNote}</p>
              </MarginNote>
            ) : null}
          </section>
        </div>

        {/* Sticky Bottom Prev / Next Exhibit Stepper */}
        {prevProject && nextProject ? (
          <div className="sticky bottom-0 flex items-center justify-between gap-3 border-t rule-light bg-vellum px-5 py-3 sm:px-8">
            <button
              type="button"
              onClick={() => onSelectProject(prevProject.id)}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 font-mono text-xs font-medium text-carbon transition-colors hover:text-ultramarine"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">{prevProject.code}:</span>
              <span>Prev</span>
            </button>

            <span className="font-mono text-xs text-slate">
              {String(currentIdx + 1).padStart(2, '0')} /{' '}
              {String(projects.length).padStart(2, '0')}
            </span>

            <button
              type="button"
              onClick={() => onSelectProject(nextProject.id)}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 font-mono text-xs font-medium text-carbon transition-colors hover:text-ultramarine"
            >
              <span>Next</span>
              <span className="hidden sm:inline">{nextProject.code}:</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        ) : null}
      </div>
    </div>
  );
}
