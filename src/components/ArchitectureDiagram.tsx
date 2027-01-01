import { useState } from 'react';
import type { ArchitectureStep } from '../data/portfolio';
import { DraftMarker } from './primitives/DraftMarker';

export type DiagramSurface = 'light' | 'vellum' | 'ultramarine';

interface ArchitectureDiagramProps {
  title: string;
  steps: ArchitectureStep[];
  isConceptual: boolean;
  stageLabel?: string;
  variant?: 'compact' | 'expanded';
  surface?: DiagramSurface;
}

const ROLE_LABELS: Record<ArchitectureStep['role'], string> = {
  input: 'IN',
  process: 'PROC',
  data: 'DATA',
  ai: 'AI',
  output: 'OUT',
};

function getNodeStyle(
  role: ArchitectureStep['role'],
  surface: DiagramSurface,
  selected: boolean,
): string {
  if (surface === 'ultramarine') {
    // Dark Charcoal poster exhibit plate with Burnt Orange strategic accents
    if (selected) {
      return 'border-burnt bg-burnt text-white';
    }
    return role === 'ai'
      ? 'border-dashed border-burnt-light/80 bg-burnt-light/10 text-ivory hover:border-burnt-light'
      : 'border-stone/35 bg-ivory/5 text-ivory hover:border-burnt-light';
  }
  if (selected) {
    return 'border-burnt bg-burnt text-white';
  }
  if (role === 'ai') {
    return 'border-dashed border-brick/65 bg-burnt-tint text-charcoal hover:border-burnt';
  }
  return surface === 'vellum'
    ? 'border-stone bg-ivory text-charcoal hover:border-burnt'
    : 'border-stone bg-vellum/60 text-charcoal hover:border-burnt';
}

export function ArchitectureDiagram({
  title,
  steps,
  isConceptual,
  stageLabel,
  variant = 'compact',
  surface = 'light',
}: ArchitectureDiagramProps) {
  const [activeStepId, setActiveStepId] = useState<string | null>(
    variant === 'expanded' && steps.length > 0 ? steps[0].id : null,
  );

  if (steps.length === 0) return null;

  const isExpanded = variant === 'expanded';
  const activeStep =
    activeStepId !== null
      ? steps.find((step) => step.id === activeStepId) ?? null
      : null;

  const strokeColor =
    surface === 'ultramarine'
      ? 'rgba(216,203,184,0.65)'
      : 'rgba(36,35,33,0.45)';
  const captionColor =
    surface === 'ultramarine' ? 'text-annotation' : 'text-charcoal';
  const containerBorder =
    surface === 'ultramarine' ? 'border-stone/25 bg-ivory/5' : 'rule-light bg-ivory';

  const markerSurface = surface === 'ultramarine' ? 'ultramarine' : 'light';
  const conceptualTag =
    stageLabel === 'Planned / Concept'
      ? 'Planned / Concept — unbuilt'
      : isConceptual
        ? 'Conceptual schematic'
        : null;

  // Compact horizontal SVG schematic coordinates
  const svgW = Math.max(360, steps.length * 116);
  const svgH = 88;
  const stepGap = svgW / steps.length;

  return (
    <figure
      className={`border p-4 sm:p-5 ${containerBorder}`}
      aria-label={`${title} architecture flow diagram`}
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <figcaption className={`font-mono text-xs uppercase tracking-[0.06em] ${captionColor}`}>
          {isExpanded ? 'System Flow Schematic' : 'Architecture Flow'}
        </figcaption>
        {conceptualTag ? (
          <DraftMarker label={conceptualTag} surface={markerSurface} />
        ) : (
          <span className={`font-mono text-xs ${captionColor}`}>
            Verified flow
          </span>
        )}
      </div>

      {/* Compact inline SVG flow (hidden below sm in favor of clean vertical stack) */}
      {!isExpanded ? (
        <div className="hidden sm:block">
          <svg
            role="img"
            aria-label={`${title}: ${steps.map((s) => s.label).join(' to ')}`}
            viewBox={`0 0 ${svgW} ${svgH}`}
            className="h-auto w-full"
            fill="none"
          >
            {steps.map((step, index) => {
              const cx = stepGap * index + stepGap / 2;
              const boxW = Math.min(96, stepGap - 22);
              const boxH = 48;
              const bx = cx - boxW / 2;
              const by = (svgH - boxH) / 2;
              const isAi = step.role === 'ai';
              const nextCx =
                index < steps.length - 1 ? stepGap * (index + 1) + stepGap / 2 : null;
              const nextLeft = nextCx !== null ? nextCx - boxW / 2 : null;

              return (
                <g key={step.id}>
                  {nextLeft !== null ? (
                    <>
                      <line
                        x1={bx + boxW}
                        y1={svgH / 2}
                        x2={nextLeft - 4}
                        y2={svgH / 2}
                        stroke={strokeColor}
                        strokeWidth="1.25"
                        strokeDasharray={isConceptual ? '4 3' : undefined}
                      />
                      <path
                        d={`M ${nextLeft - 7} ${svgH / 2 - 4} L ${nextLeft - 1} ${svgH / 2} L ${nextLeft - 7} ${svgH / 2 + 4}`}
                        stroke={strokeColor}
                        strokeWidth="1.25"
                        fill="none"
                      />
                    </>
                  ) : null}

                  <rect
                    x={bx}
                    y={by}
                    width={boxW}
                    height={boxH}
                    rx="1"
                    fill={
                      surface === 'ultramarine'
                        ? '#2E2C29'
                        : isAi
                          ? '#EAD8CF'
                          : '#F3EFE6'
                    }
                    stroke={
                      surface === 'ultramarine'
                        ? isAi
                          ? '#E08A68'
                          : '#D8CBB8'
                        : isAi
                          ? '#8E3A1F'
                          : '#242321'
                    }
                    strokeOpacity={surface === 'ultramarine' ? 0.8 : 0.8}
                    strokeWidth="1.25"
                    strokeDasharray={isAi || isConceptual ? '4 2' : undefined}
                  />
                  <text
                    x={cx}
                    y={by + 16}
                    textAnchor="middle"
                    fill={surface === 'ultramarine' ? '#A99D8D' : '#242321'}
                    fontSize="9"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {ROLE_LABELS[step.role]}
                  </text>
                  <text
                    x={cx}
                    y={by + 33}
                    textAnchor="middle"
                    fill={surface === 'ultramarine' ? '#F3EFE6' : '#242321'}
                    fontSize="10.5"
                    fontFamily="Archivo, sans-serif"
                    fontWeight="600"
                  >
                    {step.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      ) : null}

      {/* Mobile compact list OR full interactive expanded flow */}
      <ol
        className={`grid grid-cols-1 gap-2 ${
          isExpanded ? 'sm:grid-cols-2 lg:grid-cols-4' : 'sm:hidden'
        }`}
      >
        {steps.map((step, index) => {
          const isSelected = activeStep?.id === step.id;
          const styleClass = getNodeStyle(step.role, surface, isSelected);
          return (
            <li key={step.id} className="relative">
              {isExpanded ? (
                <button
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() =>
                    setActiveStepId((prev) =>
                      prev === step.id ? null : step.id,
                    )
                  }
                  className={`flex min-h-[76px] w-full cursor-pointer flex-col items-start justify-between rounded-[2px] border p-3 text-left transition-colors ${styleClass}`}
                >
                  <div className="flex w-full items-center justify-between gap-2 font-mono text-xs opacity-75">
                    <span>{`0${index + 1}`}</span>
                    <span>{ROLE_LABELS[step.role]}</span>
                  </div>
                  <span className="mt-2 font-display text-sm font-semibold leading-tight">
                    {step.label}
                  </span>
                </button>
              ) : (
                <div className={`rounded-[2px] border px-3 py-2.5 ${styleClass}`}>
                  <div className="flex items-center justify-between font-mono text-xs opacity-75">
                    <span>{`0${index + 1} ${step.label}`}</span>
                    <span>{ROLE_LABELS[step.role]}</span>
                  </div>
                </div>
              )}
            </li>
          );
        })}
      </ol>

      {/* Interactive step readout in expanded mode */}
      {isExpanded ? (
        <div
          aria-live="polite"
          className={`mt-4 border-t pt-3 text-xs leading-relaxed ${
            surface === 'ultramarine'
              ? 'border-stone/25 text-ivory/90'
              : 'rule-light text-charcoal'
          }`}
        >
          {activeStep ? (
            <p>
              <span
                className={`font-mono font-medium ${
                  surface === 'ultramarine' ? 'text-burnt-light' : 'text-charcoal'
                }`}
              >
                {ROLE_LABELS[activeStep.role]} / {activeStep.label}:
              </span>{' '}
              {activeStep.detail}
            </p>
          ) : (
            <p className="font-mono">Select a node above to inspect its role.</p>
          )}
        </div>
      ) : null}
    </figure>
  );
}
