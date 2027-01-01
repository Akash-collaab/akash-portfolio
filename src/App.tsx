import { useCallback, useMemo, useState } from 'react';
import { portfolioContent, type DomainId, type EdgeId, type FocusState } from './data/portfolio';
import { EMPTY_FOCUS, getAllSkillEntries } from './lib/crossRef';
import { AboutSection } from './components/AboutSection';
import { SystemMapSection } from './components/SystemMapSection';
import { ContactSection } from './components/ContactSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { ProjectsSection } from './components/ProjectsSection';
import { PublicationsSection } from './components/PublicationsSection';
import { SkillsSection } from './components/SkillsSection';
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
    const expVerified = portfolioContent.professionalExperience.filter(
      (e) => !e.isPlaceholder,
    ).length;
    const expDraft = portfolioContent.professionalExperience.length - expVerified;
    const teachVerified = portfolioContent.teachingExperience.filter(
      (e) => !e.isPlaceholder,
    ).length;
    const teachDraft = portfolioContent.teachingExperience.length - teachVerified;
    const projVerified = portfolioContent.projects.filter(
      (p) => !p.isPlaceholder,
    ).length;
    const projDraft = portfolioContent.projects.length - projVerified;
    const pubVerified = portfolioContent.publications.filter(
      (p) => !p.isPlaceholder,
    ).length;
    const pubDraft = portfolioContent.publications.length - pubVerified;
    const confirmedSkills = getAllSkillEntries(portfolioContent).filter(
      (s) => s.verification === 'confirmed',
    ).length;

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
        metaLabel: formatCountLabel(expVerified, expDraft),
      },
      {
        id: 'teaching',
        code: '04',
        label: 'Teaching',
        description: 'Computer science instruction and labs',
        metaLabel: formatCountLabel(teachVerified, teachDraft),
      },
      {
        id: 'skills',
        code: '05',
        label: 'Skills',
        description: 'Confirmed capabilities vs active focus',
        metaLabel: `${confirmedSkills} confirmed`,
      },
      {
        id: 'projects',
        code: '06',
        label: 'Projects',
        description: 'Software, AI exploration, and teaching builds',
        metaLabel: formatCountLabel(projVerified, projDraft),
      },
      {
        id: 'publications',
        code: '07',
        label: 'Publications',
        description: 'Papers, articles, and curriculum notes',
        metaLabel: formatCountLabel(pubVerified, pubDraft),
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

        <ExperienceSection
          id="experience"
          title="Professional Experience"
          description="Software engineering roles and production systems delivered."
          entries={portfolioContent.professionalExperience}
          surface="paper"
          showPlaceholderNotices={notices}
        />

        <ExperienceSection
          id="teaching"
          title="Teaching Experience"
          description="Computer science instruction, curriculum design, and laboratory mentorship."
          entries={portfolioContent.teachingExperience}
          surface="white"
          showPlaceholderNotices={notices}
        />

        <SkillsSection
          groups={portfolioContent.skillGroups}
          showPlaceholderNotices={notices}
        />

        <ProjectsSection
          projects={portfolioContent.projects}
          showPlaceholderNotices={notices}
        />

        <PublicationsSection
          publications={portfolioContent.publications}
          showPlaceholderNotices={notices}
        />

        <ContactSection
          profile={profile}
          contact={portfolioContent.contact}
          showPlaceholderNotices={notices}
        />
      </main>

      <Footer name={profile.fullName} meta={meta} />
    </div>
  );
}
