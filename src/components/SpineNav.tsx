import { useCallback, useEffect, useRef, useState } from 'react';
import { Plus, X } from 'lucide-react';
import type { FocusState } from '../data/portfolio';
import { hasActiveFocus } from '../lib/crossRef';
import { PosterMenuOverlay, type NavSectionItem } from './PosterMenuOverlay';

interface SpineNavProps {
  items: NavSectionItem[];
  menuOpen: boolean;
  onMenuOpenChange: (open: boolean) => void;
  focus: FocusState;
  focusLabel: string | null;
  onClearFocus: () => void;
}

export function SpineNav({
  items,
  menuOpen,
  onMenuOpenChange,
  focus,
  focusLabel,
  onClearFocus,
}: SpineNavProps) {
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? 'top');
  const [progress, setProgress] = useState<number>(0);

  const desktopTriggerRef = useRef<HTMLButtonElement>(null);
  const mobileTriggerRef = useRef<HTMLButtonElement>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  // Deterministic scroll-position spy (runs on mount, scroll, and resize)
  useEffect(() => {
    let rafId = 0;

    const computeScrollState = () => {
      rafId = 0;
      const scrollY = window.scrollY;
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      const nextProgress = Math.min(1, Math.max(0, scrollY / maxScroll));
      setProgress(nextProgress);

      if (scrollY < 80) {
        setActiveId(items[0]?.id ?? 'top');
        return;
      }

      const nearBottom =
        window.innerHeight + scrollY >=
        document.documentElement.scrollHeight - 40;
      if (nearBottom && items.length > 0) {
        setActiveId(items[items.length - 1].id);
        return;
      }

      const triggerY = window.innerHeight * 0.32;
      let current = items[0]?.id ?? 'top';
      for (const item of items) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top;
        if (top <= triggerY) {
          current = item.id;
        } else {
          break;
        }
      }
      setActiveId(current);
    };

    const schedule = () => {
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(computeScrollState);
      }
    };

    computeScrollState();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [items]);

  // Global keyboard shortcut (Cmd/Ctrl+K or '/') ignored inside editable inputs
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const isEditable =
        target !== null &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable);

      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        if (isEditable) return;
        event.preventDefault();
        lastTriggerRef.current =
          window.innerWidth >= 1024
            ? desktopTriggerRef.current
            : mobileTriggerRef.current;
        onMenuOpenChange(!menuOpen);
        return;
      }

      if (
        event.key === '/' &&
        !event.metaKey &&
        !event.ctrlKey &&
        !event.altKey &&
        !menuOpen &&
        !isEditable
      ) {
        event.preventDefault();
        lastTriggerRef.current =
          window.innerWidth >= 1024
            ? desktopTriggerRef.current
            : mobileTriggerRef.current;
        onMenuOpenChange(true);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen, onMenuOpenChange]);

  // Auto-close overlay if viewport crosses lg breakpoint to avoid stranded state
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const handleChange = () => {
      if (menuOpen) {
        onMenuOpenChange(false);
      }
    };
    mq.addEventListener('change', handleChange);
    return () => mq.removeEventListener('change', handleChange);
  }, [menuOpen, onMenuOpenChange]);

  const activeItem =
    items.find((item) => item.id === activeId) ?? items[0];

  const openFromDesktop = useCallback(() => {
    lastTriggerRef.current = desktopTriggerRef.current;
    onMenuOpenChange(true);
  }, [onMenuOpenChange]);

  const openFromMobile = useCallback(() => {
    lastTriggerRef.current = mobileTriggerRef.current;
    onMenuOpenChange(true);
  }, [onMenuOpenChange]);

  const handleClose = useCallback(() => {
    onMenuOpenChange(false);
  }, [onMenuOpenChange]);

  const handleSelectSection = useCallback(
    (sectionId: string) => {
      setActiveId(sectionId);
      onMenuOpenChange(false);
    },
    [onMenuOpenChange],
  );

  return (
    <>
      {/* Accessible skip link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-14 focus:z-[60] focus:rounded-[2px] focus:bg-burnt focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to main content
      </a>

      {/* Desktop fixed 48px left vertical spine (lg+) */}
      <aside
        aria-label="Exhibition chapter spine"
        className="fixed inset-y-0 left-0 z-40 hidden w-12 flex-col items-center justify-between border-r border-stone bg-ivory lg:flex"
      >
        {/* Top brand monogram */}
        <a
          href="#top"
          aria-label="Akash Gupta — back to top"
          onClick={() => handleSelectSection('top')}
          className="flex h-12 w-12 shrink-0 items-center justify-center bg-burnt font-display text-xs font-bold tracking-tight text-white transition-colors hover:bg-charcoal"
        >
          AG
        </a>

        {/* Middle rotated active chapter & continuous progress rule */}
        <div className="relative flex flex-1 flex-col items-center justify-center overflow-hidden py-4">
          <div
            aria-hidden="true"
            className="absolute inset-y-0 right-0 w-[2px] bg-stone/70"
          >
            <div
              className="h-full w-full origin-top bg-burnt transition-transform duration-150"
              style={{ transform: `scaleY(${progress})` }}
            />
          </div>
          <p
            aria-live="polite"
            className="whitespace-nowrap font-mono text-xs tracking-[0.06em] text-charcoal"
            style={{
              writingMode: 'vertical-rl',
              transform: 'rotate(180deg)',
            }}
          >
            {activeItem ? `${activeItem.code} ${activeItem.label}` : '00 Top'}
          </p>
        </div>

        {/* Bottom Index + trigger */}
        <button
          ref={desktopTriggerRef}
          type="button"
          onClick={openFromDesktop}
          aria-expanded={menuOpen}
          aria-controls="poster-menu-overlay"
          aria-label="Open navigation index (Ctrl+K or slash)"
          className="flex min-h-[104px] w-12 shrink-0 cursor-pointer flex-col items-center justify-center gap-2 border-t border-stone bg-charcoal text-ivory transition-colors hover:bg-burnt hover:text-white"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span
            className="font-mono text-xs font-medium uppercase tracking-[0.08em]"
            style={{
              writingMode: 'vertical-rl',
              transform: 'rotate(180deg)',
            }}
          >
            Index
          </span>
        </button>
      </aside>

      {/* Mobile / tablet fixed bottom exhibition bar (< lg) */}
      <nav
        aria-label="Mobile chapter bar"
        className="fixed inset-x-0 bottom-0 z-40 flex h-14 items-center justify-between border-t border-stone/25 bg-charcoal px-4 text-ivory lg:hidden"
      >
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[2px] bg-stone/20"
        >
          <div
            className="h-full w-full origin-left bg-burnt-light transition-transform duration-150"
            style={{ transform: `scaleX(${progress})` }}
          />
        </div>

        <div className="flex min-w-0 items-center gap-3">
          <a
            href="#top"
            onClick={() => handleSelectSection('top')}
            aria-label="Back to top"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center bg-burnt font-display text-xs font-bold text-white"
          >
            AG
          </a>
          <p className="truncate font-mono text-xs text-ivory">
            {activeItem ? `${activeItem.code} ${activeItem.label}` : '00 Top'}
          </p>
        </div>

        <button
          ref={mobileTriggerRef}
          type="button"
          onClick={openFromMobile}
          aria-expanded={menuOpen}
          aria-controls="poster-menu-overlay"
          className="inline-flex min-h-[44px] items-center gap-1.5 border border-stone/35 px-3.5 font-mono text-xs font-medium uppercase tracking-[0.06em] text-ivory transition-colors hover:border-burnt hover:bg-burnt hover:text-white"
        >
          <span>Index</span>
          <Plus className="h-4 w-4" aria-hidden="true" />
        </button>
      </nav>

      {/* Subtle floating active cross-reference reset pill */}
      {hasActiveFocus(focus) && focusLabel && !menuOpen ? (
        <div
          role="status"
          aria-live="polite"
          className="fixed right-4 bottom-16 z-30 flex items-center gap-2 border border-stone/30 bg-charcoal px-3 py-2 text-xs text-ivory lg:top-4 lg:right-5 lg:bottom-auto"
        >
          <span className="font-mono">
            Focus: <strong>{focusLabel}</strong>
          </span>
          <button
            type="button"
            onClick={onClearFocus}
            aria-label={`Clear focus filter ${focusLabel}`}
            className="inline-flex h-6 w-6 items-center justify-center border border-stone/35 text-ivory transition-colors hover:border-burnt hover:bg-burnt hover:text-white"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      ) : null}

      <PosterMenuOverlay
        open={menuOpen}
        items={items}
        activeSectionId={activeId}
        focus={focus}
        focusLabel={focusLabel}
        onClearFocus={onClearFocus}
        onClose={handleClose}
        onSelectSection={handleSelectSection}
        restoreFocusRef={lastTriggerRef}
      />
    </>
  );
}
