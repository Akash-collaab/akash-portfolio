import { useCallback, useMemo, useRef, useState } from 'react';
import { portfolioContent, type DomainId, type EdgeId, type FocusState } from './data/portfolio';
import { EMPTY_FOCUS, getSectionCounts } from './lib/crossRef';
import { AboutSection } from './components/AboutSection';
import { SystemMapSection } from './components/SystemMapSection';
import { ContactSection } from './components/ContactSection';
import { ExperienceTimeline } from './components/ExperienceTimeline';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { ProjectCaseStudy } from './components/ProjectCaseStudy';
import { ProjectExhibition } from './components/ProjectExhibition';
import { PublicationsSection } from './components/PublicationsSection';
import { SkillsMatrix } from './components/SkillsMatrix';
import { SpineNav } from './components/SpineNav';
import type { NavSectionItem } from './components/PosterMenuOverlay';

function formatCountLabel(verified: number, draft: number): string {
  if (verified > 0 && draft > 0) return `${verified} verified / ${draft} draft`;
  if (verified > 0) return `${verified} verified`;
  if (draft > 0) return `${draft} draft`;
  return '0 entries';
}

function formatFocusLabel(focus: FocusState): string | null {
  if (focus.skill) return focus.skill;
  if (focus.edge) {
    const match = portfolioContent.domainIntersections?.find(
      (item) => item.id === focus.edge,
    );
    return match ? `${match.code} ${match.label}` : focus.edge;
  }
  if (focus.domain) {
    const match = portfolioContent.domainNodes?.find(
      (item) => item.id === focus.domain,
    );
    return match ? `${match.code} ${match.shortLabel}` : focus.domain;
  }
  return null;
}

export default function App() {
  const { meta, profile, about } = portfolioContent;
  const notices = meta.showPlaceholderNotices;

  const [menuOpen, setMenuOpen] = useState(false);
  const [focus, setFocus] = useState<FocusState>(EMPTY_FOCUS);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const caseStudyTriggerRef = useRef<HTMLButtonElement | null>(null);

  const handleOpenCaseStudy = useCallback(
    (projectId: string, trigger: HTMLButtonElement | null) => {
      caseStudyTriggerRef.current = trigger;
      setSelectedProjectId(projectId);
    },
    [],
  );

  const handleCloseCaseStudy = useCallback(() => {
    setSelectedProjectId(null);
  }, []);

  const selectedProject = useMemo(
    () =>
      selectedProjectId
        ? portfolioContent.projects.find((p) => p.id === selectedProjectId) ??
          null
        : null,
    [selectedProjectId],
  );

  const handleClearFocus = useCallback(() => {
    setFocus(EMPTY_FOCUS);
  }, []);

  const handleApplyDomainFocus = useCallback((domainId: DomainId | null) => {
    setFocus(
      domainId === null
        ? EMPTY_FOCUS
        : { domain: domainId, edge: null, skill: null },
    );
  }, []);

  const handleApplyEdgeFocus = useCallback((edgeId: EdgeId | null) => {
    setFocus(
      edgeId === null
        ? EMPTY_FOCUS
        : { domain: null, edge: edgeId, skill: null },
    );
  }, []);

  const handleApplySkillFocus = useCallback((skillLabel: string) => {
    setFocus((prev) =>
      prev.skill === skillLabel
        ? EMPTY_FOCUS
        : { domain: null, edge: null, skill: skillLabel },
    );
  }, []);

  const navItems = useMemo<NavSectionItem[]>(() => {
    const counts = getSectionCounts(portfolioContent);

    return [
      {
        id: 'top',
        code: '00',
        label: 'Opening',
        description: 'Hero overview and discipline summary',
      },
      {
        id: 'about',
        code: '01',
        label: 'About',
        description: 'Background thesis and verified baseline',
      },
      {
        id: 'system-map',
        code: '02',
        label: 'System Map',
        description: 'Interactive domain and evidence graph',
        metaLabel: `${portfolioContent.domainNodes?.length ?? 0} nodes / ${portfolioContent.domainIntersections?.length ?? 0} links`,
      },
      {
        id: 'experience',
        code: '03',
        label: 'Experience',
        description: 'Software engineering roles and ownership',
        metaLabel: formatCountLabel(
          counts.experience.verified,
          counts.experience.draft,
        ),
      },
      {
        id: 'teaching',
        code: '04',
        label: 'Teaching',
        description: 'Computer science instruction and labs',
        metaLabel: formatCountLabel(
          counts.teaching.verified,
          counts.teaching.draft,
        ),
      },
      {
        id: 'skills',
        code: '05',
        label: 'Skills',
        description: 'Confirmed capabilities vs active focus',
        metaLabel: `${counts.skills.confirmed} confirmed`,
      },
      {
        id: 'projects',
        code: '06',
        label: 'Projects',
        description: 'Software, AI exploration, and teaching builds',
        metaLabel: formatCountLabel(
          counts.projects.verified,
          counts.projects.draft,
        ),
      },
      {
        id: 'publications',
        code: '07',
        label: 'Publications',
        description: 'Papers, articles, and curriculum notes',
        metaLabel: formatCountLabel(
          counts.publications.verified,
          counts.publications.draft,
        ),
      },
      {
        id: 'contact',
        code: '08',
        label: 'Contact',
        description: 'Direct email, profiles, and inquiry draft',
        metaLabel: profile.emailIsPlaceholder ? 'Draft email' : 'Direct',
      },
    ];
  }, [profile.emailIsPlaceholder]);

  const focusLabel = useMemo(() => formatFocusLabel(focus), [focus]);

  return (
    <div className="min-h-screen bg-paper pb-14 text-ink lg:pb-0 lg:pl-12">
      <SpineNav
        items={navItems}
        menuOpen={menuOpen}
        onMenuOpenChange={setMenuOpen}
        focus={focus}
        focusLabel={focusLabel}
        onClearFocus={handleClearFocus}
      />

      <main id="main-content">
        <Hero
          content={portfolioContent}
          nodes={portfolioContent.domainNodes ?? []}
          onApplyPageFocus={handleApplyDomainFocus}
        />

        <AboutSection
          about={about}
          nodes={portfolioContent.domainNodes ?? []}
          activeDomain={focus.domain}
          showPlaceholderNotices={notices}
          onFocusDomain={handleApplyDomainFocus}
        />

        <SystemMapSection
          content={portfolioContent}
          focus={focus}
          showPlaceholderNotices={notices}
          onSelectDomain={handleApplyDomainFocus}
          onSelectEdge={handleApplyEdgeFocus}
          onSelectSkill={handleApplySkillFocus}
          onClearFocus={handleClearFocus}
        />

        <ExperienceTimeline
          content={portfolioContent}
          focus={focus}
          showPlaceholderNotices={notices}
          onSelectDomain={handleApplyDomainFocus}
          onSelectSkill={handleApplySkillFocus}
          onClearFocus={handleClearFocus}
        />

        <SkillsMatrix
          content={portfolioContent}
          focus={focus}
          showPlaceholderNotices={notices}
          onSelectSkill={handleApplySkillFocus}
          onClearFocus={handleClearFocus}
        />

        <ProjectExhibition
          content={portfolioContent}
          focus={focus}
          showPlaceholderNotices={notices}
          onOpenCaseStudy={handleOpenCaseStudy}
          onSelectDomain={handleApplyDomainFocus}
          onSelectSkill={handleApplySkillFocus}
          onClearFocus={handleClearFocus}
        />

        <PublicationsSection
          content={portfolioContent}
          focus={focus}
          showPlaceholderNotices={notices}
          onSelectDomain={handleApplyDomainFocus}
        />

        <ContactSection
          profile={profile}
          contact={portfolioContent.contact}
          showPlaceholderNotices={notices}
        />
      </main>

      <Footer
        name={profile.fullName}
        location={profile.location}
        meta={meta}
      />

      <ProjectCaseStudy
        project={selectedProject}
        projects={portfolioContent.projects}
        nodes={portfolioContent.domainNodes ?? []}
        focus={focus}
        showPlaceholderNotices={notices}
        onClose={handleCloseCaseStudy}
        onSelectProject={setSelectedProjectId}
        onSelectDomain={handleApplyDomainFocus}
        onSelectSkill={handleApplySkillFocus}
        restoreFocusRef={caseStudyTriggerRef}
      />
    </div>
  );
}
