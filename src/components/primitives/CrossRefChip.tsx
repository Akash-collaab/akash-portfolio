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
      return 'border-burnt-light bg-burnt-light text-charcoal';
    }
    return muted
      ? 'border-dashed border-burnt-light/55 bg-transparent text-burnt-light hover:border-burnt-light'
      : 'border-stone/30 bg-transparent text-ivory hover:border-burnt-light hover:text-burnt-light';
  }
  if (surface === 'ultramarine') {
    if (active) {
      return 'border-burnt bg-burnt text-white';
    }
    return 'border-stone/35 bg-transparent text-ivory hover:border-burnt-light hover:text-burnt-light';
  }
  // light / ivory / vellum
  if (active) {
    return 'border-burnt bg-burnt text-white';
  }
  return muted
    ? 'border-dashed border-brick/55 bg-burnt-tint text-brick hover:border-brick'
    : 'border-stone bg-ivory/85 text-charcoal hover:border-burnt hover:text-burnt-deep';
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
          <span className="font-mono text-xs opacity-80">{code}</span>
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
          ? 'focus-visible:outline-burnt'
          : 'focus-visible:outline-burnt-light'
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
