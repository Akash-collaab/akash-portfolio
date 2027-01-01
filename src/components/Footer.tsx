import { ArrowUp, ArrowUpRight } from 'lucide-react';
import type { ContactLink, PortfolioContent } from '../data/portfolio';
import { isSafeExternalUrl } from '../lib/url';

interface FooterProps {
  name: string;
  location: string;
  links: ContactLink[];
  meta: PortfolioContent['meta'];
}

export function Footer({ name, location, links, meta }: FooterProps) {
  const year = new Date().getFullYear();
  const safeLinks = links.filter((link) => isSafeExternalUrl(link.href));

  return (
    <footer className="border-t rule-dark bg-charcoal text-ivory">
      <div className="mx-auto max-w-[1380px] px-5 py-12 sm:px-8 lg:px-12 lg:py-14 xl:px-16">
        <div className="flex flex-col gap-8 border-b rule-dark pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-display text-xl font-semibold tracking-[-0.02em] text-ivory">
              {name} · {location}
            </p>
            <p className="mt-1.5 font-mono text-xs text-annotation">
              Assistant Professor / Software Developer
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {safeLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1 rounded-[2px] border border-stone/30 px-3.5 font-mono text-xs font-medium text-ivory transition-colors hover:border-burnt-light hover:text-burnt-light focus-visible:outline-burnt-light"
              >
                <span>{link.label}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ))}
            <a
              href="#top"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-[2px] border border-stone/35 px-4 font-mono text-xs font-medium uppercase tracking-[0.06em] text-ivory transition-colors hover:border-burnt-light hover:text-burnt-light focus-visible:outline-burnt-light"
            >
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to top</span>
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-2 pt-6 font-mono text-xs text-annotation sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {name}
          </p>
          <p>{meta.showPlaceholderNotices ? meta.lastUpdatedLabel : 'Static build / no tracking'}</p>
        </div>
      </div>
    </footer>
  );
}
