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
      id: 'prof-1',
      role: '[Placeholder: Most Recent Software Role]',
      organization: '[Placeholder: Employer or Organization Name]',
      period: '[Placeholder: Start Month Year – Present / End Month Year]',
      location: '[Placeholder: City or Remote]',
      summary:
        '[Placeholder: Two lines summarizing the product or platform you built, system scope, and your engineering ownership.]',
      highlights: [
        '[Placeholder: Key architecture, API, database, or full-stack delivery contribution — add real verified impact only.]',
        '[Placeholder: Key reliability, performance, security, or automation improvement — avoid invented metrics.]',
        '[Placeholder: Cross-functional collaboration or mentoring responsibility.]',
      ],
      isPlaceholder: true,
      domainIds: ['engineering'],
      skillRefs: [],
      marginNote:
        '[Placeholder: Optional scope or system-boundary note once verified role details are provided. Add skillRefs only for confirmed role evidence.]',
    },
    {
      id: 'prof-2',
      role: '[Placeholder: Earlier Engineering Role]',
      organization: '[Placeholder: Employer or Organization Name]',
      period: '[Placeholder: Start Month Year – End Month Year]',
      location: '[Placeholder: City or Remote]',
      summary:
        '[Placeholder: Brief summary of systems maintained or delivered during this role.]',
      highlights: [
        '[Placeholder: Specific C#, ASP.NET MVC / Web API, SQL Server, VBA, or Java / XML deliverable.]',
        '[Placeholder: Production maintenance, integration, or deployment ownership.]',
      ],
      isPlaceholder: true,
      domainIds: ['engineering'],
      skillRefs: [],
      marginNote:
        '[Placeholder: Replace or remove if this entry does not match your real career history. Add skillRefs only for confirmed role evidence.]',
    },
  ],

  teachingExperience: [
    {
      id: 'teach-1',
      role: '[Placeholder: Academic Title — e.g., Assistant Professor / Lecturer / Instructor]',
      organization: '[Placeholder: University, College, or Institution Name]',
      period: '[Placeholder: Start Year – Present / End Year]',
      location: '[Placeholder: City, Country]',
      summary:
        '[Placeholder: Brief overview of student cohorts taught, curriculum design responsibilities, and lab mentorship.]',
      highlights: [
        '[Placeholder: Courses taught — e.g., exact course codes and titles you have delivered.]',
        '[Placeholder: Lab exercises, capstone guidance, or assessment frameworks created.]',
        '[Placeholder: Student mentoring, workshops, or faculty development initiatives.]',
      ],
      isPlaceholder: true,
      domainIds: ['education', 'engineering'],
      skillRefs: ['Computer Science Education'],
      marginNote:
        '[Placeholder: Add real course codes, cohorts, or syllabus focus once confirmed.]',
    },
    {
      id: 'teach-2',
      role: '[Placeholder: Previous Teaching, Workshop, or Training Role]',
      organization: '[Placeholder: Institution or Program Name]',
      period: '[Placeholder: Start Year – End Year]',
      location: '[Placeholder: City or Online]',
      summary:
        '[Placeholder: Short description of the subject area and audience taught. Remove if not needed.]',
      highlights: [
        '[Placeholder: Concrete syllabus module or hands-on project track facilitated.]',
      ],
      isPlaceholder: true,
      domainIds: ['education'],
      skillRefs: ['Computer Science Education'],
      marginNote:
        '[Placeholder: Remove this row if only one teaching entry applies.]',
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
      id: 'proj-software-1',
      code: 'EX.01',
      title: '[Placeholder: Full-Stack Software Project]',
      category: 'Software',
      status: 'Placeholder entry',
      year: '[YYYY]',
      summary:
        '[Placeholder: One-sentence description of the business problem solved and who uses this application.]',
      problemAndApproach:
        '[Placeholder: Concise architecture summary — data model, API layer, authentication boundary, and deployment target.]',
      stack: ['[Placeholder: Verified Project Stack]'],
      liveUrl: undefined,
      repoUrl: undefined,
      isPlaceholder: true,
      domainIds: ['engineering'],
      skillRefs: [],
      marginNote:
        '[Placeholder: Replace with real problem statement, constraints, and verified links.]',
      diagramIsConceptual: true,
      architectureSteps: [
        { id: 'client', label: 'Interface', detail: 'User view & input state', role: 'input' },
        { id: 'api', label: 'API Layer', detail: 'Validation & routing', role: 'process' },
        { id: 'db', label: 'Persistence', detail: 'Relational store', role: 'data' },
      ],
    },
    {
      id: 'proj-ai-1',
      code: 'EX.02',
      title: '[Placeholder: AI Application Project]',
      category: 'AI Apps',
      status: 'Placeholder entry',
      year: '[YYYY]',
      summary:
        '[Placeholder: Real workflow automated or enhanced by an LLM/agent pipeline—describe the concrete input and output.]',
      problemAndApproach:
        '[Placeholder: Guardrails, structured validation, evaluation approach, and failure handling built around the model.]',
      stack: ['[Placeholder: Language / Runtime]', '[Placeholder: AI SDK / Provider]'],
      liveUrl: undefined,
      repoUrl: undefined,
      isPlaceholder: true,
      domainIds: ['ai', 'engineering'],
      skillRefs: [],
      marginNote:
        '[Placeholder: Document real evaluation checks, completed stack, and failure modes once shipped.]',
      diagramIsConceptual: true,
      architectureSteps: [
        { id: 'in', label: 'Input', detail: 'User prompt / context', role: 'input' },
        { id: 'agent', label: 'Workflow', detail: 'Model + tool boundaries', role: 'ai' },
        { id: 'check', label: 'Verify', detail: 'Schema & guardrail check', role: 'process' },
        { id: 'out', label: 'Output', detail: 'Structured result', role: 'output' },
      ],
    },
    {
      id: 'proj-ai-2',
      code: 'EX.03',
      title: '[Placeholder: Automation Tool or Agent Workflow]',
      category: 'AI Apps',
      status: 'Placeholder entry',
      year: '[YYYY]',
      summary:
        '[Placeholder: Describe the recurring engineering, administrative, or educational workflow this tool streamlines.]',
      problemAndApproach:
        '[Placeholder: Integrations, trigger mechanism, idempotency, and observability details.]',
      stack: ['[Placeholder: Runtime]', '[Placeholder: Automation Tool]'],
      liveUrl: undefined,
      repoUrl: undefined,
      isPlaceholder: true,
      domainIds: ['ai', 'education'],
      skillRefs: [],
      marginNote:
        '[Placeholder: Remove or replace with a verified automation build and real skillRefs.]',
      diagramIsConceptual: true,
      architectureSteps: [
        { id: 'trigger', label: 'Trigger', detail: 'Schedule or event', role: 'input' },
        { id: 'pipeline', label: 'Automation', detail: 'Repeatable steps', role: 'ai' },
        { id: 'log', label: 'Result', detail: 'Logged output', role: 'output' },
      ],
    },
    {
      id: 'proj-teaching-1',
      code: 'EX.04',
      title: '[Placeholder: Teaching Resource or Curriculum Lab]',
      category: 'Teaching',
      status: 'Placeholder entry',
      year: '[YYYY]',
      summary:
        '[Placeholder: Interactive lab, starter repository, courseware, or reference guide built for CS students.]',
      problemAndApproach:
        '[Placeholder: Learning objectives, assessment rubric, and how students engage with the material.]',
      stack: ['[Placeholder: Language / Tooling]'],
      liveUrl: undefined,
      repoUrl: undefined,
      isPlaceholder: true,
      domainIds: ['education', 'engineering'],
      skillRefs: ['Computer Science Education'],
      marginNote:
        '[Placeholder: Add exact course link or syllabus repository once available.]',
      diagramIsConceptual: true,
      architectureSteps: [
        { id: 'concept', label: 'Concept', detail: 'First-principles model', role: 'input' },
        { id: 'lab', label: 'Exercise', detail: 'Guided build / debug', role: 'process' },
        { id: 'review', label: 'Feedback', detail: 'Rubric & reflection', role: 'output' },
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
