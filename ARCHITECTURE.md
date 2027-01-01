# Architecture — `01-akash-portfolio` (Digital Identity 2.0)

## System Boundary

Strictly static single-page React application (no backend, database, auth, cookies, or tracking scripts). Compiles to static HTML, CSS, and JS in `dist/`.

```text
index.html (SEO meta, variable Google Fonts, verified JSON-LD Person + sameAs)
  └── src/main.tsx -> src/App.tsx (menuOpen, focusState, selectedProjectId)
        ├── SpineNav (48px desktop spine / mobile bottom bar / rAF scroll spy)
        │     └── PosterMenuOverlay (full-bleed Charcoal Cmd/Ctrl+K or /)
        ├── Hero (morphing Charcoal x Warm Ivory split w/ Burnt Orange accents)
        │     ├── HeroArtwork (decorative SVG print-plate motifs)
        │     ├── DomainGraph (variant="compact")
        │     └── DisciplineSelector (local split preview + Focus across page)
        ├── AboutSection (Warm Ivory thesis + inline cross-refs + MarginNote)
        ├── SystemMapSection (Vellum grid expanded DomainGraph + 4-state readout)
        ├── ExperienceTimeline (Charcoal dual-track #experience / #teaching)
        │     └── TimelineEntryRow (CSS grid-row accordion + MarginNote)
        ├── SkillsMatrix (Vellum grid 4-tier evidence matrix; T.01 & T.02 active)
        ├── ProjectExhibition (#projects Exhibit View <-> Spec Index)
        │     └── ArchitectureDiagram (compact SVG / expanded interactive flow)
        ├── ProjectCaseStudy (focus-trapped RFC drawer w/ ArrowLeft/Right/Esc)
        ├── PublicationsSection (Vellum Newsreader bibliography)
        ├── ContactSection (Charcoal finale + phone/email/profiles + Warm Ivory form)
        └── Footer (Charcoal colophon + verified LinkedIn/GitHub links)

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

1. **Warm Ivory × Charcoal × Burnt Orange polarity system**
   - Alternates Warm Ivory (`#F3EFE6`), Warm Vellum (`#E9E1D5` + subtle `24px` millimeter grid), and Charcoal (`#242321`) using exposed Muted Stone (`#D8CBB8`) hairline rules (`rule-light` / `rule-dark`) and sharp `0px–2px` geometry—no rounded card soup, heavy shadows, or solid-orange flooding.
   - Keeps Burnt Orange (`#B65332`) strictly for strategic accents (CTA fills w/ `#FFFFFF` text at `4.92:1`, monogram mark, active graph edges/nodes, progress bars, focus outlines). Derived AA-checked tokens cover small text/states: `--color-burnt-deep` (`#9A4326`, `5.71:1` on Ivory / `5.05:1` on Vellum), `--color-burnt-light` (`#E08A68`, `5.99:1` on Charcoal), `--color-burnt-tint` (`#EAD8CF`), `--color-brick` (`#8E3A1F`, `5.49:1`–`6.59:1`), and `--color-annotation` (`#A99D8D`, `5.90:1` on Charcoal **only**—never on light surfaces). Body copy and small labels on light grounds stay in `#242321` (`12.11:1`–`13.68:1`).
   - Legacy `surface="ultramarine"` prop values on `BandShell`, `CrossRefChip`, `DraftMarker`, `MarginNote`, and `ArchitectureDiagram` map internally to Charcoal poster planes with Burnt Orange accents to avoid component API churn.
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
