export type ProjectCategory = 'Software' | 'AI Apps' | 'Teaching';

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

export interface Discipline {
  id: 'teaching' | 'software' | 'ai';
  title: string;
  summary: string;
  focusAreas: string[];
  sectionHref: string;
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
  skillEntries?: SkillEntry[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: ProjectCategory;
  status: string;
  year: string;
  summary: string;
  problemAndApproach: string;
  stack: string[];
  liveUrl?: string;
  repoUrl?: string;
  isPlaceholder: boolean;
  code?: string;
  stageLabel?: 'Verified' | 'Planned / Concept' | 'Draft';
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
  type: 'Journal' | 'Conference' | 'Research Paper' | 'Preprint' | 'Curriculum / Notes';
  summary: string;
  doiOrUrl?: string;
  isPlaceholder: boolean;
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
    siteTitle: string;
    showPlaceholderNotices: boolean;
    lastUpdatedLabel: string;
    defaultHeroDomain: DomainId | null;
  };
  profile: {
    fullName: string;
    shortName: string;
    headline: string;
    roles: string[];
    lead: string;
    location: string;
    availability: string;
    email: string;
    phone?: string;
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
 * Single source of truth for Akash Gupta's portfolio.
 *
 * Verified resume facts only:
 * - Zero placeholder strings or fabricated claims.
 * - AI-assisted tools, AI agents, and automation remain clearly separated as
 *   active focus / exploration rather than commercial AI production claims.
 * - StudyShelf and AI Lead Qualification Agent remain marked "Planned / Concept".
 */
export const portfolioContent: PortfolioContent = {
  meta: {
    siteTitle: 'Akash Gupta',
    showPlaceholderNotices: false,
    lastUpdatedLabel: 'Updated from Akash Gupta resume',
    defaultHeroDomain: null,
  },

  profile: {
    fullName: 'Akash Gupta',
    shortName: 'Akash Gupta',
    headline:
      'Computer Science educator and software developer exploring applied AI.',
    roles: [
      'Assistant Professor',
      'Software Developer',
      'Applied AI (Active Focus)',
    ],
    lead:
      'I teach Computer Science across undergraduate, postgraduate, and junior-college cohorts, engineer full-stack and database applications, and actively explore AI-assisted tools and automation workflows.',
    location: 'Mumbai, Maharashtra, India',
    availability:
      'Open to academic collaborations, full-stack software engineering, and technical conversations.',
    email: 'akashgupta84957@gmail.com',
    phone: '+91 8369311306',
    emailIsPlaceholder: false,
    resumeUrl: undefined,
  },

  about: {
    editorialStatement:
      'Software engineering and teaching sharpen each other: explaining a system exposes unnecessary complexity, and shipping real applications keeps classroom fundamentals grounded.',
    paragraphs: [
      'My technical experience spans C#, ASP.NET MVC / Web API, ASP.NET Core, Dapper, SQL Server, React.js, Node.js, Express.js, MySQL, MongoDB, Java / XML, JSP, Android SDK, VBA, and Git—grounded in full-stack architecture, middleware, REST APIs, and relational and document databases.',
      'Alongside teaching Computer Science, I am actively learning and building fluency with AI-assisted development tools, AI agents, and automation workflows—keeping hands-on exploration distinct from commercial AI engineering claims.',
      'M.Sc. in Computer Science from Thakur College of Science & Commerce (2024–2026; B.Sc. CS 2022–2024), bridging undergraduate, postgraduate, and junior-college CS instruction with full-stack and database engineering.',
    ],
    paragraphEntries: [
      {
        text: 'My technical experience spans C#, ASP.NET MVC / Web API, ASP.NET Core, Dapper, SQL Server, React.js, Node.js, Express.js, MySQL, MongoDB, Java / XML, JSP, Android SDK, VBA, and Git—grounded in full-stack architecture, middleware, REST APIs, and relational and document databases.',
        isPlaceholder: false,
      },
      {
        text: 'Alongside teaching Computer Science, I am actively learning and building fluency with AI-assisted development tools, AI agents, and automation workflows—keeping hands-on exploration distinct from commercial AI engineering claims.',
        isPlaceholder: false,
      },
      {
        text: 'M.Sc. in Computer Science from Thakur College of Science & Commerce (2024–2026; B.Sc. CS 2022–2024), bridging undergraduate, postgraduate, and junior-college CS instruction with full-stack and database engineering.',
        isPlaceholder: false,
      },
    ],
    marginNote:
      'Working across undergraduate, postgraduate, and junior-college cohorts alongside engineering teams and technical collaborators.',
    backgroundDetails: [
      {
        label: 'Location',
        value: 'Mumbai, Maharashtra, India',
        isPlaceholder: false,
      },
      {
        label: 'Current Appointment',
        value: 'Assistant Professor, Thakur College of Science & Commerce',
        isPlaceholder: false,
      },
      {
        label: 'Education',
        value:
          'M.Sc. Computer Science (2024–2026) / B.Sc. CS (2022–2024), Thakur College of Science & Commerce',
        isPlaceholder: false,
      },
      {
        label: 'Audiences',
        value:
          'UG, PG & junior-college students, engineering teams, and collaborators',
        isPlaceholder: false,
      },
    ],
  },

  disciplines: [
    {
      id: 'teaching',
      title: 'Computer Science Education',
      summary:
        'Teaching .NET Technologies, Deep Learning, Communication English, and junior-college CS across theory and lab cohorts.',
      focusAreas: [
        '.NET Technologies',
        'Deep Learning (M.Sc.)',
        'FYJC / SYJC CS',
      ],
      sectionHref: '#teaching',
      sectionLabel: 'Teaching experience',
    },
    {
      id: 'software',
      title: 'Software Engineering',
      summary:
        'Full-stack, API, Office add-in, and Android application delivery across .NET, MERN, Java/JSP, and SQL/NoSQL stacks.',
      focusAreas: ['ASP.NET MVC / Core', 'SQL Server / Dapper', 'React.js / Node.js'],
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
        'Assistant Professor at Thakur College of Science & Commerce delivering .NET Technologies, Deep Learning, Communication English, and foundational CS instruction across cohorts.',
      marginNote:
        'Combines full-time appointment with prior visiting and part-time lectureships across FYJC, SYJC, UG, and PG classrooms.',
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
        'Hands-on software delivery across C#, ASP.NET MVC / Web API, ASP.NET Core, Dapper, SQL Server, React.js, Node.js, Express.js, Java / JSP, MySQL, MongoDB, Android SDK, and VBA.',
      marginNote:
        'Counts trace directly to verified engineering roles and resume-backed projects.',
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
        'Actively exploring AI-assisted development tools, agent workflows, and automation—kept distinct from commercial AI engineering claims until completed builds ship.',
      marginNote:
        'AI Lead Qualification Agent remains strictly a Planned / Concept exhibit.',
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
        'Connecting academic computer science concepts directly to real full-stack architecture, REST APIs, and database work.',
      targetSectionId: 'skills',
    },
    {
      id: 'engineering-ai',
      code: 'SE × AI',
      label: 'Disciplined AI Exploration',
      domains: ['engineering', 'ai'],
      annotation:
        'Exploring AI agents and automation inside predictable application layers, boundaries, and verification workflows.',
      targetSectionId: 'projects',
    },
    {
      id: 'education-ai',
      code: 'ED × AI',
      label: 'AI-Era CS Practice',
      domains: ['education', 'ai'],
      annotation:
        'Studying how modern AI-assisted tooling supports teaching, labs, and structured engineering judgment responsibly.',
      targetSectionId: 'teaching',
    },
  ],

  professionalExperience: [
    {
      id: 'prof-softtact',
      role: 'Software Developer',
      organization: 'Softtact',
      period: 'May 2025 – Jul 2025',
      location: 'Mumbai',
      summary:
        'Contributed across full-stack web applications, REST APIs, relational data persistence, and Android Java call-logging development.',
      highlights: [
        'Developed web application features using ASP.NET MVC, SQL Server, React.js, and REST APIs.',
        'Worked on Android Java call-logging functionality.',
      ],
      isPlaceholder: false,
      verificationLabel: 'Verified',
      domainIds: ['engineering'],
      skillRefs: [
        'ASP.NET MVC / Web API',
        'SQL Server',
        'React.js',
        'REST APIs',
        'Java / XML',
        'Android SDK',
      ],
      marginNote: 'Resume dates: May 2025 – Jul 2025.',
    },
    {
      id: 'prof-equitec',
      role: 'Software Development Intern',
      organization: 'Equitec',
      period: 'Dec 2023 – Mar 2024',
      location: 'Mumbai',
      summary:
        'Built Microsoft Office add-ins and responsive web UI components using C#, ASP.NET, JavaScript, and Bootstrap 5.',
      highlights: [
        'Developed Excel and Word add-ins with C# and ASP.NET.',
        'Implemented frontend interfaces using JavaScript and Bootstrap 5.',
      ],
      isPlaceholder: false,
      verificationLabel: 'Verified',
      domainIds: ['engineering'],
      skillRefs: ['C#', 'ASP.NET MVC / Web API', 'JavaScript', 'Bootstrap 5'],
      marginNote:
        'Resume dates used (Dec 2023 – Mar 2024). Earlier handover notes cited approx. Dec 2024 – Mar 2025.',
    },
    {
      id: 'prof-sdac',
      role: 'Java Development Intern',
      organization: 'SDAC Infotech',
      period: 'Apr 2023 – May 2023',
      location: 'Mumbai',
      summary:
        'Built MVC web functionality with Java Server Pages (JSP) and MySQL database integration.',
      highlights: [
        'Implemented MVC flows using JSP and Java backed by MySQL.',
      ],
      isPlaceholder: false,
      verificationLabel: 'Verified',
      domainIds: ['engineering'],
      skillRefs: ['Java / XML', 'JSP / MVC', 'MySQL'],
      marginNote: 'Resume dates: Apr 2023 – May 2023.',
    },
  ],

  teachingExperience: [
    {
      id: 'teach-thakur-ap',
      role: 'Assistant Professor',
      organization: 'Thakur College of Science & Commerce',
      period: 'Jun 2026 – Present',
      location: 'Full-time · Mumbai',
      summary:
        'Full-time Assistant Professor teaching undergraduate and postgraduate Computer Science theory and practical laboratories.',
      highlights: [
        '.NET Technologies — SY theory and practical labs.',
        'Communication English (CE).',
        'Deep Learning — M.Sc. theory and practical labs.',
      ],
      isPlaceholder: false,
      verificationLabel: 'Verified',
      domainIds: ['education', 'engineering'],
      skillRefs: ['Computer Science Education', 'ASP.NET MVC / Web API', 'C#'],
      marginNote:
        'Start date 13 June 2026 (handover notes); resume lists Jun 2026 – Present.',
    },
    {
      id: 'teach-sarwajanik',
      role: 'Visiting / Part-Time Lecturer',
      organization: 'The New Sarwajanik Education Society Junior College',
      period: 'Dec 2025 – Mar 2026',
      location: 'Junior College · Mumbai',
      summary:
        'Delivered junior-college Computer Science instruction for FYJC and SYJC students.',
      highlights: ['FYJC / SYJC Computer Science lectures.'],
      isPlaceholder: false,
      verificationLabel: 'Verified',
      domainIds: ['education'],
      skillRefs: ['Computer Science Education'],
      marginNote: 'Resume dates: Dec 2025 – Mar 2026.',
    },
    {
      id: 'teach-anandibai',
      role: 'Visiting / Part-Time Lecturer',
      organization: 'Anandibai College',
      period: 'Aug 2025 – Nov 2025',
      location: 'Part-time · Mumbai',
      summary:
        'Taught FYJC and SYJC Computer Science theory classes and practical laboratory sessions.',
      highlights: ['FYJC / SYJC Computer Science & labs.'],
      isPlaceholder: false,
      verificationLabel: 'Verified',
      domainIds: ['education'],
      skillRefs: ['Computer Science Education'],
      marginNote: 'Resume dates: Aug 2025 – Nov 2025.',
    },
    {
      id: 'teach-thakur-visiting',
      role: 'Visiting Lecturer',
      organization: 'Thakur College of Science & Commerce',
      period: 'Jul 2025 – Dec 2025',
      location: 'Visiting · Mumbai',
      summary:
        'Conducted FYJC and SYJC Computer Science lectures and laboratory sessions.',
      highlights: ['FYJC / SYJC Computer Science & labs.'],
      isPlaceholder: false,
      verificationLabel: 'Verified',
      domainIds: ['education'],
      skillRefs: ['Computer Science Education'],
      marginNote: 'Resume dates: Jul 2025 – Dec 2025.',
    },
  ],

  skillGroups: [
    {
      id: 'confirmed-engineering',
      category: 'Established Technical Experience',
      note: 'Core languages, frameworks, databases, and tooling supported by resume roles, projects, and education.',
      items: [
        'C#',
        'ASP.NET MVC / Web API',
        'ASP.NET Core',
        'Dapper',
        'SQL Server',
        'VBA',
        'React.js',
        'Java / XML',
        'JSP / MVC',
        'Node.js',
        'Express.js',
        'MySQL',
        'MongoDB',
        'Android SDK',
        'JavaScript',
        'HTML / CSS',
        'Bootstrap 5',
        'REST APIs',
        'Postman',
        'Git',
      ],
      skillEntries: [
        { label: 'C#', verification: 'confirmed', domainIds: ['engineering', 'education'] },
        { label: 'ASP.NET MVC / Web API', verification: 'confirmed', domainIds: ['engineering', 'education'] },
        { label: 'ASP.NET Core', verification: 'confirmed', domainIds: ['engineering'] },
        { label: 'Dapper', verification: 'confirmed', domainIds: ['engineering'] },
        { label: 'SQL Server', verification: 'confirmed', domainIds: ['engineering', 'education'] },
        { label: 'VBA', verification: 'confirmed', domainIds: ['engineering'] },
        { label: 'React.js', verification: 'confirmed', domainIds: ['engineering'] },
        { label: 'Java / XML', verification: 'confirmed', domainIds: ['engineering', 'education'] },
        { label: 'JSP / MVC', verification: 'confirmed', domainIds: ['engineering'] },
        { label: 'Node.js', verification: 'confirmed', domainIds: ['engineering'] },
        { label: 'Express.js', verification: 'confirmed', domainIds: ['engineering'] },
        { label: 'MySQL', verification: 'confirmed', domainIds: ['engineering'] },
        { label: 'MongoDB', verification: 'confirmed', domainIds: ['engineering'] },
        { label: 'Android SDK', verification: 'confirmed', domainIds: ['engineering'] },
        { label: 'JavaScript', verification: 'confirmed', domainIds: ['engineering'] },
        { label: 'HTML / CSS', verification: 'confirmed', domainIds: ['engineering', 'education'] },
        { label: 'Bootstrap 5', verification: 'confirmed', domainIds: ['engineering'] },
        { label: 'REST APIs', verification: 'confirmed', domainIds: ['engineering'] },
        { label: 'Postman', verification: 'confirmed', domainIds: ['engineering'] },
        { label: 'Git', verification: 'confirmed', domainIds: ['engineering'] },
      ],
    },
    {
      id: 'certifications-and-education',
      category: 'Teaching & Certifications',
      note: 'Verified instruction domain and completed certifications listed on resume.',
      items: [
        'Computer Science Education',
        'JS Full Stack Developer — SDAC Infotech',
        'JavaScript / HTML / CSS — Codecademy',
      ],
      skillEntries: [
        {
          label: 'Computer Science Education',
          verification: 'confirmed',
          domainIds: ['education'],
          note: 'Assistant Professor & visiting/part-time lecturer across UG, PG, and junior-college CS.',
        },
        {
          label: 'JS Full Stack Developer — SDAC Infotech',
          verification: 'confirmed',
          domainIds: ['engineering'],
          note: 'Certification listed on Akash Gupta resume.',
        },
        {
          label: 'JavaScript / HTML / CSS — Codecademy',
          verification: 'confirmed',
          domainIds: ['engineering'],
          note: 'Course completion listed on Akash Gupta resume.',
        },
      ],
    },
    {
      id: 'ai-automation',
      category: 'AI Tools & Active Focus',
      note: 'Genuine AI tool usage and active learning areas—explicitly distinct from confirmed commercial AI engineering.',
      items: [
        'AI-Assisted Development Tools',
        'AI Agents',
        'Automation Engineering',
      ],
      skillEntries: [
        {
          label: 'AI-Assisted Development Tools',
          verification: 'focus-area',
          domainIds: ['ai', 'engineering'],
          note: 'Everyday development workflow usage and learning focus.',
        },
        {
          label: 'AI Agents',
          verification: 'focus-area',
          domainIds: ['ai'],
          note: 'Active learning & prototyping interest, not claimed as commercial production experience.',
        },
        {
          label: 'Automation Engineering',
          verification: 'focus-area',
          domainIds: ['ai', 'engineering'],
          note: 'Active learning focus, not claimed as commercial production experience.',
        },
      ],
    },
  ],

  projects: [
    {
      id: 'proj-call-logger',
      code: 'EX.01',
      title: 'Call Logger Android App',
      category: 'Software',
      status: 'Verified',
      stageLabel: 'Verified',
      year: '2026',
      summary:
        'Android application built with Java and the Android SDK for call logging, rule-based call-activity classification, and structured analytics.',
      problem:
        'Raw mobile call logs lack structured categorization and digestible summaries for reviewing call activity over time.',
      objective:
        'Capture device call events reliably on Android, classify call activity using transparent rules, and present clear usage analytics.',
      problemAndApproach:
        'Built natively with Java and Android SDK using modular capture, rule-based classification, and analytics reporting layers—paired with the 2026 publication documenting the architecture.',
      implementationNote:
        'Implemented Android call-logging workflows in Java with rule-based activity classification and structured reporting.',
      evidenceNote:
        'Backed by Akash Gupta’s resume, Softtact engineering context, and 2026 publication: "Design and Implementation of an Intelligent Android-Based Call Logging and Analytics System".',
      stack: ['Java', 'Android SDK'],
      liveUrl: undefined,
      repoUrl: undefined,
      isPlaceholder: false,
      domainIds: ['engineering', 'education'],
      skillRefs: ['Java / XML', 'Android SDK'],
      marginNote:
        'Related 2026 paper documents the system architecture and rule-based classification design.',
      diagramIsConceptual: false,
      architectureSteps: [
        {
          id: 'cl-capture',
          label: 'Call Events',
          detail: 'Android call-log capture via Java & Android SDK.',
          role: 'input',
        },
        {
          id: 'cl-rules',
          label: 'Classifier',
          detail: 'Rule-based call-activity classification logic.',
          role: 'process',
        },
        {
          id: 'cl-store',
          label: 'Log Store',
          detail: 'Structured call records prepared for analysis.',
          role: 'data',
        },
        {
          id: 'cl-analytics',
          label: 'Analytics',
          detail: 'Activity breakdowns and usage insights.',
          role: 'output',
        },
      ],
    },
    {
      id: 'proj-mern-blog',
      code: 'EX.02',
      title: 'MERN Blog App',
      category: 'Software',
      status: 'Verified',
      stageLabel: 'Verified',
      year: 'Resume',
      summary:
        'Full-stack blogging application built on the MERN stack (MongoDB, Express.js, React.js, Node.js).',
      problem:
        'Publishing and managing blog posts cleanly requires coordinated frontend views, REST API endpoints, and document persistence.',
      objective:
        'Deliver end-to-end full-stack content creation and reading flows across a React client, Express/Node API, and MongoDB database.',
      problemAndApproach:
        'Separated client rendering (React.js) from backend API routing (Node.js / Express.js) and document storage (MongoDB).',
      implementationNote:
        'Structured around modular REST endpoints connecting the React.js interface to MongoDB collections via Express.js and Node.js.',
      evidenceNote: 'Listed on Akash Gupta’s verified resume.',
      stack: ['MongoDB', 'Express.js', 'React.js', 'Node.js'],
      liveUrl: undefined,
      repoUrl: undefined,
      isPlaceholder: false,
      domainIds: ['engineering'],
      skillRefs: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'REST APIs'],
      marginNote: 'Full-stack JavaScript project using the four-part MERN stack.',
      diagramIsConceptual: false,
      architectureSteps: [
        {
          id: 'mb-ui',
          label: 'React.js UI',
          detail: 'Reading and authoring interface.',
          role: 'input',
        },
        {
          id: 'mb-api',
          label: 'Express API',
          detail: 'Node.js / Express.js REST routes.',
          role: 'process',
        },
        {
          id: 'mb-db',
          label: 'MongoDB',
          detail: 'Document storage for blog records.',
          role: 'data',
        },
        {
          id: 'mb-view',
          label: 'Published Feed',
          detail: 'JSON API responses rendered in client.',
          role: 'output',
        },
      ],
    },
    {
      id: 'proj-dapper-crud',
      code: 'EX.03',
      title: 'CRUD with Dapper',
      category: 'Software',
      status: 'Verified',
      stageLabel: 'Verified',
      year: 'Resume',
      summary:
        'Lightweight ASP.NET Core data-access application implementing Create, Read, Update, and Delete workflows with Dapper micro-ORM.',
      problem:
        'Heavy ORM abstractions can obscure SQL behavior when building direct, fast relational CRUD APIs.',
      objective:
        'Demonstrate explicit, maintainable CRUD operations in ASP.NET Core backed by Dapper and relational SQL.',
      problemAndApproach:
        'Paired ASP.NET Core request handling with Dapper parameterized SQL queries for direct mapping and predictable relational persistence.',
      implementationNote:
        'Implemented clean CRUD endpoints and data-access separation using ASP.NET Core and Dapper.',
      evidenceNote: 'Listed on Akash Gupta’s verified resume.',
      stack: ['ASP.NET Core', 'Dapper', 'C#', 'SQL Server'],
      liveUrl: undefined,
      repoUrl: undefined,
      isPlaceholder: false,
      domainIds: ['engineering', 'education'],
      skillRefs: ['ASP.NET Core', 'Dapper', 'C#', 'SQL Server'],
      marginNote:
        'Directly mirrors core database and .NET fundamentals taught in class.',
      diagramIsConceptual: false,
      architectureSteps: [
        {
          id: 'dp-req',
          label: 'HTTP Request',
          detail: 'CRUD client call (GET/POST/PUT/DELETE).',
          role: 'input',
        },
        {
          id: 'dp-core',
          label: 'ASP.NET Core',
          detail: 'Controller routing & model binding.',
          role: 'process',
        },
        {
          id: 'dp-dapper',
          label: 'Dapper Layer',
          detail: 'Parameterized SQL queries & object mapping.',
          role: 'data',
        },
        {
          id: 'dp-res',
          label: 'Response',
          detail: 'Structured API / view result.',
          role: 'output',
        },
      ],
    },
    {
      id: 'proj-studyshelf',
      code: 'EX.04',
      title: 'StudyShelf',
      category: 'Teaching',
      status: 'Planned / Concept',
      stageLabel: 'Planned / Concept',
      year: 'Planned',
      summary:
        'Planned concept for organizing course materials, notes, and structured study resources for students—not yet built or deployed.',
      problem:
        'Students often scatter syllabus notes, lab sheets, and references across multiple folders and chat threads.',
      objective:
        'Design a clean, searchable shelf structure once MVP requirements and scope are finalized.',
      problemAndApproach:
        'Conceptual blueprint only—implementation, data schema, and deployment target have not started.',
      implementationNote:
        'Not implemented yet. Scope and engineering stack will be selected before development begins.',
      evidenceNote:
        'Planned / Concept exhibit only. No live demo, repository, or shipped evidence exists yet.',
      stack: ['ASP.NET Core / React.js (planned)'],
      liveUrl: undefined,
      repoUrl: undefined,
      isPlaceholder: true,
      domainIds: ['education', 'engineering'],
      skillRefs: ['Computer Science Education'],
      marginNote:
        'Clearly separated from verified resume projects until implemented and tested.',
      diagramIsConceptual: true,
      architectureSteps: [
        {
          id: 'ss-input',
          label: 'Materials',
          detail: 'Conceptual study-resource intake (planned).',
          role: 'input',
        },
        {
          id: 'ss-data',
          label: 'Shelf Model',
          detail: 'Planned structured organization layer.',
          role: 'data',
        },
        {
          id: 'ss-api',
          label: 'Service API',
          detail: 'Planned validation & retrieval boundary.',
          role: 'process',
        },
        {
          id: 'ss-out',
          label: 'Reader View',
          detail: 'Planned learner access interface.',
          role: 'output',
        },
      ],
    },
    {
      id: 'proj-ai-lead-agent',
      code: 'EX.05',
      title: 'AI Lead Qualification Agent',
      category: 'AI Apps',
      status: 'Planned / Concept',
      stageLabel: 'Planned / Concept',
      year: 'Planned',
      summary:
        'Planned workflow concept exploring structured inbound lead triage with human review—not yet built or deployed.',
      problem:
        'Unstructured inbound inquiries take manual time to categorize before deciding priority and follow-up.',
      objective:
        'Explore deterministic validation and human-in-the-loop review around AI-assisted inquiry classification.',
      problemAndApproach:
        'Conceptual agent blueprint only—no LLM provider, evaluation harness, or production deployment is built yet.',
      implementationNote:
        'Not implemented yet. Kept strictly inside active AI exploration rather than shipped production work.',
      evidenceNote:
        'Planned / Concept exhibit only. Does not represent commercial AI engineering claims.',
      stack: ['AI Workflow Exploration (planned)'],
      liveUrl: undefined,
      repoUrl: undefined,
      isPlaceholder: true,
      domainIds: ['ai', 'engineering'],
      skillRefs: ['AI Agents'],
      marginNote:
        'Will move out of Planned / Concept only once implemented, evaluated, and verified.',
      diagramIsConceptual: true,
      architectureSteps: [
        {
          id: 'la-in',
          label: 'Inquiry',
          detail: 'Conceptual inbound lead payload (planned).',
          role: 'input',
        },
        {
          id: 'la-agent',
          label: 'Agent Step',
          detail: 'Planned structured extraction step.',
          role: 'ai',
        },
        {
          id: 'la-check',
          label: 'Validation',
          detail: 'Planned schema & boundary checks.',
          role: 'process',
        },
        {
          id: 'la-out',
          label: 'Triage Output',
          detail: 'Planned human-reviewed summary.',
          role: 'output',
        },
      ],
    },
  ],

  publications: [
    {
      id: 'pub-call-logger-2026',
      title:
        'Design and Implementation of an Intelligent Android-Based Call Logging and Analytics System',
      authors: 'Akash Gupta',
      venue: 'Research Manuscript (2026)',
      year: '2026',
      type: 'Research Paper',
      summary:
        'Documents the system architecture and implementation of an Android-based call logging and analytics application featuring rule-based call-activity classification and structured activity analytics.',
      doiOrUrl: undefined,
      isPlaceholder: false,
      domainIds: ['engineering', 'education'],
    },
  ],

  contact: {
    intro:
      'Open to conversations on Computer Science teaching collaborations, full-stack software engineering, and practical technical problem-solving.',
    responseNote:
      'The message composer below prepares a pre-filled email draft in your mail client—no data is sent to a backend server.',
    links: [
      {
        id: 'linkedin',
        label: 'LinkedIn',
        handle: 'in/akash-gupta-b419b623a',
        href: 'https://www.linkedin.com/in/akash-gupta-b419b623a/',
        isPlaceholder: false,
      },
      {
        id: 'github',
        label: 'GitHub',
        handle: 'github.com/Akash-collaab',
        href: 'https://github.com/Akash-collaab',
        isPlaceholder: false,
      },
    ],
  },
};
