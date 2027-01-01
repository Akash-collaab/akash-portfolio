import type { SkillGroup } from '../data/portfolio';
import { DraftMarker } from './DraftMarker';
import { SectionLayout } from './SectionLayout';

interface SkillsSectionProps {
  groups: SkillGroup[];
  showPlaceholderNotices: boolean;
}

export function SkillsSection({
  groups,
  showPlaceholderNotices,
}: SkillsSectionProps) {
  return (
    <SectionLayout
      id="skills"
      title="Technical Skills"
      description="Core technologies and engineering practices—listed without artificial proficiency percentages."
      surface="paper"
    >
      <div className="divide-y divide-line border-t border-line">
        {groups.map((group) => (
          <div
            key={group.id}
            className="grid grid-cols-1 gap-4 py-7 first:pt-6 last:pb-0 sm:grid-cols-12"
          >
            <div className="sm:col-span-5">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-base font-semibold text-ink">
                  {group.category}
                </h3>
                {group.isPlaceholder && showPlaceholderNotices ? (
                  <DraftMarker label="Expand" />
                ) : null}
              </div>
              <p className="mt-1 text-xs leading-relaxed text-muted">
                {group.note}
              </p>
            </div>
            <ul className="flex flex-wrap content-start gap-2 sm:col-span-7">
              {group.items.map((item) => {
                const isItemDraft = item.startsWith('[Placeholder:');
                return (
                  <li
                    key={item}
                    className={`rounded border px-2.5 py-1 text-xs font-medium ${
                      isItemDraft
                        ? 'border-dashed border-draft-border bg-draft-bg text-draft-ink'
                        : 'border-line bg-surface text-ink'
                    }`}
                  >
                    {item}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </SectionLayout>
  );
}
