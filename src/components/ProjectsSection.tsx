import { useState } from 'react';
import { ArrowUpRight, Code2 } from 'lucide-react';
import type { ProjectCategory, ProjectItem } from '../data/portfolio';
import { DraftMarker } from './DraftMarker';
import { SectionLayout } from './SectionLayout';

type FilterOption = 'All' | ProjectCategory;

const FILTER_OPTIONS: FilterOption[] = ['All', 'Software', 'AI Apps', 'Teaching'];

interface ProjectsSectionProps {
  projects: ProjectItem[];
  showPlaceholderNotices: boolean;
}

export function ProjectsSection({
  projects,
  showPlaceholderNotices,
}: ProjectsSectionProps) {
  const [selectedFilter, setSelectedFilter] = useState<FilterOption>('All');

  const filtered =
    selectedFilter === 'All'
      ? projects
      : projects.filter((project) => project.category === selectedFilter);

  return (
    <SectionLayout
      id="projects"
      title="Selected Projects"
      description="Filterable overview across software systems, AI applications, and teaching tools."
      surface="white"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-5">
        <div
          role="group"
          aria-label="Filter projects by category"
          className="flex flex-wrap gap-2"
        >
          {FILTER_OPTIONS.map((option) => {
            const active = selectedFilter === option;
            return (
              <button
                key={option}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedFilter(option)}
                className={`rounded-md border px-3.5 py-1.5 text-sm font-medium transition-colors ${
                  active
                    ? 'border-accent bg-accent text-white'
                    : 'border-line bg-paper text-muted hover:border-line-strong hover:text-ink'
                }`}
              >
                {option}
              </button>
            );
          })}
        </div>

        <p aria-live="polite" className="text-xs text-muted">
          Showing {filtered.length} of {projects.length}{' '}
          {projects.length === 1 ? 'project' : 'projects'}
        </p>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-8 rounded-lg border border-dashed border-line-strong bg-paper px-6 py-10 text-center">
          <p className="text-sm text-muted">
            No projects are listed under{' '}
            <span className="font-medium text-ink">{selectedFilter}</span> yet.
          </p>
          <button
            type="button"
            onClick={() => setSelectedFilter('All')}
            className="mt-4 rounded-md border border-line-strong bg-surface px-4 py-1.5 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
          >
            Show all projects
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {filtered.map((project) => (
            <article
              key={project.id}
              className="flex h-full flex-col rounded-lg border border-line bg-paper p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-medium text-accent">
                  {project.category}
                </span>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-muted">{project.year}</span>
                  {project.isPlaceholder && showPlaceholderNotices ? (
                    <DraftMarker />
                  ) : null}
                </div>
              </div>

              <h3 className="mt-3 text-lg font-semibold leading-snug text-ink">
                {project.title}
              </h3>

              <p className="mt-2.5 text-sm leading-relaxed text-muted">
                {project.summary}
              </p>

              <p className="mt-3 border-t border-line pt-3 text-xs leading-relaxed text-muted">
                <span className="font-medium text-ink">Approach: </span>
                {project.problemAndApproach}
              </p>

              <ul className="mt-4 flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded border border-line bg-surface px-2 py-0.5 font-mono text-[11px] text-ink"
                  >
                    {tech}
                  </li>
                ))}
              </ul>

              <div className="mt-auto flex flex-wrap items-center gap-4 pt-5 text-sm">
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-accent transition-colors hover:text-accent-hover"
                  >
                    Live demo
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : null}
                {project.repoUrl ? (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-ink transition-colors hover:text-accent"
                  >
                    <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                    Source code
                  </a>
                ) : null}
                {!project.liveUrl && !project.repoUrl ? (
                  <span className="text-xs text-muted">
                    Links pending — add URLs in{' '}
                    <code className="font-mono text-[11px] text-ink">
                      portfolio.ts
                    </code>
                  </span>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      )}
    </SectionLayout>
  );
}
