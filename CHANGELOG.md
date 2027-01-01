# Changelog — `01-akash-portfolio`

All notable changes to this project are recorded chronologically.

## [2.1.0] - 2027-01-01 (Approved Palette Swap)

### Changed

- Completed colour-only palette swap across `src/index.css`, `index.html` (`theme-color: #F3EFE6`), `public/favicon.svg`, `src/App.tsx`, all 4 primitives, and all 17 active components (no layout, typography, copy, or component API changes):
  - Core tokens: Warm Ivory (`#F3EFE6`), Vellum (`#E9E1D5`), Muted Stone (`#D8CBB8`), Charcoal (`#242321`), Light Annotation (`#A99D8D`, dark surfaces only — `5.90:1`), Burnt Orange (`#B65332`, strategic accent only).
  - AA-checked derived tokens: `--color-burnt-deep` (`#9A4326`), `--color-burnt-light` (`#E08A68`), `--color-burnt-tint` (`#EAD8CF`), `--color-brick` (`#8E3A1F`).
  - Replaced flooded blue poster walls (`Hero`, `PosterMenuOverlay`, `ContactSection`, alternating `ProjectExhibition` plate) with Charcoal (`#242321`) + Burnt Orange strategic accents; replaced all hardcoded SVG hexes in `DomainGraph.tsx` and `ArchitectureDiagram.tsx`.
  - Raised `ContactSection` input placeholders from `charcoal/55` (`3.49:1`) to `charcoal/70` (`5.45:1`).
- Synced `README.md`, `PROJECT_STATUS.md`, `ARCHITECTURE.md`, `TASKS.md`, and `CHANGELOG.md`.

### Verified

- Zero leftover `#0A2CEB` / `#071FB0` / `#7B9BFF` / `#FAFAFA` / `#0D1021` hexes across `src/`, `index.html`, `public/`, and `dist/`; zero retired Tailwind token classes; visually reviewed and approved by product owner at `http://127.0.0.1:5173/`.
- `typecheck`, `lint`, and `build` passed (`dist/assets/index-BW3Ll5Jr.css` `40.40 kB`, `index-BILxwtCq.js` `353.01 kB`).

## [2.0.0] - 2027-01-01 (`cb6c987`, Stage 8)

### Added / Populated

- Populated `src/data/portfolio.ts` with verified resume details (`showPlaceholderNotices: false`, `emailIsPlaceholder: false`):
  - Contact & identity: `Akash Gupta`, `Mumbai, Maharashtra, India`, `akashgupta84957@gmail.com`, `+91 8369311306`, LinkedIn (`https://www.linkedin.com/in/akash-gupta-b419b623a/`), GitHub (`https://github.com/Akash-collaab`).
  - `About`: M.Sc. CS (`2024–2026`) / B.Sc. CS (`2022–2024`) from `Thakur College of Science & Commerce`.
  - Engineering experience (`3` verified): `Softtact` (`May 2025 – Jul 2025`), `Equitec` (`Dec 2023 – Mar 2024`, resume dates; notes earlier handover discrepancy `Dec 2024 – Mar 2025`), `SDAC Infotech` (`Apr 2023 – May 2023`).
  - Teaching experience (`4` verified): `Thakur College of Science & Commerce` Assistant Professor (`Jun 2026 – Present`; `13 June 2026` start date in margin note), `The New Sarwajanik Education Society Junior College` (`Dec 2025 – Mar 2026`), `Anandibai College` (`Aug 2025 – Nov 2025`), `Thakur College of Science & Commerce` Visiting Lecturer (`Jul 2025 – Dec 2025`).
  - Skills: `23` confirmed (`T.01`, including resume certifications) and `3` active AI focus areas (`T.02`); zero `confirm-required` or `placeholder` slots.
  - Projects: `3` verified (`EX.01 Call Logger Android App`, `EX.02 MERN Blog App`, `EX.03 CRUD with Dapper`) and `2` `Planned / Concept` (`EX.04 StudyShelf`, `EX.05 AI Lead Qualification Agent`).
  - Publications: `1` verified (`Design and Implementation of an Intelligent Android-Based Call Logging and Analytics System`, `2026`).
- Updated `index.html` metadata and JSON-LD `Person` (`email`, `telephone`, `PostalAddress`, `affiliation`, `alumniOf`, `sameAs` LinkedIn & GitHub, verified `knowsAbout` excluding AI Agents/Automation/AI Application Development).
- Added clickable `tel:` phone link in `ContactSection.tsx` and validated LinkedIn/GitHub links in `Footer.tsx`.

### Changed / Cleaned Up

- Removed 7 unused superseded `v0.1.0` component files: `Header.tsx`, `src/components/DraftMarker.tsx`, `About.tsx`, `ExperienceSection.tsx`, `SkillsSection.tsx`, `ProjectsSection.tsx`, and `SectionLayout.tsx`.
- Migrated last legacy CSS alias usages (`bg-paper`, `text-ink` in `App.tsx`; `bg-surface` in `ContactSection.tsx`) and removed all 12 retired `v0.1.0` color aliases from `src/index.css`.
- Eliminated all `[Placeholder:`, `example.com`, `your-handle`, `your-profile`, `DOI or URL pending`, `Replace email`, and dev-note copy from `src/` (including comments) and `index.html`.
- Synced `README.md`, `PROJECT_STATUS.md`, `ARCHITECTURE.md`, `TASKS.md`, and `CHANGELOG.md`.

### Verified

- `typecheck`, `lint`, `build`, `crossRef.ts` / `url.ts` / JSON-LD assertions, SSR leakage audits (`showPlaceholderNotices: false` & `true`), and zero-match grep across `src/` & `index.html` all passed. Manual visual browser QA remains pending.

## [0.7.0] - 2027-01-01 (`f0e20cb`)

- Redesigned `PublicationsSection` (Drafting Vellum, `Newsreader`, DOI/URL safety gating), `ContactSection` (Ultramarine closing band, Gallery White inset form, placeholder email guard, error-clear on edit), and `Footer` (Carbon-Ink colophon with `Akash Gupta · Mumbai, India`).

## [0.6.0] - 2027-01-01 (`af091a7`)

- Added `ArchitectureDiagram` (compact SVG + expanded interactive flow with conceptual tags), `ProjectCaseStudy` (accessible focus-trapped RFC drawer with `Escape`/Arrow keyboard nav and `isSafeExternalUrl` link gating), and `ProjectExhibition` (alternating exhibition plates ↔ `Spec Index` table).

## [0.5.0] - 2027-01-01 (`88ee510`)

- Added Carbon-Ink `ExperienceTimeline` + `TimelineEntryRow` (dual-track `Both | Engineering | Education`, persistent `#teaching` anchor) and Drafting Vellum 4-tier `SkillsMatrix`.
- Added `getSectionCounts()` in `src/lib/crossRef.ts` and switched `App.tsx` nav counts to it.

## [0.4.0] - 2027-01-01 (`43f7154`)

- Added `AboutSection` (Gallery White editorial thesis + inline cross-refs + `MarginNote`) and `SystemMapSection` (Drafting Vellum expanded `DomainGraph` with 4-state live readout including `SKILL REF`).
- Registered `#system-map` in `SpineNav` / `PosterMenuOverlay`.

## [0.3.0] - 2027-01-01 (`49ac0dc`)

- Implemented morphing `50/50` Ultramarine × Gallery White `Hero`, decorative print-plate `HeroArtwork`, reusable accessible `DomainGraph`, and `DisciplineSelector`.

## [0.2.0] - 2027-01-01 (`6c395eb`)

- Added `SpineNav` (48px desktop vertical spine + mobile bottom bar + deterministic `rAF` scroll spy), `PosterMenuOverlay` (`Ctrl/Cmd+K` / `/`, focus trap, arrow navigation), and primitives (`BandShell`, `DraftMarker`, `MarginNote`, `CrossRefChip`).
- Fixed invalid `border-line-light` / `border-line-dark` classes in `MarginNote.tsx`.

## [0.1.0-stage1] - 2027-01-01 (`c3e30db`)

- Preserved verified `v0.1.0` backup under `_backups/v0.1.0/` and initialized Git inside `01-akash-portfolio/`.
- Added Digital Identity 2.0 tokens, variable fonts (`Archivo`, `Newsreader`, `JetBrains Mono`), `src/lib/url.ts`, `src/lib/crossRef.ts` (`verified`/`draft` count separation), honest 4-tier skill classification, and aligned `index.html` JSON-LD `knowsAbout`.
