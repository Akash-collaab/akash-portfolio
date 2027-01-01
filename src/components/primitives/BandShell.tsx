import type { ReactNode } from 'react';

export type BandSurface =
  | 'gallery'
  | 'vellum'
  | 'vellum-grid'
  | 'carbon'
  | 'ultramarine';

interface BandShellProps {
  id: string;
  ariaLabelledBy?: string;
  surface?: BandSurface;
  borderedTop?: boolean;
  className?: string;
  innerClassName?: string;
  children: ReactNode;
}

// Dark poster surface maps to Charcoal so Burnt Orange remains a restrained accent.
const SURFACE_STYLES: Record<BandSurface, string> = {
  gallery: 'bg-ivory text-charcoal',
  vellum: 'bg-vellum text-charcoal',
  'vellum-grid': 'vellum-grid text-charcoal',
  carbon: 'bg-charcoal text-ivory',
  ultramarine: 'bg-charcoal text-ivory',
};

export function BandShell({
  id,
  ariaLabelledBy,
  surface = 'gallery',
  borderedTop = true,
  className = '',
  innerClassName = '',
  children,
}: BandShellProps) {
  const borderClass = borderedTop
    ? surface === 'carbon' || surface === 'ultramarine'
      ? 'border-t rule-dark'
      : 'border-t rule-light'
    : '';

  return (
    <section
      id={id}
      aria-labelledby={ariaLabelledBy ?? `${id}-heading`}
      className={`${SURFACE_STYLES[surface]} ${borderClass} py-20 sm:py-24 lg:py-28 ${className}`}
    >
      <div
        className={`mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 xl:px-16 ${innerClassName}`}
      >
        {children}
      </div>
    </section>
  );
}
