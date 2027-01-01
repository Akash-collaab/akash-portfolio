import type {
  DomainId,
  EdgeId,
  FocusState,
  PortfolioContent,
  ProjectItem,
  PublicationItem,
  SkillEntry,
  TimelineEntry,
} from '../data/portfolio';

export interface CountBreakdown {
  /** Verified, non-placeholder records only. */
  verified: number;
  /** Draft or placeholder records kept separate from confirmed evidence. */
  draft: number;
}

export interface SkillCountBreakdown {
  confirmed: number;
  focusArea: number;
  confirmRequired: number;
  placeholder: number;
}

export interface DomainCounts {
  domainId: DomainId;
  skills: SkillCountBreakdown;
  experience: CountBreakdown;
  teaching: CountBreakdown;
  projects: CountBreakdown;
  publications: CountBreakdown;
}

export interface IntersectionCounts {
  edgeId: EdgeId;
  skills: SkillCountBreakdown;
  experience: CountBreakdown;
  teaching: CountBreakdown;
  projects: CountBreakdown;
}

export interface SkillUsage {
  skill: string;
  experience: CountBreakdown;
  teaching: CountBreakdown;
  projects: CountBreakdown;
  verifiedTotal: number;
  draftTotal: number;
}

export interface SectionCounts {
  experience: CountBreakdown;
  teaching: CountBreakdown;
  projects: CountBreakdown;
  publications: CountBreakdown;
  skills: SkillCountBreakdown;
}

export const EMPTY_FOCUS: FocusState = {
  domain: null,
  edge: null,
  skill: null,
};

export function hasActiveFocus(focus: FocusState): boolean {
  return focus.domain !== null || focus.edge !== null || focus.skill !== null;
}

function getEdgeDomains(
  content: PortfolioContent,
  edgeId: EdgeId,
): [DomainId, DomainId] | null {
  const match = content.domainIntersections?.find((item) => item.id === edgeId);
  return match ? match.domains : null;
}

function normalizeToken(value: string): string {
  return value.trim().toLowerCase();
}

function splitVerifiedDraft<T extends { isPlaceholder: boolean }>(
  items: T[],
): CountBreakdown {
  let verified = 0;
  let draft = 0;
  for (const item of items) {
    if (item.isPlaceholder) {
      draft += 1;
    } else {
      verified += 1;
    }
  }
  return { verified, draft };
}

function tallySkills(entries: SkillEntry[]): SkillCountBreakdown {
  const counts: SkillCountBreakdown = {
    confirmed: 0,
    focusArea: 0,
    confirmRequired: 0,
    placeholder: 0,
  };
  for (const entry of entries) {
    if (entry.verification === 'confirmed') counts.confirmed += 1;
    else if (entry.verification === 'focus-area') counts.focusArea += 1;
    else if (entry.verification === 'confirm-required') counts.confirmRequired += 1;
    else counts.placeholder += 1;
  }
  return counts;
}

export function entryMatchesFocus(
  entry: TimelineEntry,
  focus: FocusState,
  content: PortfolioContent,
  trackDomain: DomainId,
  options?: { verifiedOnly?: boolean },
): boolean {
  if (options?.verifiedOnly && entry.isPlaceholder) return false;
  if (!hasActiveFocus(focus)) return true;

  const entryDomains = entry.domainIds ?? [trackDomain];
  const entrySkills = (entry.skillRefs ?? []).map(normalizeToken);

  if (focus.skill) {
    return entrySkills.includes(normalizeToken(focus.skill));
  }
  if (focus.edge) {
    const pair = getEdgeDomains(content, focus.edge);
    if (!pair) return false;
    return entryDomains.includes(pair[0]) && entryDomains.includes(pair[1]);
  }
  if (focus.domain) {
    return entryDomains.includes(focus.domain);
  }
  return true;
}

export function projectMatchesFocus(
  project: ProjectItem,
  focus: FocusState,
  content: PortfolioContent,
  options?: { verifiedOnly?: boolean },
): boolean {
  if (options?.verifiedOnly && project.isPlaceholder) return false;
  if (!hasActiveFocus(focus)) return true;

  const projectDomains = project.domainIds ?? [];
  const projectSkills = [
    ...(project.skillRefs ?? []),
    ...(project.isPlaceholder ? [] : project.stack),
  ].map(normalizeToken);

  if (focus.skill) {
    return projectSkills.includes(normalizeToken(focus.skill));
  }
  if (focus.edge) {
    const pair = getEdgeDomains(content, focus.edge);
    if (!pair) return false;
    return projectDomains.includes(pair[0]) && projectDomains.includes(pair[1]);
  }
  if (focus.domain) {
    return projectDomains.includes(focus.domain);
  }
  return true;
}

export function publicationMatchesFocus(
  publication: PublicationItem,
  focus: FocusState,
  content: PortfolioContent,
  options?: { verifiedOnly?: boolean },
): boolean {
  if (options?.verifiedOnly && publication.isPlaceholder) return false;
  if (!hasActiveFocus(focus)) return true;

  const pubDomains = publication.domainIds ?? [];
  if (focus.skill) return false;
  if (focus.edge) {
    const pair = getEdgeDomains(content, focus.edge);
    if (!pair) return false;
    return pubDomains.includes(pair[0]) && pubDomains.includes(pair[1]);
  }
  if (focus.domain) {
    return pubDomains.includes(focus.domain);
  }
  return true;
}

export function skillEntryMatchesFocus(
  skill: SkillEntry,
  focus: FocusState,
  content: PortfolioContent,
): boolean {
  if (!hasActiveFocus(focus)) return true;

  if (focus.skill) {
    return normalizeToken(skill.label) === normalizeToken(focus.skill);
  }
  if (focus.edge) {
    const pair = getEdgeDomains(content, focus.edge);
    if (!pair) return false;
    return (
      skill.domainIds.includes(pair[0]) && skill.domainIds.includes(pair[1])
    );
  }
  if (focus.domain) {
    return skill.domainIds.includes(focus.domain);
  }
  return true;
}

export function getAllSkillEntries(content: PortfolioContent): SkillEntry[] {
  return content.skillGroups.flatMap((group) => group.skillEntries ?? []);
}

export function getDomainCounts(
  content: PortfolioContent,
  domainId: DomainId,
): DomainCounts {
  const focus: FocusState = { domain: domainId, edge: null, skill: null };
  const matchingSkills = getAllSkillEntries(content).filter((skill) =>
    skill.domainIds.includes(domainId),
  );

  return {
    domainId,
    skills: tallySkills(matchingSkills),
    experience: splitVerifiedDraft(
      content.professionalExperience.filter((entry) =>
        entryMatchesFocus(entry, focus, content, 'engineering'),
      ),
    ),
    teaching: splitVerifiedDraft(
      content.teachingExperience.filter((entry) =>
        entryMatchesFocus(entry, focus, content, 'education'),
      ),
    ),
    projects: splitVerifiedDraft(
      content.projects.filter((project) =>
        projectMatchesFocus(project, focus, content),
      ),
    ),
    publications: splitVerifiedDraft(
      content.publications.filter((publication) =>
        publicationMatchesFocus(publication, focus, content),
      ),
    ),
  };
}

export function getIntersectionCounts(
  content: PortfolioContent,
  edgeId: EdgeId,
): IntersectionCounts {
  const focus: FocusState = { domain: null, edge: edgeId, skill: null };
  const matchingSkills = getAllSkillEntries(content).filter((skill) =>
    skillEntryMatchesFocus(skill, focus, content),
  );

  return {
    edgeId,
    skills: tallySkills(matchingSkills),
    experience: splitVerifiedDraft(
      content.professionalExperience.filter((entry) =>
        entryMatchesFocus(entry, focus, content, 'engineering'),
      ),
    ),
    teaching: splitVerifiedDraft(
      content.teachingExperience.filter((entry) =>
        entryMatchesFocus(entry, focus, content, 'education'),
      ),
    ),
    projects: splitVerifiedDraft(
      content.projects.filter((project) =>
        projectMatchesFocus(project, focus, content),
      ),
    ),
  };
}

export function getSkillUsage(
  content: PortfolioContent,
  skillLabel: string,
): SkillUsage {
  const focus: FocusState = { domain: null, edge: null, skill: skillLabel };
  const experience = splitVerifiedDraft(
    content.professionalExperience.filter((entry) =>
      entryMatchesFocus(entry, focus, content, 'engineering'),
    ),
  );
  const teaching = splitVerifiedDraft(
    content.teachingExperience.filter((entry) =>
      entryMatchesFocus(entry, focus, content, 'education'),
    ),
  );
  const projects = splitVerifiedDraft(
    content.projects.filter((project) =>
      projectMatchesFocus(project, focus, content),
    ),
  );

  return {
    skill: skillLabel,
    experience,
    teaching,
    projects,
    verifiedTotal: experience.verified + teaching.verified + projects.verified,
    draftTotal: experience.draft + teaching.draft + projects.draft,
  };
}

export function getSectionCounts(content: PortfolioContent): SectionCounts {
  return {
    experience: splitVerifiedDraft(content.professionalExperience),
    teaching: splitVerifiedDraft(content.teachingExperience),
    projects: splitVerifiedDraft(content.projects),
    publications: splitVerifiedDraft(content.publications),
    skills: tallySkills(getAllSkillEntries(content)),
  };
}
