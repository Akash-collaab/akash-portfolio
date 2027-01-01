import { useState } from 'react';
import { FileText } from 'lucide-react';
import type {
  DomainId,
  DomainNode,
  PortfolioContent,
} from '../data/portfolio';
import { isSafeExternalUrl } from '../lib/url';
import { DisciplineSelector } from './DisciplineSelector';
import { DomainGraph } from './DomainGraph';
import { HeroArtwork } from './HeroArtwork';

interface HeroProps {
  content: PortfolioContent;
  nodes: DomainNode[];
  onApplyPageFocus: (domainId: DomainId) => void;
}

function isSafeResumeHref(raw?: string): raw is string {
  if (!raw) return false;
  if (raw.startsWith('/') && !raw.startsWith('//')) return true;
  return isSafeExternalUrl(raw);
}

export function Hero({ content, nodes, onApplyPageFocus }: HeroProps) {
  const { profile, meta } = content;
  const [activeDomain, setActiveDomain] = useState<DomainId | null>(
    meta.defaultHeroDomain,
  );

  const selectedNode = activeDomain
    ? nodes.find((node) => node.id === activeDomain) ?? null
    : null;

  const leftPct = selectedNode ? selectedNode.heroSplitLeftPct : 50;
  const headlineWidth = selectedNode ? selectedNode.headlineWidth : 108;
  const hasResume = isSafeResumeHref(profile.resumeUrl);

  const [firstName, ...restNames] = profile.fullName.split(' ');
  const lastName = restNames.join(' ');

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative bg-ivory"
    >
      {/* Dynamic 2-wall split: vertical on mobile (< lg), morphing columns on desktop (lg+) */}
      <div
        className="hero-split grid min-h-[calc(100svh-3.5rem)] grid-cols-1 lg:min-h-screen lg:grid-cols-[var(--hero-left)_var(--hero-right)]"
        style={
          {
            '--hero-left': `${leftPct}%`,
            '--hero-right': `${100 - leftPct}%`,
          } as React.CSSProperties
        }
      >
        {/* LEFT WALL: Charcoal Monumental Poster with Burnt Orange accents */}
        <div className="relative flex flex-col justify-between overflow-hidden bg-charcoal px-5 pt-10 pb-12 text-ivory sm:px-8 sm:pt-12 lg:px-10 lg:py-12 xl:px-14">
          <HeroArtwork activeDomain={activeDomain} />

          {/* Top exhibition header strip */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-b border-stone/25 pb-4 font-mono text-xs text-annotation">
            <span>ED.01 / SE.02 / AI.03</span>
            <span className={selectedNode ? 'text-burnt-light' : undefined}>
              {selectedNode ? selectedNode.code : '50 / 50'}
            </span>
          </div>

          {/* Monumental kinetic Archivo display wordmark */}
          <div className="hero-enter relative z-10 my-10 lg:my-auto lg:py-10">
            <h1
              id="hero-heading"
              className="hero-wordmark font-display font-bold uppercase leading-[0.86] tracking-[-0.035em] text-ivory"
              style={{
                fontSize: 'clamp(3.1rem, 7.6vw, 8.25rem)',
                fontVariationSettings: `"wdth" ${headlineWidth}`,
              }}
            >
              <span className="block">{firstName}</span>
              {lastName ? (
                <span className="block lg:pl-[0.38em]">{lastName}</span>
              ) : null}
            </h1>

            <p className="mt-7 max-w-[38ch] text-base font-medium leading-snug text-ivory/95 sm:text-lg lg:mt-8">
              {profile.headline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex min-h-[44px] items-center justify-center rounded-[2px] bg-burnt px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-burnt-deep hover:text-ivory focus-visible:outline-burnt-light"
              >
                Explore projects
              </a>
              <a
                href="#contact"
                className="inline-flex min-h-[44px] items-center justify-center rounded-[2px] border border-stone/50 px-5 py-2.5 text-sm font-medium text-ivory transition-colors hover:border-burnt-light hover:text-burnt-light focus-visible:outline-burnt-light"
              >
                Direct contact
              </a>
              {hasResume ? (
                <a
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 px-2.5 py-2.5 text-sm font-medium text-ivory/90 transition-colors hover:text-burnt-light focus-visible:outline-burnt-light"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  CV
                </a>
              ) : null}
            </div>
          </div>

          {/* Bottom descriptor rule */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-t border-stone/25 pt-4 font-mono text-xs text-annotation">
            <span>Educator / Software Developer</span>
            <span>Applied AI (Active Focus)</span>
          </div>
        </div>

        {/* RIGHT WALL: Warm Ivory Compact Interactive Domain Graph */}
        <div className="flex flex-col justify-center bg-ivory px-5 py-10 text-charcoal sm:px-8 sm:py-12 lg:border-l lg:rule-light lg:px-10 xl:px-14">
          <div className="mx-auto w-full max-w-[480px]">
            <div className="mb-4 flex items-center justify-between">
              <p className="font-mono text-xs uppercase tracking-[0.06em] text-charcoal">
                Domain Schematic
              </p>
              <span className="font-mono text-xs text-charcoal">
                Interactive Graph
              </span>
            </div>

            <DomainGraph
              nodes={nodes}
              activeDomain={activeDomain}
              onSelectDomain={setActiveDomain}
              variant="compact"
            />

            <DisciplineSelector
              content={content}
              nodes={nodes}
              activeDomain={activeDomain}
              onSelectDomain={setActiveDomain}
              onApplyPageFocus={onApplyPageFocus}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
