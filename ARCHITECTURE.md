# Architecture — `01-akash-portfolio`

## System Boundary

Strictly static single-page web application (no backend, database, auth, cookies, or third-party analytics). All content compiles into static HTML, CSS, and JavaScript under `dist/`.

```text
Browser
  ├── index.html (SEO meta, JSON-LD Person, favicon, font preconnect)
  ├── src/main.tsx -> src/App.tsx
  │     ├── Header (scroll-spy nav + mobile drawer)
  │     ├── Hero (positioning + discipline index)
  │     ├── About (editorial narrative + metadata ledger)
  │     ├── ExperienceSection (#experience)
  │     ├── ExperienceSection (#teaching)
  │     ├── SkillsSection (grouped capability bands)
  │     ├── ProjectsSection (client-side category filtering)
  │     ├── PublicationsSection (bibliographic list)
  │     ├── ContactSection (clipboard copy + validated mailto composer)
  │     └── Footer
  └── src/data/portfolio.ts (single typed content source)
```

## Key Technical Decisions (ADR Summary)

1. **Vite + React 19 + TypeScript (strict) instead of Next.js / Astro**
   - *Why:* Static single-page portfolio with no SSR, API routes, CMS, or auth. Vite provides minimal bundle overhead, fast HMR, and portable `dist/` deployment.
   - *Trade-off:* Pure client-rendered HTML body; mitigated with complete static SEO `<meta>` tags and JSON-LD `Person` schema directly in `index.html`.
2. **Tailwind CSS v4 (`@tailwindcss/vite`) with `@theme` tokens**
   - *Why:* Design tokens (`paper`, `surface`, `ink`, `muted`, `accent`, `draft-*`) stay colocated with utility styling; zero PostCSS config bloat.
3. **Single typed data module (`src/data/portfolio.ts`)**
   - *Why:* Separates content updates from JSX layout and uses TypeScript strict checks to guarantee contract alignment across sections.
   - *Placeholder integrity:* Explicit `isPlaceholder` booleans render amber `DraftMarker` pills and avoid dead `#` links or fabricated facts.
4. **Client-side `mailto:` inquiry composer instead of a form backend**
   - *Why:* Keeps the deployment 100% static with zero secrets, API endpoints, spam-protection backend, or silent fake form submissions. Input is validated client-side and URL-encoded via `encodeURIComponent`.
5. **Visual system: Daylight Academic Engineering**
   - Cool paper canvas (`#F6F8FB`), navy-charcoal ink (`#101B2D`), cobalt accent (`#1646A8`), `IBM Plex Sans` + `IBM Plex Serif` + `IBM Plex Mono` (code/stack tokens only). Avoids generic SaaS card grids, gradient washes, and dark neon aesthetics.

## Security Posture

- No secrets, API keys, tokens, or `.env` files required or committed.
- No backend mutation surface or `dangerouslySetInnerHTML`.
- All optional external links use `target="_blank" rel="noopener noreferrer"`.
- `mailto:` parameters are sanitized through `encodeURIComponent`.
- Optional deployment note: configure standard static security headers (`X-Content-Type-Options`, `Referrer-Policy`, `CSP`) at the hosting provider.
- Dependency footprint kept minimal (`react`, `react-dom`, `lucide-react` at runtime).

## Accessibility & Performance Posture

- Semantic landmarks (`<header>`, `<nav>`, `<main>`, `<section aria-labelledby>`, `<aside>`, `<footer>`), skip-to-content link, single `<h1>`, logical heading hierarchy.
- Keyboard-accessible mobile menu (`Escape` closes), project filter toggle buttons (`aria-pressed`), live status regions (`aria-live="polite"`) for project count and clipboard feedback, explicit input labels and `aria-describedby` error wiring.
- Visible `:focus-visible` outlines and `prefers-reduced-motion` support.
- Minimal JS bundle, SVG favicon, `display=swap` web fonts with system fallbacks.
