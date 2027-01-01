export type DraftSurface = 'light' | 'dark' | 'ultramarine';

interface DraftMarkerProps {
  label?: string;
  surface?: DraftSurface;
}

const SURFACE_CLASSES: Record<DraftSurface, string> = {
  light: 'border-brick/50 bg-brick-tint text-brick',
  dark: 'border-brick-light/50 bg-brick-light/10 text-brick-light',
  ultramarine: 'border-gallery/55 bg-gallery/10 text-gallery',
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
