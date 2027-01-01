import type {
  DomainId,
  DomainIntersection,
  DomainNode,
  EdgeId,
} from '../data/portfolio';

interface DomainGraphProps {
  nodes: DomainNode[];
  intersections?: DomainIntersection[];
  activeDomain: DomainId | null;
  activeEdge?: EdgeId | null;
  onSelectDomain: (id: DomainId | null) => void;
  onSelectEdge?: (id: EdgeId | null) => void;
  variant?: 'compact' | 'expanded';
}

interface Coord {
  x: number;
  y: number;
}

const COMPACT_SIZE = { w: 420, h: 270 };
const EXPANDED_SIZE = { w: 640, h: 380 };

const COMPACT_COORDS: Record<DomainId, Coord> = {
  education: { x: 210, y: 52 },
  engineering: { x: 84, y: 214 },
  ai: { x: 336, y: 214 },
};

const EXPANDED_COORDS: Record<DomainId, Coord> = {
  education: { x: 320, y: 58 },
  engineering: { x: 112, y: 312 },
  ai: { x: 528, y: 312 },
};

const EDGES: Array<{ id: EdgeId; from: DomainId; to: DomainId }> = [
  { id: 'education-engineering', from: 'education', to: 'engineering' },
  { id: 'engineering-ai', from: 'engineering', to: 'ai' },
  { id: 'education-ai', from: 'education', to: 'ai' },
];

export function DomainGraph({
  nodes,
  intersections = [],
  activeDomain,
  activeEdge = null,
  onSelectDomain,
  onSelectEdge,
  variant = 'compact',
}: DomainGraphProps) {
  const isExpanded = variant === 'expanded';
  const size = isExpanded ? EXPANDED_SIZE : COMPACT_SIZE;
  const coords = isExpanded ? EXPANDED_COORDS : COMPACT_COORDS;

  const isEdgeHighlighted = (edge: { id: EdgeId; from: DomainId; to: DomainId }) => {
    if (activeEdge === edge.id) return true;
    if (activeDomain === edge.from || activeDomain === edge.to) return true;
    return false;
  };

  const isNodeHighlighted = (nodeId: DomainId) => {
    if (activeDomain === null && activeEdge === null) return true;
    if (activeDomain === nodeId) return true;
    if (activeEdge !== null) {
      const edge = EDGES.find((e) => e.id === activeEdge);
      return edge ? edge.from === nodeId || edge.to === nodeId : false;
    }
    return false;
  };

  const handleNodeToggle = (id: DomainId) => {
    onSelectDomain(activeDomain === id ? null : id);
  };

  const handleEdgeToggle = (id: EdgeId) => {
    if (!onSelectEdge) return;
    onSelectEdge(activeEdge === id ? null : id);
  };

  return (
    <div className="w-full" role="group" aria-label="Interactive domain relationship graph">
      {/* Diagram canvas with positioned HTML button hotspots on sm+ */}
      <div
        className={`relative mx-auto w-full border rule-light bg-gallery ${
          isExpanded ? 'max-w-[680px]' : 'max-w-[460px]'
        }`}
        style={{
          aspectRatio: `${size.w} / ${size.h}`,
          backgroundImage:
            'linear-gradient(to right, rgba(13,16,33,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(13,16,33,0.035) 1px, transparent 1px)',
          backgroundSize: isExpanded ? '24px 24px' : '20px 20px',
        }}
      >
        <svg
          aria-hidden="true"
          viewBox={`0 0 ${size.w} ${size.h}`}
          className="h-full w-full"
          fill="none"
        >
          {/* Faint centroid anchor connecting all three domains */}
          <circle
            cx={size.w / 2}
            cy={isExpanded ? 228 : 162}
            r={isExpanded ? 6 : 4}
            fill="rgba(13,16,33,0.12)"
          />
          {Object.values(coords).map((c, idx) => (
            <line
              key={idx}
              x1={size.w / 2}
              y1={isExpanded ? 228 : 162}
              x2={c.x}
              y2={c.y}
              stroke="rgba(13,16,33,0.1)"
              strokeWidth="1"
              strokeDasharray="3 5"
            />
          ))}

          {/* Primary triangle edges */}
          {EDGES.map((edge) => {
            const p1 = coords[edge.from];
            const p2 = coords[edge.to];
            const active = isEdgeHighlighted(edge);
            return (
              <line
                key={edge.id}
                x1={p1.x}
                y1={p1.y}
                x2={p2.x}
                y2={p2.y}
                stroke={
                  active
                    ? '#0A2CEB'
                    : activeDomain === null && activeEdge === null
                      ? 'rgba(13,16,33,0.28)'
                      : 'rgba(13,16,33,0.14)'
                }
                strokeWidth={active ? 2.25 : 1.25}
                className="transition-all duration-300"
              />
            );
          })}

          {/* Mobile-only visual node markers (real controls sit cleanly below on < sm) */}
          {nodes.map((node) => {
            const c = coords[node.id];
            const isSelected = activeDomain === node.id;
            const lit = isNodeHighlighted(node.id);
            return (
              <g key={node.id} className="sm:hidden">
                <rect
                  x={c.x - 32}
                  y={c.y - 16}
                  width="64"
                  height="32"
                  fill={isSelected ? '#0A2CEB' : '#FAFAFA'}
                  stroke={isSelected ? '#0A2CEB' : lit ? '#0D1021' : 'rgba(13,16,33,0.25)'}
                  strokeWidth={isSelected ? 2 : 1.25}
                />
                <text
                  x={c.x}
                  y={c.y + 4}
                  textAnchor="middle"
                  fill={isSelected ? '#FAFAFA' : '#0D1021'}
                  fontSize="11"
                  fontFamily="JetBrains Mono, monospace"
                  fontWeight="500"
                >
                  {node.code}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Desktop / tablet (sm+) interactive node buttons synced to SVG coords */}
        {nodes.map((node) => {
          const c = coords[node.id];
          const isSelected = activeDomain === node.id;
          const lit = isNodeHighlighted(node.id);
          return (
            <button
              key={node.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => handleNodeToggle(node.id)}
              style={{
                left: `${(c.x / size.w) * 100}%`,
                top: `${(c.y / size.h) * 100}%`,
              }}
              className={`absolute hidden min-h-[44px] -translate-x-1/2 -translate-y-1/2 cursor-pointer flex-col items-center justify-center rounded-[2px] border px-3.5 py-2 text-center transition-all duration-200 sm:flex ${
                isSelected
                  ? 'z-10 border-ultramarine bg-ultramarine text-gallery'
                  : lit
                    ? 'border-carbon/35 bg-gallery text-carbon hover:border-ultramarine hover:text-ultramarine'
                    : 'border-carbon/15 bg-gallery text-slate opacity-65 hover:opacity-100 hover:border-ultramarine'
              }`}
            >
              <span className="font-mono text-xs font-medium leading-none">
                {node.code}
              </span>
              <span className="mt-1 whitespace-nowrap font-display text-xs font-semibold leading-none tracking-[-0.01em]">
                {node.shortLabel}
              </span>
            </button>
          );
        })}

        {/* Expanded desktop (sm+) clickable intersection hotspots along edges */}
        {isExpanded && onSelectEdge
          ? intersections.map((intersection) => {
              const p1 = coords[intersection.domains[0]];
              const p2 = coords[intersection.domains[1]];
              const mx = (p1.x + p2.x) / 2;
              const my = (p1.y + p2.y) / 2;
              const isSelected = activeEdge === intersection.id;
              return (
                <button
                  key={intersection.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => handleEdgeToggle(intersection.id)}
                  style={{
                    left: `${(mx / size.w) * 100}%`,
                    top: `${(my / size.h) * 100}%`,
                  }}
                  className={`absolute hidden min-h-[34px] -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center rounded-[2px] border px-2.5 py-1 font-mono text-xs transition-colors sm:inline-flex ${
                    isSelected
                      ? 'z-10 border-brick bg-brick text-gallery'
                      : 'border-brick/45 bg-brick-tint text-brick hover:border-brick hover:bg-brick hover:text-gallery'
                  }`}
                >
                  {intersection.code}
                </button>
              );
            })
          : null}
      </div>

      {/* Mobile (< sm) touch-friendly controls below diagram (zero overlap) */}
      <div className="mt-3 grid grid-cols-3 gap-2 sm:hidden">
        {nodes.map((node) => {
          const isSelected = activeDomain === node.id;
          return (
            <button
              key={node.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => handleNodeToggle(node.id)}
              className={`flex min-h-[48px] cursor-pointer flex-col items-center justify-center rounded-[2px] border px-2 py-2 text-center transition-colors ${
                isSelected
                  ? 'border-ultramarine bg-ultramarine text-gallery'
                  : 'border-carbon/25 bg-gallery text-carbon hover:border-ultramarine'
              }`}
            >
              <span className="font-mono text-xs leading-none">{node.code}</span>
              <span className="mt-1 text-xs font-semibold leading-none">
                {node.shortLabel}
              </span>
            </button>
          );
        })}
      </div>

      {isExpanded && onSelectEdge && intersections.length > 0 ? (
        <div className="mt-2 grid grid-cols-3 gap-2 sm:hidden">
          {intersections.map((intersection) => {
            const isSelected = activeEdge === intersection.id;
            return (
              <button
                key={intersection.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => handleEdgeToggle(intersection.id)}
                className={`min-h-[44px] cursor-pointer rounded-[2px] border px-2 py-1.5 font-mono text-xs transition-colors ${
                  isSelected
                    ? 'border-brick bg-brick text-gallery'
                    : 'border-brick/45 bg-brick-tint text-brick'
                }`}
              >
                {intersection.code}
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
