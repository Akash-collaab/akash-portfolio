import { ArrowDownRight, RotateCcw } from 'lucide-react';
import type {
  DomainId,
  DomainNode,
  PortfolioContent,
} from '../data/portfolio';
import { getDomainCounts } from '../lib/crossRef';
import { DraftMarker } from './primitives/DraftMarker';

interface DisciplineSelectorProps {
  content: PortfolioContent;
  nodes: DomainNode[];
  activeDomain: DomainId | null;
  onSelectDomain: (id: DomainId | null) => void;
  onApplyPageFocus: (id: DomainId) => void;
}

export function DisciplineSelector({
  content,
  nodes,
  activeDomain,
  onSelectDomain,
  onApplyPageFocus,
}: DisciplineSelectorProps) {
  const selectedNode = activeDomain
    ? nodes.find((node) => node.id === activeDomain) ?? null
    : null;
  const counts = activeDomain
    ? getDomainCounts(content, activeDomain)
    : null;

  return (
    <div className="mt-5 border-t rule-light pt-5">
      {/* Compact axis readout + reset */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-mono text-xs uppercase tracking-[0.06em] text-charcoal">
          {selectedNode ? `${selectedNode.code} Selected` : 'Balanced 50 / 50 View'}
        </p>
        {selectedNode ? (
          <button
            type="button"
            onClick={() => onSelectDomain(null)}
            className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 border rule-light px-2.5 font-mono text-xs text-charcoal transition-colors hover:border-burnt hover:text-burnt-deep"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Reset split
          </button>
        ) : (
          <span className="font-mono text-xs text-charcoal">
            Select a node above
          </span>
        )}
      </div>

      {/* Live editorial annotation panel */}
      <div aria-live="polite" className="mt-3 min-h-[132px]">
        {selectedNode && counts ? (
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="font-display text-lg font-semibold tracking-[-0.015em] text-charcoal">
                {selectedNode.title}
              </h2>
              {selectedNode.id === 'ai' ? (
                <DraftMarker label="Active focus" />
              ) : null}
            </div>

            <p className="mt-2 max-w-[54ch] font-serif text-[0.98rem] leading-relaxed text-charcoal">
              {selectedNode.thesis}
            </p>

            {/* Truthful verified vs draft breakdown (zero inflation) */}
            <dl className="mt-3 flex flex-wrap gap-x-5 gap-y-2 border-y rule-light py-2.5 font-mono text-xs">
              <div>
                <dt className="inline text-charcoal">Confirmed skills: </dt>
                <dd className="inline font-semibold text-charcoal">
                  {counts.skills.confirmed}
                </dd>
              </div>
              {counts.skills.focusArea > 0 ? (
                <div>
                  <dt className="inline text-charcoal">Active focus: </dt>
                  <dd className="inline font-semibold text-charcoal">
                    {counts.skills.focusArea}
                  </dd>
                </div>
              ) : null}
              {counts.skills.confirmRequired > 0 ? (
                <div>
                  <dt className="inline text-charcoal">Confirm pending: </dt>
                  <dd className="inline font-semibold text-brick">
                    {counts.skills.confirmRequired}
                  </dd>
                </div>
              ) : null}
              {counts.experience.draft +
                counts.teaching.draft +
                counts.projects.draft >
              0 ? (
                <div>
                  <dt className="inline text-charcoal">Planned / Concept: </dt>
                  <dd className="inline font-semibold text-burnt-deep">
                    {counts.experience.draft +
                      counts.teaching.draft +
                      counts.projects.draft}
                  </dd>
                </div>
              ) : null}
            </dl>

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <a
                href={`#${selectedNode.targetSectionId}`}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-[2px] bg-burnt px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-burnt-deep hover:text-ivory"
              >
                <span>Jump to {selectedNode.targetSectionId}</span>
                <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => onApplyPageFocus(selectedNode.id)}
                className="inline-flex min-h-[40px] cursor-pointer items-center rounded-[2px] border border-charcoal/30 px-3.5 py-2 text-xs font-medium text-charcoal transition-colors hover:border-burnt hover:text-burnt-deep"
              >
                Focus across page
              </button>
            </div>
          </div>
        ) : (
          <div>
            <p className="max-w-[52ch] font-serif text-[1.02rem] leading-relaxed text-charcoal">
              {content.profile.lead}
            </p>
            <p className="mt-2.5 max-w-[52ch] text-xs leading-relaxed text-charcoal">
              Click <span className="font-mono font-medium text-burnt-deep">ED.01</span>,{' '}
              <span className="font-mono font-medium text-burnt-deep">SE.02</span>, or{' '}
              <span className="font-mono font-medium text-burnt-deep">AI.03</span> to shift the
              exhibition split, inspect connected domains, and trace verified
              roles, projects, and active AI exploration.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
