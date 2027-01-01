import type { PortfolioContent } from '../data/portfolio';
import { DraftMarker } from './DraftMarker';
import { SectionLayout } from './SectionLayout';

interface AboutProps {
  about: PortfolioContent['about'];
  showPlaceholderNotices: boolean;
}

export function About({ about, showPlaceholderNotices }: AboutProps) {
  return (
    <SectionLayout
      id="about"
      title="About"
      description="Connecting foundational computer science, production web engineering, and applied AI."
      surface="white"
    >
      <p className="max-w-[60ch] font-serif text-xl leading-relaxed text-ink sm:text-[1.4rem]">
        {about.editorialStatement}
      </p>

      <div className="mt-7 space-y-4">
        {about.paragraphs.map((paragraph, index) => {
          const isPlaceholder = paragraph.startsWith('[Placeholder:');
          return (
            <p
              key={index}
              className={`max-w-[65ch] text-base leading-relaxed ${
                isPlaceholder
                  ? 'rounded-md border border-dashed border-draft-border bg-draft-bg/50 px-4 py-3 text-draft-ink'
                  : 'text-muted'
              }`}
            >
              {paragraph}
            </p>
          );
        })}
      </div>

      <dl className="mt-10 grid grid-cols-1 gap-x-8 gap-y-6 border-t border-line pt-8 sm:grid-cols-2">
        {about.backgroundDetails.map((detail) => (
          <div key={detail.label}>
            <dt className="flex items-center gap-2 text-sm font-medium text-ink">
              <span>{detail.label}</span>
              {detail.isPlaceholder && showPlaceholderNotices ? (
                <DraftMarker />
              ) : null}
            </dt>
            <dd className="mt-1 text-sm leading-relaxed text-muted">
              {detail.value}
            </dd>
          </div>
        ))}
      </dl>
    </SectionLayout>
  );
}
