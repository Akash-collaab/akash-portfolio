# Tasks — `01-akash-portfolio`

## Completed (Digital Identity 2.0, Stages 1–8)

- [x] Back up original `v0.1.0` snapshot to `_backups/v0.1.0/` (verified file count, byte count, SHA-256)
- [x] Stage 1 (`c3e30db`): Design system tokens, variable fonts (`Archivo`, `Newsreader`, `JetBrains Mono`), `url.ts`, `crossRef.ts`, honest AI/evidence schema corrections, Git initialized with baseline commit
- [x] Stage 2 (`6c395eb`): Primitives (`BandShell`, `DraftMarker`, `MarginNote`, `CrossRefChip`), `SpineNav`, and full-bleed Ultramarine `PosterMenuOverlay` (`Ctrl/Cmd+K`, `/`)
- [x] Stage 3 (`49ac0dc`): Morphing `50/50` split `Hero`, `HeroArtwork`, compact `DomainGraph`, and `DisciplineSelector`
- [x] Stage 4 (`43f7154`): `AboutSection`, `SystemMapSection` (expanded `DomainGraph`), and `#system-map` registered in `SpineNav`
- [x] Stage 5 (`88ee510`): Carbon-Ink `ExperienceTimeline` + `TimelineEntryRow`, Vellum 4-tier `SkillsMatrix`
- [x] Stage 6 (`af091a7`): `ProjectExhibition` (`Exhibit View` ↔ `Spec Index`), `ArchitectureDiagram`, `ProjectCaseStudy` RFC drawer
- [x] Stage 7 (`f0e20cb`): Vellum `Newsreader` `PublicationsSection`, Ultramarine `ContactSection`, Carbon-Ink `Footer`
- [x] Stage 8 (`cb6c987`):
  - [x] Remove 7 superseded `v0.1.0` components & 12 legacy CSS aliases
  - [x] Populate verified resume data (`3` engineering + `4` teaching roles, `23` confirmed skills + `3` active AI focus areas, `3` verified projects + `2` Planned / Concept, `1` 2026 publication)
  - [x] Wire verified email (`akashgupta84957@gmail.com`), phone (`+91 8369311306`), location (`Mumbai, Maharashtra, India`), LinkedIn, and GitHub across `ContactSection`, `Footer`, and `index.html` JSON-LD `sameAs`
  - [x] Remove all placeholder/draft/example.com strings across `src/` and `index.html` (zero grep matches)
  - [x] Verify `typecheck`, `lint`, `build`, `crossRef.ts` / `url.ts` / JSON-LD assertions, SSR audits (`showPlaceholderNotices: false` & `true`), `.gitignore` exclusions, and `_backups/v0.1.0/` intact
  - [x] Sync all 5 living docs
- [x] Approved Warm Ivory (`#F3EFE6`) × Charcoal (`#242321`) × Burnt Orange (`#B65332`) colour-only palette swap (derived AA tokens `#9A4326`, `#E08A68`, `#EAD8CF`, `#8E3A1F`; `#A99D8D` on dark only; `placeholder:text-charcoal/70` `5.45:1`; reviewed at `http://127.0.0.1:5173/`)

## Pending Optional QA & Follow-Ups

- [ ] Optional multi-viewport spot check across `1024×768` (`SE.02` wordmark width), `768×1024`, `390×844`, and `320×640`, plus `prefers-reduced-motion` and print preview
- [ ] Confirm `Equitec` dates (`Dec 2023 – Mar 2024` resume vs. `Dec 2024 – Mar 2025` earlier handover notes)

## Future Enhancements (Before Public Deployment)

- [ ] Add live-demo / repository URLs for `Call Logger Android App`, `MERN Blog App`, and `CRUD with Dapper` when publicly hosted
- [ ] Add DOI / publication URL for the 2026 paper when indexed
- [ ] Move `StudyShelf` or `AI Lead Qualification Agent` out of `Planned / Concept` only once implemented and verified
- [ ] Add optional CV PDF in `public/` and set `profile.resumeUrl`
- [ ] Add production `og:url`, `og:image`, `twitter:image`, `apple-touch-icon`, and `<link rel="canonical">` to `index.html`

## Deferred

- [ ] Self-host variable fonts (`@fontsource-variable/*`) if zero third-party font requests are needed
- [ ] Add Playwright E2E smoke suite once Chrome/Playwright runtime is available
