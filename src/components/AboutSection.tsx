import type {
  DomainId,
  DomainNode,
  PortfolioContent,
} from '../data/portfolio';
import { BandShell } from './primitives/BandShell';
import { CrossRefChip } from './primitives/CrossRefChip';
import { DraftMarker } from './primitives/DraftMarker';
import { MarginNote } from './primitives/MarginNote';

interface AboutSectionProps {
  about: PortfolioContent['about'];
  nodes: DomainNode[];
  activeDomain: DomainId | null;
  showPlaceholderNotices: boolean;
  onFocusDomain: (domainId: DomainId) => void;
}

export function AboutSection({
  about,
  nodes,
  activeDomain,
  showPlaceholderNotices,
  onFocusDomain,
}: AboutSectionProps) {
  const entries =
    about.paragraphEntries ??
    about.paragraphs.map((text) => ({ text, isPlaceholder: false }));

  const visibleEntries = showPlaceholderNotices
    ? entries
    : entries.filter((entry) => !entry.isPlaceholder);

  const handleCrossRefClick = (domainId: DomainId) => {
    onFocusDomain(domainId);
    const target = document.getElementById('system-map');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <BandShell id="about" surface="gallery" borderedTop={true}>
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-10">
        {/* Left Swiss index rail */}
        <div className="lg:col-span-3">
          <div className="lg:sticky lg:top-12">
            <p className="font-mono text-xs tracking-[0.06em] text-ultramarine">
              § 01
            </p>
            <h2
              id="about-heading"
              className="mt-2 font-display text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-[1.02] tracking-[-0.025em] text-carbon"
            >
              About
            </h2>
            <p className="mt-4 max-w-[28ch] text-sm leading-relaxed text-slate">
              Connecting computer science fundamentals, production software, and
              active AI exploration.
            </p>
          </div>
        </div>

        {/* Center editorial thesis column */}
        <div className="lg:col-span-6">
          <p className="max-w-[54ch] font-serif text-[clamp(1.3rem,2.1vw,1.65rem)] leading-[1.42] text-carbon">
            {about.editorialStatement}
          </p>

          <div className="mt-8 space-y-5">
            {visibleEntries.map((entry, idx) => (
              <p
                key={idx}
                className={`max-w-[62ch] text-base leading-[1.68] ${
                  entry.isPlaceholder
                    ? 'border border-dashed border-brick/50 bg-brick-tint/65 px-4 py-3 text-sm text-brick'
                    : 'text-slate'
                }`}
              >
                {entry.text}
              </p>
            ))}
          </div>

          {/* Inline semantic cross-references into the System Map */}
          {nodes.length > 0 ? (
            <div className="mt-9 border-t rule-light pt-6">
              <p className="font-mono text-xs uppercase tracking-[0.06em] text-slate">
                Trace a domain in § 02 System Map
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {nodes.map((node) => (
                  <CrossRefChip
                    key={node.id}
                    code={node.code}
                    label={node.shortLabel}
                    active={activeDomain === node.id}
                    onClick={() => handleCrossRefClick(node.id)}
                  />
                ))}
              </div>
            </div>
          ) : null}

          {/* Structured metadata strip */}
          <dl className="mt-10 grid grid-cols-1 gap-x-8 gap-y-6 border-t rule-light pt-8 sm:grid-cols-2">
            {about.backgroundDetails.map((detail) => (
              <div key={detail.label}>
                <dt className="flex flex-wrap items-center gap-2 font-mono text-xs uppercase tracking-[0.04em] text-carbon">
                  <span>{detail.label}</span>
                  {detail.isPlaceholder && showPlaceholderNotices ? (
                    <DraftMarker />
                  ) : null}
                </dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-slate">
                  {detail.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Right Tufte margin column */}
        <div className="lg:col-span-3 lg:pt-2">
          {about.marginNote && showPlaceholderNotices ? (
            <MarginNote label="Editorial note" surface="light">
              <p>{about.marginNote}</p>
            </MarginNote>
          ) : (
            <MarginNote label="Baseline" surface="light">
              <p>
                Verified technical stack and active AI learning goals are kept
                explicitly separate across the portfolio.
              </p>
            </MarginNote>
          )}
        </div>
      </div>
    </BandShell>
  );
}
