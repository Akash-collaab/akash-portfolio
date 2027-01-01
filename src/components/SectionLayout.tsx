import type { ReactNode } from 'react';

interface SectionLayoutProps {
  id: string;
  title: string;
  description?: string;
  children: ReactNode;
  surface?: 'paper' | 'white';
}

export function SectionLayout({
  id,
  title,
  description,
  children,
  surface = 'paper',
}: SectionLayoutProps) {
  const bgClass =
    surface === 'white'
      ? 'bg-surface border-t border-line'
      : 'bg-paper border-t border-line';

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={`${bgClass} py-20 sm:py-24`}
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-24">
            <h2
              id={`${id}-heading`}
              className="text-2xl font-semibold tracking-tight text-ink sm:text-[1.75rem]"
            >
              {title}
            </h2>
            {description ? (
              <p className="mt-3 max-w-[34ch] text-sm leading-relaxed text-muted">
                {description}
              </p>
            ) : null}
          </div>
        </div>
        <div className="lg:col-span-8">{children}</div>
      </div>
    </section>
  );
}
