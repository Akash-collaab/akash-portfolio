import { ArrowDownRight, FileText } from 'lucide-react';
import type { Discipline, PortfolioContent } from '../data/portfolio';
import { DraftMarker } from './DraftMarker';

interface HeroProps {
  profile: PortfolioContent['profile'];
  disciplines: Discipline[];
  showPlaceholderNotices: boolean;
}

export function Hero({
  profile,
  disciplines,
  showPlaceholderNotices,
}: HeroProps) {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="bg-paper pt-16 pb-20 sm:pt-24 sm:pb-28"
    >
      <div className="hero-enter mx-auto grid max-w-6xl grid-cols-1 gap-14 px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <div className="lg:col-span-7">
          {showPlaceholderNotices ? (
            <div className="mb-6 flex flex-wrap items-center gap-2 text-xs text-muted">
              <DraftMarker label="Draft portfolio" />
              <span>
                Replace marked entries in{' '}
                <code className="font-mono text-[11px] text-ink">
                  src/data/portfolio.ts
                </code>
              </span>
            </div>
          ) : null}

          <p className="text-base font-medium text-accent">
            {profile.fullName}
          </p>

          <h1
            id="hero-heading"
            className="mt-3 max-w-[20ch] text-4xl font-semibold leading-[1.12] tracking-[-0.025em] text-ink sm:text-5xl lg:text-[3.35rem]"
          >
            {profile.headline}
          </h1>

          <p className="mt-6 max-w-[58ch] text-lg leading-relaxed text-muted">
            {profile.lead}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="inline-flex items-center justify-center rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
            >
              View selected projects
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-md border border-line-strong bg-surface px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
            >
              Get in touch
            </a>
            {profile.resumeUrl ? (
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-2 py-2.5 text-sm font-medium text-muted transition-colors hover:text-accent"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                Download CV
              </a>
            ) : null}
          </div>

          <p className="mt-8 flex flex-wrap items-center gap-2 text-sm text-muted">
            <span>{profile.availability}</span>
            {showPlaceholderNotices ? <DraftMarker label="Update" /> : null}
          </p>
        </div>

        <aside
          aria-label="Core disciplines"
          className="lg:col-span-5 lg:border-l lg:border-line lg:pl-10"
        >
          <p className="text-sm font-medium text-ink">Areas of practice</p>
          <ul className="mt-4 divide-y divide-line border-y border-line">
            {disciplines.map((discipline) => (
              <li key={discipline.id} className="py-5">
                <a
                  href={discipline.sectionHref}
                  className="group block focus-visible:outline-offset-4"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="text-base font-semibold text-ink transition-colors group-hover:text-accent">
                      {discipline.title}
                    </span>
                    <ArrowDownRight
                      className="mt-1 h-4 w-4 shrink-0 text-muted transition-colors group-hover:text-accent"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-1.5 max-w-[46ch] text-sm leading-relaxed text-muted">
                    {discipline.summary}
                  </p>
                  <p className="mt-2.5 font-mono text-xs text-muted">
                    {discipline.focusAreas.join('  /  ')}
                  </p>
                </a>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}
