export type DraftSurface = 'light' | 'dark' | 'ultramarine';

interface DraftMarkerProps {
  label?: string;
  surface?: DraftSurface;
}

const SURFACE_CLASSES: Record<DraftSurface, string> = {
  light: 'border-brick/50 bg-burnt-tint text-brick',
  dark: 'border-burnt-light/55 bg-burnt-light/10 text-burnt-light',
  ultramarine: 'border-burnt-light/55 bg-burnt-light/10 text-burnt-light',
};

export function DraftMarker({
  label = 'Draft',
  surface = 'light',
}: DraftMarkerProps) {
  return (
    <span
      className={`inline-flex items-center rounded-[2px] border px-1.5 py-0.5 font-mono text-xs font-medium leading-tight ${SURFACE_CLASSES[surface]}`}
    >
      {label}
    </span>
  );
}
