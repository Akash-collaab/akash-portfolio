import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import type { FocusState } from '../data/portfolio';
import { hasActiveFocus } from '../lib/crossRef';

export interface NavSectionItem {
  id: string;
  code: string;
  label: string;
  description: string;
  metaLabel?: string;
}

interface PosterMenuOverlayProps {
  open: boolean;
  items: NavSectionItem[];
  activeSectionId: string;
  focus: FocusState;
  focusLabel: string | null;
  onClearFocus: () => void;
  onClose: () => void;
  onSelectSection: (sectionId: string) => void;
  restoreFocusRef: React.RefObject<HTMLButtonElement | null>;
}

export function PosterMenuOverlay({
  open,
  items,
  activeSectionId,
  focus,
  focusLabel,
  onClearFocus,
  onClose,
  onSelectSection,
  restoreFocusRef,
}: PosterMenuOverlayProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const wasOpenRef = useRef(false);

  // Body scroll lock, initial focus, focus return on close, Escape/Tab/Arrow keys
  useEffect(() => {
    if (!open) {
      if (wasOpenRef.current) {
        wasOpenRef.current = false;
        restoreFocusRef.current?.focus();
      }
      return;
    }

    wasOpenRef.current = true;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Focus the first navigation link once mounted
    const focusTimer = window.requestAnimationFrame(() => {
      firstLinkRef.current?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      const container = dialogRef.current;
      if (!container) return;

      if (event.key === 'Tab') {
        const focusable = Array.from(
          container.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
          ),
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
        return;
      }

      if (
        event.key === 'ArrowDown' ||
        event.key === 'ArrowUp' ||
        event.key === 'Home' ||
        event.key === 'End'
      ) {
        const navLinks = Array.from(
          container.querySelectorAll<HTMLAnchorElement>('a[data-menu-link="true"]'),
        );
        if (navLinks.length === 0) return;
        const idx = navLinks.indexOf(document.activeElement as HTMLAnchorElement);
        event.preventDefault();
        if (event.key === 'Home') {
          navLinks[0].focus();
        } else if (event.key === 'End') {
          navLinks[navLinks.length - 1].focus();
        } else if (event.key === 'ArrowDown') {
          navLinks[(idx + 1) % navLinks.length].focus();
        } else {
          navLinks[(idx - 1 + navLinks.length) % navLinks.length].focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.cancelAnimationFrame(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onClose, restoreFocusRef]);

  if (!open) return null;

  return (
    <div
      id="poster-menu-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Portfolio navigation index"
      className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-ultramarine text-gallery"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        ref={dialogRef}
        className="mx-auto flex min-h-full w-full max-w-[1380px] flex-col px-5 py-6 sm:px-8 lg:px-12 lg:py-8 xl:px-16"
      >
        {/* Top bar inside poster menu */}
        <div className="flex items-center justify-between border-b border-gallery/20 pb-5">
          <div className="flex items-center gap-4">
            <a
              href="#top"
              onClick={() => onSelectSection('top')}
              className="inline-flex h-10 w-10 items-center justify-center border border-gallery/40 bg-gallery text-sm font-bold tracking-tight text-ultramarine transition-colors hover:bg-carbon hover:text-gallery focus-visible:outline-gallery"
            >
              AG
            </a>
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.08em] text-gallery/80">
                Exhibition Index
              </p>
              <p className="text-sm font-medium text-gallery">Akash Gupta</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation index"
            className="inline-flex min-h-[44px] items-center gap-2 border border-gallery/40 px-4 font-mono text-xs font-medium uppercase tracking-[0.06em] text-gallery transition-colors hover:bg-gallery hover:text-ultramarine focus-visible:outline-gallery"
          >
            <span>Close</span>
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Optional active cross-reference indicator */}
        {hasActiveFocus(focus) && focusLabel ? (
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border border-gallery/30 bg-ultramarine-deep px-4 py-3 text-xs">
            <span className="font-mono text-gallery">
              Active cross-reference focus: <strong>{focusLabel}</strong>
            </span>
            <button
              type="button"
              onClick={onClearFocus}
              className="border border-gallery/50 px-3 py-1 font-mono text-xs text-gallery transition-colors hover:bg-gallery hover:text-ultramarine focus-visible:outline-gallery"
            >
              Clear focus
            </button>
          </div>
        ) : null}

        {/* Monumental poster index list */}
        <nav aria-label="Full navigation index" className="my-8 flex-1">
          <ul className="divide-y divide-gallery/20 border-y border-gallery/20">
            {items.map((item, index) => {
              const isActive = activeSectionId === item.id;
              return (
                <li key={item.id}>
                  <a
                    ref={index === 0 ? firstLinkRef : undefined}
                    data-menu-link="true"
                    href={`#${item.id}`}
                    aria-current={isActive ? 'location' : undefined}
                    onClick={() => onSelectSection(item.id)}
                    className="group grid grid-cols-1 gap-2 py-4 transition-colors hover:bg-gallery/8 focus-visible:outline-gallery sm:py-5 lg:grid-cols-12 lg:items-baseline lg:gap-6"
                  >
                    <span className="font-mono text-xs text-gallery/75 lg:col-span-1">
                      {item.code}
                    </span>
                    <span
                      className={`font-display text-[clamp(1.85rem,4.4vw,3.75rem)] font-semibold leading-[0.98] tracking-[-0.025em] transition-all duration-300 lg:col-span-6 ${
                        isActive
                          ? 'type-wdth-expanded text-gallery underline decoration-2 underline-offset-8'
                          : 'type-wdth-normal text-gallery/90 group-hover:type-wdth-expanded group-hover:text-gallery'
                      }`}
                    >
                      {item.label}
                    </span>
                    <span className="text-sm text-gallery/80 lg:col-span-3">
                      {item.description}
                    </span>
                    <span className="font-mono text-xs text-gallery/75 lg:col-span-2 lg:text-right">
                      {item.metaLabel ?? ''}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Keyboard hint colophon */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-gallery/20 pt-4 font-mono text-xs text-gallery/75">
          <span>Arrows to move / Enter to jump / Esc to close</span>
          <span>Shortcut: Ctrl+K or /</span>
        </div>
      </div>
    </div>
  );
}
