import type { TimelineEntry } from '../data/portfolio';
import { DraftMarker } from './DraftMarker';
import { SectionLayout } from './SectionLayout';

interface ExperienceSectionProps {
  id: string;
  title: string;
  description: string;
  entries: TimelineEntry[];
  surface?: 'paper' | 'white';
  showPlaceholderNotices: boolean;
}

export function ExperienceSection({
  id,
  title,
  description,
  entries,
  surface = 'paper',
  showPlaceholderNotices,
}: ExperienceSectionProps) {
  return (
    <SectionLayout
      id={id}
      title={title}
      description={description}
      surface={surface}
    >
      {entries.length === 0 ? (
        <p className="rounded-md border border-dashed border-line-strong px-5 py-6 text-sm text-muted">
          No entries added yet. Populate this section inside{' '}
          <code className="font-mono text-xs text-ink">
            src/data/portfolio.ts
          </code>
          .
        </p>
      ) : (
        <ol className="divide-y divide-line border-t border-line">
          {entries.map((entry) => (
            <li key={entry.id} className="py-8 first:pt-6 last:pb-0">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                <div>
                  <h3 className="text-lg font-semibold text-ink">
                    {entry.role}
                  </h3>
                  <p className="mt-0.5 text-sm font-medium text-accent">
                    {entry.organization}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2 text-sm text-muted sm:shrink-0 sm:justify-end">
                  <span>{entry.period}</span>
                  {entry.isPlaceholder && showPlaceholderNotices ? (
                    <DraftMarker />
                  ) : null}
                </div>
              </div>

              <p className="mt-1 text-xs text-muted">{entry.location}</p>

              <p className="mt-4 max-w-[65ch] text-sm leading-relaxed text-muted">
                {entry.summary}
              </p>

              {entry.highlights.length > 0 ? (
                <ul className="mt-4 space-y-2 pl-4 text-sm leading-relaxed text-ink/90 list-disc marker:text-line-strong">
                  {entry.highlights.map((item, idx) => (
                    <li key={idx} className="max-w-[63ch]">
                      {item}
                    </li>
                  ))}
                </ul>
              ) : null}
            </li>
          ))}
        </ol>
      )}
    </SectionLayout>
  );
}
