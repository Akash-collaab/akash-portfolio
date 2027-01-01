# Project Status — `01-akash-portfolio`

## Current Milestone

**Digital Identity 2.0 — Complete, verified resume data & profiles populated, approved Warm Ivory × Charcoal × Burnt Orange palette applied (committed on `main`).**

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
| Stage 8 | `cb6c987` | Populated real resume data, LinkedIn/GitHub/email/phone, 2026 publication, removed 7 superseded `v0.1.0` components & 12 legacy CSS aliases, eliminated all placeholder text across `src/` & `dist/`, synced living docs, passed SSR/preview QA |
| Palette Swap | *pending commit* | Approved colour-only swap to Warm Ivory (`#F3EFE6`) × Charcoal (`#242321`) × Burnt Orange (`#B65332`) with AA-checked derived accent tokens (`#9A4326`, `#E08A68`, `#EAD8CF`, `#8E3A1F`), Charcoal dark poster planes (no solid-orange flood), updated `favicon.svg` & `theme-color`, raised form placeholder contrast to `5.45:1`, visually reviewed by product owner at `http://127.0.0.1:5173/` |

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
- `npm.cmd run build` (`tsc -b && vite build`): PASS (`dist/index.html` `3.81 kB`, CSS `40.40 kB`, JS `353.01 kB`).
- Palette hex grep (`#0A2CEB`, `#071FB0`, `#7B9BFF`, `#FAFAFA`, `#0D1021`) across `src/`, `index.html`, `public/`, `dist/`: **ZERO MATCHES**; emitted CSS confirms all 6 core approved hexes.
- Source placeholder grep across `src/` & `index.html`: **ZERO MATCHES** (from `cb6c987`).
- SSR render audit (`showPlaceholderNotices: false` and `true`) & `vite preview` HTTP probe: PASS (from `cb6c987`).
- Backup `_backups/v0.1.0/` exists untouched and `.gitignore` excludes `_backups/`, `node_modules/`, and `dist/`.

## Visual Review & Remaining Optional QA

- Warm Ivory × Charcoal × Burnt Orange palette visually reviewed and approved by the product owner at `http://127.0.0.1:5173/`.
- Automated multi-viewport checks (Chrome remote debugging `DevToolsActivePort` unavailable) remain optional before publishing: laptop `1024×768` (`SE.02` `AKASH GUPTA` wordmark fit), tablet `768×1024`, mobile `320×640` / `390×844` overflow & bottom bar clearance, `prefers-reduced-motion`, and print preview.

## Immediate Next Step

Confirm the `Equitec` date discrepancy if needed, optionally add live/repo URLs, publication DOI/URL, CV PDF, and production OG/canonical URLs, then deploy `dist/` to Vercel, Netlify, or GitHub Pages.
