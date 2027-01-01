import type { DomainId } from '../data/portfolio';

interface HeroArtworkProps {
  activeDomain: DomainId | null;
}

/**
 * Pure decorative SVG exhibition print-plate rendered behind the Ultramarine
 * Hero wall. Geometrically shifts between four architectural motifs without
 * fake data, text clutter, or heavy libraries.
 */
export function HeroArtwork({ activeDomain }: HeroArtworkProps) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none text-gallery"
    >
      {/* Subtle architectural grid */}
      <div
        className="absolute inset-0 opacity-[0.09]"
        style={{
          backgroundImage:
            'linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      {/* Corner print-plate registration crosshairs */}
      <svg
        className="absolute inset-0 h-full w-full opacity-35"
        viewBox="0 0 800 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        {/* Top-left / bottom-right registration marks */}
        <path d="M36 48H60M48 36V60" stroke="currentColor" strokeWidth="1" />
        <path d="M740 48H764M752 36V60" stroke="currentColor" strokeWidth="1" />
        <path d="M36 852H60M48 840V864" stroke="currentColor" strokeWidth="1" />
        <path d="M740 852H764M752 840V864" stroke="currentColor" strokeWidth="1" />

        {/* Balanced default motif: concentric drafting circles & axes */}
        <g
          className="transition-opacity duration-500"
          style={{ opacity: activeDomain === null ? 0.55 : 0.08 }}
        >
          <circle cx="620" cy="450" r="210" stroke="currentColor" strokeWidth="1" />
          <circle
            cx="620"
            cy="450"
            r="300"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="6 8"
          />
          <line x1="250" y1="450" x2="800" y2="450" stroke="currentColor" strokeWidth="1" />
          <line x1="620" y1="0" x2="620" y2="900" stroke="currentColor" strokeWidth="1" />
        </g>

        {/* Education (ED.01): branching concept tree */}
        <g
          className="transition-opacity duration-500"
          style={{ opacity: activeDomain === 'education' ? 0.65 : 0 }}
        >
          <path
            d="M540 160V320M540 320H390V490M540 320H690V490M390 490H310V660M390 490H470V660M690 490H610V660M690 490H760V660"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <rect x="528" y="148" width="24" height="24" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="1.5" />
          <rect x="378" y="478" width="24" height="24" stroke="currentColor" strokeWidth="1.5" />
          <rect x="678" y="478" width="24" height="24" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="310" cy="672" r="10" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="470" cy="672" r="10" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="610" cy="672" r="10" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="760" cy="672" r="10" stroke="currentColor" strokeWidth="1.5" />
        </g>

        {/* Engineering (SE.02): layered architectural strata */}
        <g
          className="transition-opacity duration-500"
          style={{ opacity: activeDomain === 'engineering' ? 0.65 : 0 }}
        >
          <rect x="340" y="210" width="380" height="72" stroke="currentColor" strokeWidth="1.5" />
          <rect x="380" y="340" width="380" height="72" stroke="currentColor" strokeWidth="1.5" />
          <rect x="340" y="470" width="380" height="72" stroke="currentColor" strokeWidth="1.5" />
          <rect x="380" y="600" width="380" height="72" stroke="currentColor" strokeWidth="1.5" />
          <path
            d="M530 282V340M570 412V470M530 542V600"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeDasharray="5 5"
          />
        </g>

        {/* Applied AI (AI.03): sparse directed exploration lattice */}
        <g
          className="transition-opacity duration-500"
          style={{ opacity: activeDomain === 'ai' ? 0.65 : 0 }}
        >
          <path
            d="M420 220L660 280L510 470L720 560L450 680L420 220M660 280L720 560M420 220L510 470"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeDasharray="6 6"
          />
          <circle cx="420" cy="220" r="14" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="660" cy="280" r="20" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="510" cy="470" r="16" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="720" cy="560" r="12" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="450" cy="680" r="16" stroke="currentColor" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}
