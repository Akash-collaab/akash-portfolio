# Changelog — `01-akash-portfolio`

All notable changes to this project are recorded here.

## [0.1.0] - 2027-01-01

### Added

- Scaffolded static React 19 + TypeScript (strict) + Vite + Tailwind CSS v4 project inside `01-akash-portfolio/`.
- Implemented typed single-source content module `src/data/portfolio.ts` using verified profile facts and clearly marked `[Placeholder: ...]` fields only.
- Built responsive sections: `Header`, `Hero`, `About`, `ExperienceSection` (Professional & Teaching), `SkillsSection`, `ProjectsSection` (with live category filtering and empty state), `PublicationsSection`, `ContactSection` (clipboard copy and validated `mailto:` draft composer), and `Footer`.
- Added SEO metadata, Open Graph/Twitter tags, JSON-LD `Person` schema, custom SVG favicon, and `prefers-reduced-motion` / focus-visible accessibility support.
- Added living project documentation (`README.md`, `PROJECT_STATUS.md`, `ARCHITECTURE.md`, `TASKS.md`, `CHANGELOG.md`).

### Fixed

- Added `src/vite-env.d.ts` (`/// <reference types="vite/client" />`) to resolve `TS2882` side-effect CSS import checking under `noUncheckedSideEffectImports`.
- Improved `Header` scroll-spy logic to highlight `Contact` reliably near the bottom of the page and clear active highlight at the top hero.

### Verified

- `typecheck`, `lint`, and `build` passed with zero errors; `vite preview` served HTML, SVG favicon, CSS, and JS with `200 OK`. Live browser QA pending Chrome remote debugging.
