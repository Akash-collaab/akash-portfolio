# Project Status — `01-akash-portfolio`

## Current Milestone

**Milestone 1: Initial static portfolio implementation (`v0.1.0`) — built and statically verified (browser visual QA pending).**

## Implemented Features

- Sticky navigation bar with active-section tracking (`IntersectionObserver`), skip-to-content link, and accessible mobile menu drawer (Escape close + ARIA state).
- Hero section presenting Akash Gupta across Computer Science Education, Software Development, and AI Application Building, plus quick discipline links.
- About section with editorial statement, background paragraphs, and structured metadata ledger.
- Reusable `ExperienceSection` component rendering **Professional Experience** (`#experience`) and **Teaching Experience** (`#teaching`).
- Grouped **Technical Skills** matrix without artificial progress bars.
- Interactive **Selected Projects** section with category filters (`All`, `Software`, `AI Apps`, `Teaching`), live count (`aria-live="polite"`), and empty-state recovery.
- Academic **Publications** bibliography ledger with empty-state support.
- **Contact** section with direct email link, clipboard copy button (with error fallback and live announcement), profile link list, and client-side validated `mailto:` inquiry draft composer.
- SEO metadata (`title`, `description`, Open Graph, Twitter Card, JSON-LD `Person` schema using verified facts only) and custom SVG favicon.
- Visual placeholder system (`DraftMarker` + `meta.showPlaceholderNotices`) preventing accidental publication of draft text.

## Known Issues / Pending User Input

- All personal dates, employers, institutions, courses, degree details, email address, social/scholar URLs, project descriptions/links, and publication citations remain `[Placeholder: ...]` entries in `src/data/portfolio.ts`.
- Production domain (`og:url`, `canonical`), OG social preview image, and optional CV PDF are pending.
- Git repository not initialized / no commit made because global `user.name` and `user.email` are unset.

## Verification Status

- `npm.cmd run typecheck` (`tsc -b --noEmit`): **Passed (exit 0)**
- `npm.cmd run lint` (`eslint .`): **Passed (exit 0, zero warnings)**
- `npm.cmd run build` (`tsc -b && vite build`): **Passed (exit 0, 1.62s)**
  - `dist/index.html`: `2.90 kB` (gzip `1.09 kB`)
  - `dist/assets/index-CdCnnoVy.css`: `22.95 kB` (gzip `5.28 kB`)
  - `dist/assets/index-Be_9qpsb.js`: `258.28 kB` (gzip `79.70 kB`)
  - `dist/favicon.svg`: `351 B`
- Preview server HTTP check (`vite preview` probed in-process via Node `http.get`): **Passed (`200 OK` on `/`, `/favicon.svg`, CSS, and JS bundles with expected MIME types)**
- Dev server: Running at `http://127.0.0.1:5173/` (`vite v8.4.6`, ready in `403 ms`).
- **Not yet verified:** Automated browser visual/interaction QA (desktop + mobile screenshots, live filter clicks, mobile drawer, clipboard copy, contact validation, console logs) was blocked because Google Chrome is not running with remote debugging enabled (`C:\Users\akash\AppData\Local\Google\Chrome\User Data\DevToolsActivePort` missing).

## Immediate Next Step

Inspect the live app at `http://127.0.0.1:5173/` across desktop and mobile viewports, supply verified content to replace `[Placeholder: ...]` entries in `src/data/portfolio.ts`, and configure Git `user.name` / `user.email` before initializing/committing the milestone.
