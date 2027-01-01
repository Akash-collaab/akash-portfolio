import { ArrowUp } from 'lucide-react';
import type { PortfolioContent } from '../data/portfolio';

interface FooterProps {
  name: string;
  meta: PortfolioContent['meta'];
}

export function Footer({ name, meta }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-paper py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 sm:flex-row sm:items-center sm:justify-between lg:px-8">
        <div className="space-y-1 text-xs text-muted">
          <p className="text-sm font-medium text-ink">
            © {year} {name}
          </p>
          {meta.showPlaceholderNotices ? (
            <p>{meta.lastUpdatedLabel}</p>
          ) : null}
        </div>

        <a
          href="#top"
          className="inline-flex items-center gap-1.5 self-start text-sm font-medium text-muted transition-colors hover:text-accent sm:self-auto"
        >
          <ArrowUp className="h-4 w-4" aria-hidden="true" />
          Back to top
        </a>
      </div>
    </footer>
  );
}
