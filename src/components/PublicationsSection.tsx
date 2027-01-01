import { ArrowUpRight } from 'lucide-react';
import type { PublicationItem } from '../data/portfolio';
import { DraftMarker } from './DraftMarker';
import { SectionLayout } from './SectionLayout';

interface PublicationsSectionProps {
  publications: PublicationItem[];
  showPlaceholderNotices: boolean;
}

export function PublicationsSection({
  publications,
  showPlaceholderNotices,
}: PublicationsSectionProps) {
  return (
    <SectionLayout
      id="publications"
      title="Publications"
      description="Papers, articles, and teaching notes—add verified citations and DOI links only."
      surface="paper"
    >
      {publications.length === 0 ? (
        <p className="rounded-md border border-dashed border-line-strong bg-surface px-5 py-6 text-sm text-muted">
          No publications added yet. Add verified entries in{' '}
          <code className="font-mono text-xs text-ink">
            src/data/portfolio.ts
          </code>{' '}
          when ready.
        </p>
      ) : (
        <ol className="divide-y divide-line border-t border-line">
          {publications.map((pub) => (
            <li
              key={pub.id}
              className="grid grid-cols-1 gap-3 py-7 first:pt-6 last:pb-0 sm:grid-cols-12 sm:gap-6"
            >
              <div className="sm:col-span-3">
                <p className="text-sm font-medium text-ink">{pub.year}</p>
                <p className="mt-0.5 text-xs text-muted">{pub.type}</p>
                {pub.isPlaceholder && showPlaceholderNotices ? (
                  <div className="mt-2">
                    <DraftMarker />
                  </div>
                ) : null}
              </div>

              <div className="sm:col-span-9">
                <h3 className="font-serif text-lg font-medium leading-snug text-ink">
                  {pub.title}
                </h3>
                <p className="mt-1.5 text-sm text-muted">{pub.authors}</p>
                <p className="mt-0.5 text-sm font-medium text-accent">
                  {pub.venue}
                </p>
                <p className="mt-2.5 max-w-[62ch] text-sm leading-relaxed text-muted">
                  {pub.summary}
                </p>
                {pub.doiOrUrl ? (
                  <a
                    href={pub.doiOrUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-accent transition-colors hover:text-accent-hover"
                  >
                    Read publication
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <p className="mt-3 text-xs text-muted">
                    DOI or URL pending
                  </p>
                )}
              </div>
            </li>
          ))}
        </ol>
      )}
    </SectionLayout>
  );
}
