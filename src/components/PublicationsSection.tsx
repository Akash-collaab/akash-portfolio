import { ArrowUpRight } from 'lucide-react';
import type {
  DomainId,
  FocusState,
  PortfolioContent,
} from '../data/portfolio';
import {
  getSectionCounts,
  hasActiveFocus,
  publicationMatchesFocus,
} from '../lib/crossRef';
import { isSafeExternalUrl } from '../lib/url';
import { BandShell } from './primitives/BandShell';
import { CrossRefChip } from './primitives/CrossRefChip';
import { DraftMarker } from './primitives/DraftMarker';
import { MarginNote } from './primitives/MarginNote';

interface PublicationsSectionProps {
  content: PortfolioContent;
  focus: FocusState;
  showPlaceholderNotices: boolean;
  onSelectDomain: (domainId: DomainId | null) => void;
}

export function PublicationsSection({
  content,
  focus,
  showPlaceholderNotices,
  onSelectDomain,
}: PublicationsSectionProps) {
  const nodes = content.domainNodes ?? [];
  const counts = getSectionCounts(content);
  const focusActive = hasActiveFocus(focus);

  const visiblePublications = showPlaceholderNotices
    ? content.publications
    : content.publications.filter((pub) => !pub.isPlaceholder);

  const handleDomainToggle = (domainId: DomainId) => {
    onSelectDomain(focus.domain === domainId ? null : domainId);
  };

  return (
    <BandShell id="publications" surface="vellum" borderedTop={true}>
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-10">
        {/* Left Swiss index rail */}
        <div className="lg:col-span-3">
          <div className="lg:sticky lg:top-12">
            <p className="font-mono text-xs tracking-[0.06em] text-ultramarine">
              § 07
            </p>
            <h2
              id="publications-heading"
              className="mt-2 font-display text-[clamp(2rem,4vw,3.15rem)] font-semibold leading-[1.02] tracking-[-0.025em] text-carbon"
            >
              Publications
            </h2>
            <p className="mt-4 max-w-[28ch] text-sm leading-relaxed text-slate">
              Papers, technical notes, and curriculum writing. Only verified
              titles, venues, dates, and DOIs are published as confirmed work.
            </p>
            <p className="mt-4 font-mono text-xs text-slate">
              {counts.publications.verified} verified /{' '}
              {counts.publications.draft} draft
            </p>
          </div>
        </div>

        {/* Main Newsreader bibliography ledger */}
        <div className="lg:col-span-6">
          {visiblePublications.length === 0 ? (
            <div className="border border-dashed rule-light bg-gallery px-6 py-8">
              <p className="font-serif text-base italic leading-relaxed text-slate">
                No verified publications listed yet.
              </p>
            </div>
          ) : (
            <ol className="divide-y rule-light border-y rule-light">
              {visiblePublications.map((pub) => {
                const matched = publicationMatchesFocus(pub, focus, content);
                const safeUrl = isSafeExternalUrl(pub.doiOrUrl)
                  ? pub.doiOrUrl
                  : null;
                const linkedDomains = (pub.domainIds ?? [])
                  .map((id) => nodes.find((node) => node.id === id))
                  .filter((node): node is typeof nodes[number] => Boolean(node));

                return (
                  <li
                    key={pub.id}
                    className={`py-8 transition-opacity duration-200 ${
                      focusActive && !matched
                        ? 'opacity-45 hover:opacity-100'
                        : 'opacity-100'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-slate">
                        <span className="font-medium text-carbon">
                          {pub.year}
                        </span>
                        <span>{pub.type}</span>
                      </div>
                      {pub.isPlaceholder && showPlaceholderNotices ? (
                        <DraftMarker label="Draft slot" />
                      ) : !pub.isPlaceholder ? (
                        <span className="rounded-[2px] border border-ultramarine/40 bg-ultramarine/10 px-1.5 py-0.5 font-mono text-xs font-medium text-ultramarine">
                          Verified
                        </span>
                      ) : null}
                    </div>

                    <h3 className="mt-3 font-serif text-[1.35rem] font-medium leading-snug text-carbon">
                      {pub.title}
                    </h3>

                    <p className="mt-2 font-serif text-sm italic text-slate">
                      {pub.authors}
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-ultramarine">
                      {pub.venue}
                    </p>

                    <p className="mt-3 max-w-[60ch] font-serif text-[0.98rem] leading-relaxed text-slate">
                      {pub.summary}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center gap-3">
                      {safeUrl ? (
                        <a
                          href={safeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[40px] items-center gap-1 rounded-[2px] border border-carbon/25 bg-gallery px-3.5 py-1.5 text-xs font-medium text-carbon transition-colors hover:border-ultramarine hover:text-ultramarine"
                        >
                          <span>Read publication</span>
                          <ArrowUpRight
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                        </a>
                      ) : showPlaceholderNotices ? (
                        <span className="font-mono text-xs text-brick">
                          DOI or URL pending
                        </span>
                      ) : null}

                      {linkedDomains.map((node) => (
                        <CrossRefChip
                          key={node.id}
                          code={node.code}
                          label={node.shortLabel}
                          active={focus.domain === node.id}
                          onClick={() => handleDomainToggle(node.id)}
                        />
                      ))}
                    </div>
                  </li>
                );
              })}
            </ol>
          )}
        </div>

        {/* Right Tufte editorial note */}
        <div className="lg:col-span-3 lg:pt-2">
          <MarginNote label="Citation standard" surface="light">
            <p>
              Entries remain marked as draft until exact title, venue, year,
              co-authors, and a verified DOI or URL are supplied.
            </p>
          </MarginNote>
        </div>
      </div>
    </BandShell>
  );
}
