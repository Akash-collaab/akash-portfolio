import type { ReactNode } from 'react';

export type NoteSurface = 'light' | 'dark' | 'ultramarine';

interface MarginNoteProps {
  label?: string;
  surface?: NoteSurface;
  children: ReactNode;
  className?: string;
}

const DESKTOP_STYLES: Record<NoteSurface, string> = {
  light: 'border-brick/45 text-slate',
  dark: 'border-ultramarine-light/55 text-mist',
  ultramarine: 'border-gallery/45 text-gallery/85',
};

const SUMMARY_STYLES: Record<NoteSurface, string> = {
  light: 'text-brick rule-light',
  dark: 'text-ultramarine-light rule-dark',
  ultramarine: 'text-gallery rule-dark',
};

export function MarginNote({
  label = 'Editorial note',
  surface = 'light',
  children,
  className = '',
}: MarginNoteProps) {
  return (
    <aside className={className} aria-label={label}>
      {/* Desktop Tufte margin note */}
      <div
        className={`hidden border-l-2 pl-4 lg:block ${DESKTOP_STYLES[surface]}`}
      >
        <p className="font-mono text-xs uppercase tracking-[0.06em] opacity-80">
          {label}
        </p>
        <div className="mt-1.5 font-serif text-[0.94rem] italic leading-relaxed">
          {children}
        </div>
      </div>

      {/* Mobile / tablet collapsible inline disclosure */}
      <details className="lg:hidden">
        <summary
          className={`inline-flex min-h-[44px] cursor-pointer items-center border-b font-mono text-xs font-medium ${SUMMARY_STYLES[surface]}`}
        >
          {label}
        </summary>
        <div
          className={`mt-2 border-l-2 pl-3 font-serif text-sm italic leading-relaxed ${DESKTOP_STYLES[surface]}`}
        >
          {children}
        </div>
      </details>
    </aside>
  );
}
