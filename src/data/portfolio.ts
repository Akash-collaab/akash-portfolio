export type ProjectCategory = 'Software' | 'AI Apps' | 'Teaching';

/* ── Digital Identity 2.0 additive types (backward-compatible) ── */

export type DomainId = 'education' | 'engineering' | 'ai';

export type EdgeId = 'education-engineering' | 'engineering-ai' | 'education-ai';

export type SkillVerification =
  | 'confirmed'
  | 'focus-area'
  | 'confirm-required'
  | 'placeholder';

export interface FocusState {
  domain: DomainId | null;
  edge: EdgeId | null;
  skill: string | null;
}

export interface DomainNode {
  id: DomainId;
  code: 'ED.01' | 'SE.02' | 'AI.03';
  shortLabel: string;
  title: string;
  thesis: string;
  marginNote: string;
  targetSectionId: 'teaching' | 'experience' | 'projects';
  heroSplitLeftPct: number;
  headlineWidth: number;
}

export interface DomainIntersection {
  id: EdgeId;
  code: string;
  label: string;
  domains: [DomainId, DomainId];
  annotation: string;
  targetSectionId: 'teaching' | 'experience' | 'skills' | 'projects';
}

export interface ArchitectureStep {
  id: string;
  label: string;
  detail: string;
  role: 'input' | 'process' | 'data' | 'ai' | 'output';
}

export interface SkillEntry {
  label: string;
  verification: SkillVerification;
  domainIds: DomainId[];
  note?: string;
}

export interface AboutParagraph {
  text: string;
  isPlaceholder: boolean;
}

/* ── Existing v0.1.0 interfaces (preserved; v2 fields are optional) ── */

export interface Discipline {
  id: 'teaching' | 'software' | 'ai';
  title: string;
  summary: string;
  focusAreas: string[];
  sectionHref: string;
  /** @deprecated Kept for Stage 1 backward compatibility; unused by v2 UI. */
  sectionLabel: string;
}

export interface TimelineEntry {
  id: string;
  role: string;
  organization: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  isPlaceholder: boolean;
  /** Additive v2 cross-reference metadata */
  verificationLabel?: 'Verified' | 'Confirm required' | 'Draft';
  domainIds?: DomainId[];
  skillRefs?: string[];
  marginNote?: string;
}

export interface SkillGroup {
  id: string;
  category: string;
  note: string;
  items: string[];
  isPlaceholder?: boolean;
  /** Additive v2 structured entries keeping confirmed vs unconfirmed distinct */
  skillEntries?: SkillEntry[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: ProjectCategory;
  /** @deprecated Kept for Stage 1 backward compatibility; unused by v2 UI. */
  status: string;
  year: string;
  summary: string;
  problemAndApproach: string;
  stack: string[];
  liveUrl?: string;
  repoUrl?: string;
  isPlaceholder: boolean;
  /** Additive v2 exhibition & case-study metadata */
  code?: string;
  stageLabel?: 'Verified' | 'Planned (conceptual)' | 'Draft';
  problem?: string;
  objective?: string;
  implementationNote?: string;
  evidenceNote?: string;
  domainIds?: DomainId[];
  skillRefs?: string[];
  marginNote?: string;
  architectureSteps?: ArchitectureStep[];
  diagramIsConceptual?: boolean;
}

export interface PublicationItem {
  id: string;
  title: string;
  authors: string;
  venue: string;
  year: string;
  type: 'Journal' | 'Conference' | 'Preprint' | 'Curriculum / Notes';
  summary: string;
  doiOrUrl?: string;
  isPlaceholder: boolean;
  /** Additive v2 cross-reference metadata */
  domainIds?: DomainId[];
}

export interface ContactLink {
  id: 'github' | 'linkedin' | 'scholar' | 'orcid';
  label: string;
  handle: string;
  href?: string;
  isPlaceholder: boolean;
}

export interface PortfolioContent {
  meta: {
    /** @deprecated Kept for Stage 1 backward compatibility; unused by v2 UI. */
    siteTitle: string;
    showPlaceholderNotices: boolean;
    lastUpdatedLabel: string;
    defaultHeroDomain: DomainId | null;
  };
  profile: {
    fullName: string;
    shortName: string;
    headline: string;
    /** @deprecated Kept for Stage 1 backward compatibility; unused by v2 UI. */
    roles: string[];
    lead: string;
    /** @deprecated Duplicated in about.backgroundDetails; kept for Stage 1 compat. */
    location: string;
    availability: string;
    email: string;
    emailIsPlaceholder: boolean;
    resumeUrl?: string;
  };
  about: {
    editorialStatement: string;
    paragraphs: string[];
    paragraphEntries?: AboutParagraph[];
    marginNote?: string;
    backgroundDetails: Array<{
      label: string;
      value: string;
      isPlaceholder: boolean;
    }>;
  };
  disciplines: Discipline[];
  domainNodes?: DomainNode[];
  domainIntersections?: DomainIntersection[];
  professionalExperience: TimelineEntry[];
  teachingExperience: TimelineEntry[];
  skillGroups: SkillGroup[];
  projects: ProjectItem[];
  publications: PublicationItem[];
  contact: {
    intro: string;
    responseNote: string;
    links: ContactLink[];
  };
}

/**
 * Single source of truth for all portfolio content.
 *
 * Content integrity rule:
 * - Only verified facts supplied by Akash Gupta are presented as established.
 * - Established technical skills reflect confirmed experience:
 *   C#, ASP.NET MVC / Web API, SQL Server, VBA, React, Java / XML, and Git.
 * - TypeScript, JavaScript, HTML / CSS, and Tailwind CSS remain explicitly
 *   flagged pending proficiency confirmation.
 * - Unverified skills, employers, dates, degrees, metrics, publications, and
 *   project details are never invented.
 */
export const portfolioContent: PortfolioContent = {
  meta: {
    siteTitle: 'Akash Gupta',
    showPlaceholderNotices: true,
    lastUpdatedLabel: 'Draft v2 foundation — awaiting verified personal records & links',
    defaultHeroDomain: null,
  },

  profile: {
    fullName: 'Akash Gupta',
    shortName: 'Akash Gupta',
    headline:
      'Computer Science educator and software developer exploring applied AI.',
    roles: [
      'Computer Science Educator',
      'Software Developer',
      'Applied AI (Active Focus)',
    ],
    lead:
      'I teach foundational computing concepts clearly, build maintainable full-stack web applications, and actively explore AI-assisted tools and automation workflows.',
    location: '[Placeholder: City, Country]',
    availability:
      '[Placeholder: Add current availability for teaching, engineering roles, or advisory]',
    email: 'akash.gupta@example.com',
    emailIsPlaceholder: true,
    // Add a real static PDF path (e.g. '/Akash-Gupta-CV.pdf') once uploaded to /public
    resumeUrl: undefined,
  },

  about: {
    editorialStatement:
      'Software engineering and teaching sharpen each other: explaining a system exposes unnecessary complexity, and shipping real applications keeps classroom fundamentals grounded.',
    paragraphs: [
      'My established technical experience spans C#, ASP.NET MVC / Web API, SQL Server, VBA, React, Java / XML, and Git—grounded in frontend and backend architecture, middleware, REST APIs, CRUD systems, and relational databases.',
      'Alongside teaching Computer Science, I am actively learning and building fluency with AI-assisted development tools, AI agents, and automation workflows—keeping active exploration clearly distinct from demonstrated production expertise.',
      '[Placeholder: Add a concise paragraph summarizing your academic background, years of experience, and the domains or teams you work with best.]',
    ],
    paragraphEntries: [
      {
        text: 'My established technical experience spans C#, ASP.NET MVC / Web API, SQL Server, VBA, React, Java / XML, and Git—grounded in frontend and backend architecture, middleware, REST APIs, CRUD systems, and relational databases.',
        isPlaceholder: false,
      },
      {
        text: 'Alongside teaching Computer Science, I am actively learning and building fluency with AI-assisted development tools, AI agents, and automation workflows—keeping active exploration clearly distinct from demonstrated production expertise.',
        isPlaceholder: false,
      },
      {
        text: '[Placeholder: Add a concise paragraph summarizing your academic background, years of experience, and the domains or teams you work with best.]',
        isPlaceholder: true,
      },
    ],
    marginNote:
      'Replace the third paragraph and metadata fields below with verified records. Existing confirmed skills stay separated from items awaiting proficiency confirmation.',
    backgroundDetails: [
      {
        label: 'Location',
        value: '[Placeholder: City, Country]',
        isPlaceholder: true,
      },
      {
        label: 'Current Role',
        value: '[Placeholder: Primary Title & Institution or Company]',
        isPlaceholder: true,
      },
      {
        label: 'Education',
        value: '[Placeholder: Highest Degree, Specialization, Institution, Year]',
        isPlaceholder: true,
      },
      {
        label: 'Languages Spoken',
        value: '[Placeholder: e.g., English, Hindi]',
        isPlaceholder: true,
      },
    ],
  },

  disciplines: [
    {
      id: 'teaching',
      title: 'Computer Science Education',
      summary:
        'Structured instruction focused on first principles, system reasoning, and practical engineering fundamentals.',
      focusAreas: [
        'Web & Backend Fundamentals',
        'Databases & SQL',
        'Application Architecture',
      ],
      sectionHref: '#teaching',
      sectionLabel: 'Teaching experience',
    },
    {
      id: 'software',
      title: 'Software Engineering',
      summary:
        'End-to-end application development across backend APIs, middleware, relational persistence, and React interfaces.',
      focusAreas: ['C# / ASP.NET MVC & Web API', 'SQL Server', 'React'],
      sectionHref: '#experience',
      sectionLabel: 'Professional experience',
    },
    {
      id: 'ai',
      title: 'Applied AI (Active Focus)',
      summary:
        'Actively learning and exploring AI-assisted development tools, agent workflows, and automation alongside established software fundamentals.',
      focusAreas: [
        'AI-Assisted Tooling',
        'Agent Workflows (exploring)',
        'Automation (exploring)',
      ],
      sectionHref: '#projects',
      sectionLabel: 'Selected projects',
    },
  ],

  domainNodes: [
    {
      id: 'education',
      code: 'ED.01',
      shortLabel: 'Education',
      title: 'Computer Science Education',
      thesis:
        'Teaching fundamentals clearly forces every concept—from CRUD and middleware to REST boundaries and SQL—to justify its complexity.',
      marginNote:
        'Linked counts reflect entries currently populated in portfolio.ts; add verified course records under Teaching Experience.',
      targetSectionId: 'teaching',
      heroSplitLeftPct: 46,
      headlineWidth: 96,
    },
    {
      id: 'engineering',
      code: 'SE.02',
      shortLabel: 'Engineering',
      title: 'Software Engineering',
      thesis:
        'Production application development across C#, ASP.NET MVC / Web API, SQL Server, VBA, Java / XML, React, and Git.',
      marginNote:
        'Only confirmed technical experience is marked established; confirm proficiency separately for web language additions.',
      targetSectionId: 'experience',
      heroSplitLeftPct: 58,
      headlineWidth: 118,
    },
    {
      id: 'ai',
      code: 'AI.03',
      shortLabel: 'Applied AI',
      title: 'Applied AI (Active Focus)',
      thesis:
        'Actively exploring AI-assisted development tools, agent workflows, and automation—kept distinct from demonstrated production engineering until completed projects are published.',
      marginNote:
        'No AI project is marked verified yet. Add completed builds, tools, and evaluation evidence before moving items to confirmed experience.',
      targetSectionId: 'projects',
      heroSplitLeftPct: 52,
      headlineWidth: 84,
    },
  ],

  domainIntersections: [
    {
      id: 'education-engineering',
      code: 'ED × SE',
      label: 'Grounded Pedagogy',
      domains: ['education', 'engineering'],
      annotation:
        'Connecting academic computer science concepts directly to real full-stack architecture, APIs, and database work.',
      targetSectionId: 'skills',
    },
    {
      id: 'engineering-ai',
      code: 'SE × AI',
      label: 'Disciplined AI Systems',
      domains: ['engineering', 'ai'],
      annotation:
        'Framing AI agents and automation inside predictable application layers, boundaries, and verification workflows.',
      targetSectionId: 'projects',
    },
    {
      id: 'education-ai',
      code: 'ED × AI',
      label: 'AI-Era CS Practice',
      domains: ['education', 'ai'],
      annotation:
        'Developing teaching resources and engineering workflows for learning and shipping with modern AI tools responsibly.',
      targetSectionId: 'teaching',
    },
  ],

  professionalExperience: [
    {
      id: 'prof-softtact',
      role: '[Placeholder: Confirm exact job title]',
      organization: 'Softtact',
      period: 'Approx. Jun 2025 – Jul 2025 (confirm exact dates)',
      location: '[Placeholder: City or Remote]',
      summary:
        '[Placeholder: Add confirmed summary of responsibilities and engineering work at Softtact.]',
      highlights: [],
      isPlaceholder: true,
      verificationLabel: 'Confirm required',
      domainIds: ['engineering'],
      skillRefs: [],
      marginNote:
        '[Placeholder: Confirm exact title, employment dates, technologies used, and verified deliverables before promoting from draft.]',
    },
    {
      id: 'prof-equitec',
      role: '[Placeholder: Confirm exact job title]',
      organization: 'Equitec, Kurla',
      period: 'Approx. Dec 2024 – Mar 2025 (confirm exact dates)',
      location: 'Kurla',
      summary:
        '[Placeholder: Add confirmed summary of responsibilities and engineering work at Equitec, Kurla.]',
      highlights: [],
      isPlaceholder: true,
      verificationLabel: 'Confirm required',
      domainIds: ['engineering'],
      skillRefs: [],
      marginNote:
        '[Placeholder: Confirm exact title, employment dates, technologies used, and verified deliverables before promoting from draft.]',
    },
  ],

  teachingExperience: [
    {
      id: 'teach-thakur',
      role: 'Assistant Professor',
      organization: 'Thakur College of Science & Commerce',
      period: '13 June 2026 – Present',
      location: 'Full-time',
      summary:
        'Full-time Assistant Professor at Thakur College of Science & Commerce.',
      highlights: [],
      isPlaceholder: false,
      verificationLabel: 'Verified',
      domainIds: ['education'],
      skillRefs: ['Computer Science Education'],
      marginNote:
        'Verified full-time appointment (start date: 13 June 2026). Add exact subjects, labs, and curriculum responsibilities once finalized.',
    },
    {
      id: 'teach-earlier',
      role: '[Placeholder: Confirm earlier teaching role / title]',
      organization: '[Placeholder: Institution or Program Name]',
      period: '[Placeholder: Confirm start & end dates]',
      location: '[Placeholder: City or Online]',
      summary:
        '[Placeholder: Incomplete earlier teaching record—add verified institution, title, dates, and scope, or remove if not applicable.]',
      highlights: [],
      isPlaceholder: true,
      verificationLabel: 'Draft',
      domainIds: ['education'],
      skillRefs: [],
      marginNote:
        '[Placeholder: Kept separate from verified appointments until institution, title, and dates are confirmed.]',
    },
  ],

  skillGroups: [
    {
      id: 'confirmed-engineering',
      category: 'Established Technical Experience',
      note: 'Skills directly supported by existing professional history.',
      items: [
        'C#',
        'ASP.NET MVC / Web API',
        'SQL Server',
        'VBA',
        'React',
        'Java / XML',
        'Git',
      ],
      skillEntries: [
        {
          label: 'C#',
          verification: 'confirmed',
          domainIds: ['engineering'],
        },
        {
          label: 'ASP.NET MVC / Web API',
          verification: 'confirmed',
          domainIds: ['engineering'],
        },
        {
          label: 'SQL Server',
          verification: 'confirmed',
          domainIds: ['engineering', 'education'],
        },
        {
          label: 'VBA',
          verification: 'confirmed',
          domainIds: ['engineering'],
        },
        {
          label: 'React',
          verification: 'confirmed',
          domainIds: ['engineering'],
        },
        {
          label: 'Java / XML',
          verification: 'confirmed',
          domainIds: ['engineering', 'education'],
        },
        {
          label: 'Git',
          verification: 'confirmed',
          domainIds: ['engineering'],
        },
      ],
    },
    {
      id: 'web-fundamentals-confirm',
      category: 'Web Stack (Confirmation Pending)',
      note: 'Held pending explicit proficiency confirmation before publishing as established skills.',
      items: [
        '[Placeholder: TypeScript — confirm proficiency]',
        '[Placeholder: JavaScript — confirm proficiency]',
        '[Placeholder: HTML / CSS — confirm proficiency]',
        '[Placeholder: Tailwind CSS — confirm proficiency]',
      ],
      isPlaceholder: true,
      skillEntries: [
        {
          label: 'TypeScript',
          verification: 'confirm-required',
          domainIds: ['engineering'],
          note: 'Confirm production proficiency before removing draft flag.',
        },
        {
          label: 'JavaScript',
          verification: 'confirm-required',
          domainIds: ['engineering'],
          note: 'Confirm production proficiency before removing draft flag.',
        },
        {
          label: 'HTML / CSS',
          verification: 'confirm-required',
          domainIds: ['engineering', 'education'],
          note: 'Confirm production proficiency before removing draft flag.',
        },
        {
          label: 'Tailwind CSS',
          verification: 'confirm-required',
          domainIds: ['engineering'],
          note: 'Used in this portfolio; confirm whether to list as an established skill.',
        },
      ],
    },
    {
      id: 'ai-automation',
      category: 'AI Tools & Active Focus',
      note: 'Genuine AI tool usage and active learning areas—kept distinct from demonstrated production AI engineering until completed work is added.',
      items: [
        'AI-Assisted Development Tools (active usage)',
        '[Placeholder: AI Agents — learning / awaiting completed project]',
        '[Placeholder: Automation Engineering — learning / awaiting completed project]',
        '[Placeholder: Specific LLM / Agent SDKs]',
      ],
      isPlaceholder: true,
      skillEntries: [
        {
          label: 'AI-Assisted Development Tools',
          verification: 'focus-area',
          domainIds: ['ai', 'engineering'],
          note: 'Tool usage & active workflow focus, not claimed as a shipped AI engineering specialty.',
        },
        {
          label: 'AI Agents',
          verification: 'focus-area',
          domainIds: ['ai'],
          note: 'Learning interest; promote to confirmed only with completed project evidence.',
        },
        {
          label: 'Automation Engineering',
          verification: 'focus-area',
          domainIds: ['ai', 'engineering'],
          note: 'Learning interest; promote to confirmed only with completed project evidence.',
        },
        {
          label: '[Placeholder: Specific LLM / Agent SDKs]',
          verification: 'placeholder',
          domainIds: ['ai'],
        },
      ],
    },
    {
      id: 'pedagogy',
      category: 'Computer Science Education',
      note: 'Add verified courses taught and certifications once confirmed.',
      items: [
        'Computer Science Education',
        '[Placeholder: Specific Courses / Certifications]',
      ],
      isPlaceholder: true,
      skillEntries: [
        {
          label: 'Computer Science Education',
          verification: 'confirmed',
          domainIds: ['education'],
        },
        {
          label: '[Placeholder: Specific Courses / Certifications]',
          verification: 'placeholder',
          domainIds: ['education'],
        },
      ],
    },
  ],

  projects: [
    {
      id: 'proj-studyshelf',
      code: 'EX.01',
      title: 'StudyShelf',
      category: 'Software',
      status: 'Planned (conceptual)',
      stageLabel: 'Planned (conceptual)',
      year: '[Planned]',
      summary:
        '[Placeholder: Planned project concept — add verified scope, target users, and concrete workflow once design and build start.]',
      problem:
        '[Placeholder: Define the specific learning or study-resource organization problem StudyShelf aims to address.]',
      objective:
        '[Placeholder: Specify measurable MVP objective once requirements are approved—no unverified goals claimed.]',
      problemAndApproach:
        'Conceptual blueprint only—implementation, data schema, and deployment target have not been built or verified yet.',
      implementationNote:
        '[Placeholder: Record actual milestones, architecture decisions, and key trade-offs once built.]',
      evidenceNote:
        'Planned / unbuilt concept. No repository, deployment URL, screenshots, or completed engineering evidence exist yet.',
      stack: ['[Placeholder: Confirmed Stack TBD]'],
      liveUrl: undefined,
      repoUrl: undefined,
      isPlaceholder: true,
      domainIds: ['education', 'engineering'],
      skillRefs: [],
      marginNote:
        '[Placeholder: Keep marked Planned (conceptual) until real code and verified test results exist.]',
      diagramIsConceptual: true,
      architectureSteps: [
        {
          id: 'ss-input',
          label: 'Content',
          detail: 'Conceptual study-material ingestion (unbuilt).',
          role: 'input',
        },
        {
          id: 'ss-data',
          label: 'Shelf Model',
          detail: 'Planned structured organization layer (unbuilt).',
          role: 'data',
        },
        {
          id: 'ss-api',
          label: 'Service API',
          detail: 'Planned backend boundary & validation (unbuilt).',
          role: 'process',
        },
        {
          id: 'ss-out',
          label: 'Reader View',
          detail: 'Planned learner access interface (unbuilt).',
          role: 'output',
        },
      ],
    },
    {
      id: 'proj-ai-lead-agent',
      code: 'EX.02',
      title: 'AI Lead Qualification Agent',
      category: 'AI Apps',
      status: 'Planned (conceptual)',
      stageLabel: 'Planned (conceptual)',
      year: '[Planned]',
      summary:
        '[Placeholder: Planned AI workflow concept — not yet built or deployed; add verified scope, inputs, and evaluation once completed.]',
      problem:
        '[Placeholder: Define the exact inbound lead-triage problem and constraints this planned workflow will address.]',
      objective:
        '[Placeholder: Define clear qualification criteria and human-review boundaries once scoped.]',
      problemAndApproach:
        'Conceptual agent blueprint only—no LLM provider, SDK, evaluation harness, or production deployment is verified yet.',
      implementationNote:
        '[Placeholder: Document actual agent flow, structured output validation, guardrails, and failure handling once built.]',
      evidenceNote:
        'Planned / unbuilt concept. Does not count as confirmed commercial AI engineering experience.',
      stack: ['[Placeholder: AI Runtime / SDK TBD]'],
      liveUrl: undefined,
      repoUrl: undefined,
      isPlaceholder: true,
      domainIds: ['ai', 'engineering'],
      skillRefs: [],
      marginNote:
        '[Placeholder: Promote from conceptual only after real implementation, testing, and reviewable evidence exist.]',
      diagramIsConceptual: true,
      architectureSteps: [
        {
          id: 'la-in',
          label: 'Inquiry',
          detail: 'Conceptual inbound lead payload (unbuilt).',
          role: 'input',
        },
        {
          id: 'la-agent',
          label: 'Agent Step',
          detail: 'Planned model + structured extraction (unbuilt).',
          role: 'ai',
        },
        {
          id: 'la-check',
          label: 'Validation',
          detail: 'Planned schema & boundary checks (unbuilt).',
          role: 'process',
        },
        {
          id: 'la-out',
          label: 'Triage Output',
          detail: 'Planned human-reviewed summary (unbuilt).',
          role: 'output',
        },
      ],
    },
    {
      id: 'proj-software-slot',
      code: 'EX.03',
      title: '[Placeholder: Completed Software or Automation Project]',
      category: 'Software',
      status: 'Draft slot',
      stageLabel: 'Draft',
      year: '[YYYY]',
      summary:
        '[Placeholder: Reserve for a real, verified engineering deliverable with confirmed stack and outcomes.]',
      problem:
        '[Placeholder: Real problem context once project is supplied.]',
      objective:
        '[Placeholder: Clear project objective once project is supplied.]',
      problemAndApproach:
        '[Placeholder: Concise architecture summary — data model, API layer, authentication boundary, and deployment target.]',
      implementationNote:
        '[Placeholder: Key implementation notes and constraints.]',
      evidenceNote:
        'Draft slot awaiting verified project details, links, or screenshots.',
      stack: ['[Placeholder: Verified Project Stack]'],
      liveUrl: undefined,
      repoUrl: undefined,
      isPlaceholder: true,
      domainIds: ['engineering'],
      skillRefs: [],
      marginNote:
        '[Placeholder: Replace with verified work or remove before publishing.]',
      diagramIsConceptual: true,
      architectureSteps: [
        { id: 'sw-in', label: 'Interface', detail: 'User view & input state (draft).', role: 'input' },
        { id: 'sw-api', label: 'API Layer', detail: 'Validation & routing (draft).', role: 'process' },
        { id: 'sw-db', label: 'Persistence', detail: 'Relational store (draft).', role: 'data' },
      ],
    },
    {
      id: 'proj-teaching-1',
      code: 'EX.04',
      title: '[Placeholder: Teaching Resource or Curriculum Lab]',
      category: 'Teaching',
      status: 'Draft slot',
      stageLabel: 'Draft',
      year: '[YYYY]',
      summary:
        '[Placeholder: Interactive lab, starter repository, courseware, or reference guide built for CS students.]',
      problem:
        '[Placeholder: Learning gap or concept difficulty targeted by this resource.]',
      objective:
        '[Placeholder: Specific learning outcome students should demonstrate.]',
      problemAndApproach:
        '[Placeholder: Learning objectives, assessment rubric, and how students engage with the material.]',
      implementationNote:
        '[Placeholder: Delivery format, repository link, or classroom iteration notes.]',
      evidenceNote:
        'Draft slot awaiting verified courseware, lab repository, or classroom artifact.',
      stack: ['[Placeholder: Language / Tooling]'],
      liveUrl: undefined,
      repoUrl: undefined,
      isPlaceholder: true,
      domainIds: ['education'],
      skillRefs: ['Computer Science Education'],
      marginNote:
        '[Placeholder: Add exact course link or syllabus repository once available.]',
      diagramIsConceptual: true,
      architectureSteps: [
        { id: 'tr-concept', label: 'Concept', detail: 'First-principles model (draft).', role: 'input' },
        { id: 'tr-lab', label: 'Exercise', detail: 'Guided build / debug (draft).', role: 'process' },
        { id: 'tr-review', label: 'Feedback', detail: 'Rubric & reflection (draft).', role: 'output' },
      ],
    },
  ],

  publications: [
    {
      id: 'pub-1',
      title: '[Placeholder: Exact Title of Journal Article or Conference Paper]',
      authors: 'Akash Gupta, [Placeholder: Co-author Names if applicable]',
      venue: '[Placeholder: Journal, Conference, or Publisher Name]',
      year: '[YYYY]',
      type: 'Journal',
      summary:
        '[Placeholder: One or two concise sentences describing the research question or contribution. Delete this row if you have no peer-reviewed paper yet.]',
      doiOrUrl: undefined,
      isPlaceholder: true,
      domainIds: ['education'],
    },
    {
      id: 'pub-2',
      title:
        '[Placeholder: Technical Article, Conference Paper, or Teaching Monograph]',
      authors: 'Akash Gupta',
      venue: '[Placeholder: Publication Venue or Platform]',
      year: '[YYYY]',
      type: 'Curriculum / Notes',
      summary:
        '[Placeholder: Brief note on topic and audience. Replace with verified publication details and DOI/URL.]',
      doiOrUrl: undefined,
      isPlaceholder: true,
      domainIds: ['education', 'engineering'],
    },
  ],

  contact: {
    intro:
      'Open to conversations on Computer Science teaching collaborations, software engineering, and practical AI application development.',
    responseNote:
      'The message composer below prepares a pre-filled email draft in your mail client—no data is sent to a backend server.',
    links: [
      {
        id: 'github',
        label: 'GitHub',
        handle: '[Placeholder: github.com/your-handle]',
        href: undefined,
        isPlaceholder: true,
      },
      {
        id: 'linkedin',
        label: 'LinkedIn',
        handle: '[Placeholder: linkedin.com/in/your-profile]',
        href: undefined,
        isPlaceholder: true,
      },
      {
        id: 'scholar',
        label: 'Google Scholar',
        handle: '[Placeholder: Add profile URL if applicable]',
        href: undefined,
        isPlaceholder: true,
      },
      {
        id: 'orcid',
        label: 'ORCID',
        handle: '[Placeholder: Add ORCID iD if applicable]',
        href: undefined,
        isPlaceholder: true,
      },
    ],
  },
};
