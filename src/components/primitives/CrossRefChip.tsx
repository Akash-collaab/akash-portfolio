import type { ReactNode } from 'react';

export type ChipSurface = 'light' | 'dark' | 'ultramarine';

interface CrossRefChipProps {
  code?: string;
  label: string;
  active?: boolean;
  surface?: ChipSurface;
  muted?: boolean;
  icon?: ReactNode;
  onClick?: () => void;
  title?: string;
}

function getChipClasses(
  surface: ChipSurface,
  active: boolean,
  muted: boolean,
): string {
  if (surface === 'dark') {
    if (active) {
      return 'border-ultramarine-light bg-ultramarine-light text-carbon';
    }
    return muted
      ? 'border-dashed border-brick-light/50 bg-transparent text-brick-light hover:border-brick-light'
      : 'border-gallery/25 bg-transparent text-gallery hover:border-ultramarine-light hover:text-ultramarine-light';
  }
  if (surface === 'ultramarine') {
    if (active) {
      return 'border-gallery bg-gallery text-ultramarine';
    }
    return 'border-gallery/35 bg-transparent text-gallery hover:border-gallery';
  }
  // light / gallery / vellum
  if (active) {
    return 'border-ultramarine bg-ultramarine text-gallery';
  }
  return muted
    ? 'border-dashed border-brick/55 bg-brick-tint/60 text-brick hover:border-brick'
    : 'border-carbon/20 bg-gallery/70 text-carbon hover:border-ultramarine hover:text-ultramarine';
}

export function CrossRefChip({
  code,
  label,
  active = false,
  surface = 'light',
  muted = false,
  icon,
  onClick,
  title,
}: CrossRefChipProps) {
  const baseClass = `inline-flex items-center gap-1.5 rounded-[2px] border px-2.5 py-1 text-xs font-medium transition-colors ${getChipClasses(surface, active, muted)}`;

  if (!onClick) {
    return (
      <span className={baseClass} title={title}>
        {code ? (
          <span className="font-mono text-xs opacity-75">{code}</span>
        ) : null}
        {icon}
        <span>{label}</span>
      </span>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      title={title}
      className={`${baseClass} cursor-pointer focus-visible:outline-offset-2 ${
        surface === 'light'
          ? 'focus-visible:outline-ultramarine'
          : 'focus-visible:outline-gallery'
      }`}
    >
      {code ? (
        <span className="font-mono text-xs opacity-80">{code}</span>
      ) : null}
      {icon}
      <span>{label}</span>
    </button>
  );
}
