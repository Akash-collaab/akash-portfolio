import { ArrowUp } from 'lucide-react';
import type { PortfolioContent } from '../data/portfolio';

interface FooterProps {
  name: string;
  location: string;
  meta: PortfolioContent['meta'];
}

export function Footer({ name, location, meta }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t rule-dark bg-carbon text-gallery">
      <div className="mx-auto max-w-[1380px] px-5 py-12 sm:px-8 lg:px-12 lg:py-14 xl:px-16">
        <div className="flex flex-col gap-8 border-b rule-dark pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-display text-xl font-semibold tracking-[-0.02em] text-gallery">
              {name} · {location}
            </p>
            <p className="mt-1.5 font-mono text-xs text-mist">
              Computer Science Educator / Software Developer
            </p>
          </div>

          <a
            href="#top"
            className="inline-flex min-h-[44px] items-center gap-2 self-start rounded-[2px] border border-gallery/30 px-4 font-mono text-xs font-medium uppercase tracking-[0.06em] text-gallery transition-colors hover:border-ultramarine-light hover:text-ultramarine-light focus-visible:outline-gallery sm:self-auto"
          >
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to top</span>
          </a>
        </div>

        <div className="flex flex-col gap-2 pt-6 font-mono text-xs text-mist sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {name}
          </p>
          {meta.showPlaceholderNotices ? (
            <p>{meta.lastUpdatedLabel}</p>
          ) : (
            <p>Static build / no tracking</p>
          )}
        </div>
      </div>
    </footer>
  );
}
