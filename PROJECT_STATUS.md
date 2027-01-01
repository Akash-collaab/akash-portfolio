# Project Status — `01-akash-portfolio`

## Current Milestone

**Digital Identity 2.0 — Stages 1–8 complete with verified resume data, LinkedIn/GitHub/contact links, zero-placeholder cleanup, static/SSR/preview audits passed (live visual browser QA pending).**

## Completed Stages & Commits (`main`)

| Stage | Commit | Summary |
| :--- | :--- | :--- |
| Stage 1 | `c3e30db` | Baseline `v0.1.0` + Stage 1 design tokens, variable fonts, `url.ts`, `crossRef.ts`, honest AI/evidence schema corrections |
| Stage 2 | `6c395eb` | `SpineNav`, `PosterMenuOverlay` (`Ctrl/Cmd+K`, `/`), primitives (`BandShell`, `DraftMarker`, `MarginNote`, `CrossRefChip`) |
| Stage 3 | `49ac0dc` | Morphing 50/50 split `Hero`, `HeroArtwork`, `DomainGraph`, `DisciplineSelector` |
| Stage 4 | `43f7154` | `AboutSection`, `SystemMapSection` (expanded `DomainGraph`), `#system-map` registered in `SpineNav` |
| Stage 5 | `88ee510` | Carbon-Ink `ExperienceTimeline` + `TimelineEntryRow`, Vellum 4-tier `SkillsMatrix` |
| Stage 6 | `af091a7` | `ProjectExhibition` (`Exhibit View` ↔ `Spec Index`), `ArchitectureDiagram`, `ProjectCaseStudy` RFC drawer |
| Stage 7 | `f0e20cb` | Vellum `Newsreader` `PublicationsSection`, Ultramarine `ContactSection`, Carbon-Ink `Footer` |
| Stage 8 | *pending commit* | Populated real resume data, LinkedIn/GitHub/email/phone, 2026 publication, removed 7 superseded `v0.1.0` components & 12 legacy CSS aliases, eliminated all placeholder text across `src/` & `dist/`, synced living docs, passed SSR/preview QA |

## Verified Data & Counts (`src/lib/crossRef.ts`)

- **Engineering Experience:** `3` verified (`Softtact`, `Equitec`, `SDAC Infotech`), `0` draft.
- **Teaching Experience:** `4` verified (`Thakur College AP`, `The New Sarwajanik Education Society Junior College`, `Anandibai College`, `Thakur College Visiting`), `0` draft.
- **Skills:** `23` confirmed (`T.01`), `3` active focus areas (`T.02`: AI-Assisted Development Tools, AI Agents, Automation Engineering), `0` confirm-required, `0` placeholder.
- **Projects:** `3` verified (`EX.01 Call Logger Android App`, `EX.02 MERN Blog App`, `EX.03 CRUD with Dapper`), `2` `Planned / Concept` (`EX.04 StudyShelf`, `EX.05 AI Lead Qualification Agent`).
- **Publications:** `1` verified (`Design and Implementation of an Intelligent Android-Based Call Logging and Analytics System`, `2026`), `0` draft.
- **Contact & Profiles:** `akashgupta84957@gmail.com` (`mailto:`), `+91 8369311306` (`tel:`), `Mumbai, Maharashtra, India`, LinkedIn & GitHub validated by `isSafeExternalUrl()` and wired into `ContactSection`, `Footer`, and `index.html` JSON-LD `sameAs`.

## Known Date Discrepancies

- **Equitec (`prof-equitec`):** Uses resume dates **`Dec 2023 – Mar 2024`** (earlier handover notes cited approx. `Dec 2024 – Mar 2025`; noted in entry margin note).
- **Thakur College Assistant Professor (`teach-thakur-ap`):** Displays resume period **`Jun 2026 – Present`**; exact start date **`13 June 2026`** from handover notes preserved in entry margin note.

## Verified Checks

- `npm.cmd run typecheck` (`tsc -b --noEmit`): PASS (exit `0`).
- `npm.cmd run lint` (`eslint .`): PASS (exit `0`).
- `npm.cmd run build` (`tsc -b && vite build`): PASS (`dist/index.html` `3.81 kB`, CSS `43.02 kB`, JS `352.68 kB`).
- Source grep across `src/` & `index.html` (`[Placeholder:`, `example.com`, `your-handle`, `your-profile`, `DOI or URL pending`, `Replace email`, `External links appear only when`, `portfolio.ts`): **ZERO MATCHES**.
- SSR render audit (`showPlaceholderNotices: false` and `true`): PASS (`155,136` / `155,141` bytes), zero leakage, all verified links/records present, `T.01` excludes AI focus-area skills.
- `vite preview` HTTP probe (`127.0.0.1:4179`): PASS (`/` `200`, `/favicon.svg` `200`, CSS `200`, JS `200`, emitted utility tokens present, zero leaked placeholders, all verified strings present).
- Backup `_backups/v0.1.0/` exists untouched and `.gitignore` excludes `_backups/`, `node_modules/`, and `dist/`.

## Not Yet Verified (Manual Browser QA Pending)

Automated Chrome verification remains blocked because Chrome remote debugging (`DevToolsActivePort`) is inactive on this machine. Visual/interaction browser QA has **not** been marked complete:

- Desktop `1440×900` & `1280×720`: split hero morph, spine text rotation, Tufte margin notes, full-bleed Ultramarine poster menu, alternating exhibit plates, RFC drawer slide/focus trap.
- Laptop `1024×768`: `AKASH GUPTA` horizontal fit when `SE.02` expands left split to `58%` (`wdth: 118`).
- Mobile `320×640` & `390×844` + Tablet `768×1024`: horizontal overflow check, bottom bar clearance over Footer, `DomainGraph` 3-col tap grid, `ArchitectureDiagram` vertical stack, `<details>` margin notes, full-screen RFC drawer, Copy button tap target, `break-all` email.
- Console/network errors, Google Fonts loading, `prefers-reduced-motion` emulation, and print preview.

## Immediate Next Step

Complete manual visual browser QA across `1440px`, `1024px`, `768px`, and `320px–390px` at `http://127.0.0.1:5173/`, confirm the `Equitec` dates if needed, and optionally add live/repo URLs, publication DOI/URL, CV PDF, and production OG/canonical URLs before deployment.
