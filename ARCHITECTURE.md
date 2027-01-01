# Architecture — `01-akash-portfolio` (Digital Identity 2.0)

## System Boundary

Strictly static single-page React application (no backend, database, auth, cookies, or tracking scripts). Compiles to static HTML, CSS, and JS in `dist/`.

```text
index.html (SEO meta, variable Google Fonts, verified JSON-LD Person + sameAs)
  └── src/main.tsx -> src/App.tsx (menuOpen, focusState, selectedProjectId)
        ├── SpineNav (48px desktop spine / mobile bottom bar / rAF scroll spy)
        │     └── PosterMenuOverlay (full-bleed Ultramarine Cmd/Ctrl+K or /)
        ├── Hero (morphing Ultramarine x Gallery split)
        │     ├── HeroArtwork (decorative SVG print-plate motifs)
        │     ├── DomainGraph (variant="compact")
        │     └── DisciplineSelector (local split preview + Focus across page)
        ├── AboutSection (Gallery White thesis + inline cross-refs + MarginNote)
        ├── SystemMapSection (Vellum grid expanded DomainGraph + 4-state readout)
        ├── ExperienceTimeline (Carbon-Ink dual-track #experience / #teaching)
        │     └── TimelineEntryRow (CSS grid-row accordion + MarginNote)
        ├── SkillsMatrix (Vellum grid 4-tier evidence matrix; T.01 & T.02 active)
        ├── ProjectExhibition (#projects Exhibit View <-> Spec Index)
        │     └── ArchitectureDiagram (compact SVG / expanded interactive flow)
        ├── ProjectCaseStudy (focus-trapped RFC drawer w/ ArrowLeft/Right/Esc)
        ├── PublicationsSection (Vellum Newsreader bibliography)
        ├── ContactSection (Ultramarine finale + phone/email/profiles + mailto form)
        └── Footer (Carbon-Ink colophon + verified LinkedIn/GitHub links)

Shared modules:
  ├── src/data/portfolio.ts   (single typed content source, zero placeholders)
  ├── src/lib/crossRef.ts     (pure selectors splitting verified vs draft counts)
  └── src/lib/url.ts          (isSafeExternalUrl: http:/https: only)

Primitives (src/components/primitives/):
  ├── BandShell.tsx           (polarity wrapper: gallery/vellum/vellum-grid/carbon/ultramarine)
  ├── DraftMarker.tsx         (Oxide Brick errata stamp w/ light/dark/ultramarine surfaces)
  ├── MarginNote.tsx          (Tufte desktop margin note <-> mobile <details>)
  └── CrossRefChip.tsx        (focus-synced domain/skill button or badge)
```

## Key Architectural Decisions (ADR Summary)

1. **Swiss Exhibition Poster × Computational Notebook polarity system**
   - Alternates `#0A2CEB` (Ultramarine), `#FAFAFA` (Gallery), `#E9EDF2` (Drafting Vellum + subtle `24px` millimeter grid), and `#0D1021` (Carbon-Ink) using exposed hairline rules (`rule-light` / `rule-dark`) and sharp `0px–2px` geometry—no rounded card soup or heavy shadows.
   - Dedicated accessible dark-plane tokens (`--color-ultramarine-light: #7B9BFF`, `--color-brick-light: #F29C90`) avoid low-contrast raw `#0A2CEB` / `#A63A2B` text on `#0D1021`.
2. **Zero extra animation/state libraries**
   - Uses variable `Archivo` CSS `font-variation-settings`, `grid-template-rows` accordions, inline SVG geometry, and lightweight React state in `App.tsx`. Runtime dependencies remain strictly `react`, `react-dom`, and `lucide-react`.
3. **4-tier skill verification & verified/draft count separation**
   - `crossRef.ts` enforces `{ verified, draft }` on every record count and `{ confirmed, focusArea, confirmRequired, placeholder }` on skills—`Planned / Concept` exhibits (`StudyShelf`, `AI Lead Qualification Agent`) never inflate verified project counts, and AI focus-area items (`T.02`) stay strictly separated from confirmed commercial engineering (`T.01`) and JSON-LD `knowsAbout`.
4. **Deterministic `rAF` scroll spy**
   - Replaces delta-only `IntersectionObserver` with full `getBoundingClientRect().top` evaluation on mount, scroll, and resize, guaranteeing reliable `#top` through `#contact` tracking.
5. **Zero-placeholder data & defensive component gating**
   - All content in `src/data/portfolio.ts` is populated from Akash Gupta's verified resume (`meta.showPlaceholderNotices: false`, `emailIsPlaceholder: false`). No component renders `[Placeholder: ...]`, `example.com`, `DOI or URL pending`, `Replace email`, or dev notes in either `showPlaceholderNotices` mode.
6. **Accessible overlays & URL safety**
   - `PosterMenuOverlay` and `ProjectCaseStudy` implement `role="dialog"`, `aria-modal="true"`, body scroll lock with cleanup, `Tab`/`Shift+Tab` focus trap, `Escape` focus restoration, and keyboard stepping.
   - External URLs (LinkedIn, GitHub, and future project/publication links) render strictly through `isSafeExternalUrl()` (`http:` / `https:` only). The email guard (`!emailIsPlaceholder && EMAIL_PATTERN`) protects `mailto:` and clipboard Copy against unverified addresses.

## Security Posture

- Zero secrets, API keys, `.env` files, backend endpoints, cookies, or `dangerouslySetInnerHTML`.
- All external links validated via `URL` protocol allow-list (`http:`/`https:`).
- Local `v0.1.0` backup (`_backups/v0.1.0/`) and build outputs (`dist/`, `node_modules/`) excluded from Git.

## Accessibility & Performance Posture

- Semantic landmarks, skip-to-content link, visible `:focus-visible` outlines, `aria-live="polite"` readouts, `aria-pressed` / `aria-expanded` / `aria-current="location"` states, `>= 44px` interactive mobile tap targets, `prefers-reduced-motion` instant fallbacks, and basic `@media print` CV rules.
- Variable Google Fonts (`display=swap`) keep total font files minimal; static bundle builds in ~1.3s.
