# Akash Gupta — Digital Identity 2.0

Static, responsive personal portfolio built around a **Swiss Exhibition Poster × Computational Notebook** art direction in **Warm Ivory × Charcoal × Burnt Orange** (Warm Ivory `#F3EFE6`, Vellum `#E9E1D5`, Muted Stone `#D8CBB8`, Charcoal `#242321`, Light Annotation `#A99D8D` on dark surfaces only, Burnt Orange `#B65332` strategic accent with AA-checked derived tints `#9A4326`, `#E08A68`, `#EAD8CF`, and `#8E3A1F`).

## Stack

- **Framework:** React 19 + TypeScript (strict)
- **Bundler / Dev Server:** Vite `8.4.6`
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Icons:** `lucide-react`
- **Typography:** Variable Google Fonts — `Archivo` (`wdth,wght`), `Newsreader` (`opsz,wght`), `JetBrains Mono`
- **Linting:** ESLint 10 flat config (`typescript-eslint`, React Hooks & Refresh rules)
- **Backend / Database / Auth:** None (strictly static output in `dist/`)

## Prerequisites

- Node.js (`v26.15.1` verified locally)
- npm (`11.21.3` verified locally)
- On Windows PowerShell with default `Restricted` execution policy, use **`npm.cmd`** and **`npx.cmd`** instead of bare `npm` / `npx`.

## Setup & Commands

Run from `01-akash-portfolio/`:

```powershell
# Install locked dependencies
npm.cmd ci

# Start local development server
npm.cmd run dev

# Type-check TypeScript without emitting files
npm.cmd run typecheck

# Run ESLint
npm.cmd run lint

# Build production bundle into dist/
npm.cmd run build

# Preview production build locally
npm.cmd run preview
```

## Content & Evidence Integrity

All portfolio content lives in a single typed module: `src/data/portfolio.ts` (`meta.showPlaceholderNotices: false`, `emailIsPlaceholder: false`).

- **Verified identity & links:** `Akash Gupta` · `Mumbai, Maharashtra, India` · `+91 8369311306` · `akashgupta84957@gmail.com` · LinkedIn (`https://www.linkedin.com/in/akash-gupta-b419b623a/`) · GitHub (`https://github.com/Akash-collaab`). External URLs are validated through `isSafeExternalUrl()` and included in `index.html` JSON-LD `sameAs`.
- **Verified experience (`3` engineering + `4` teaching):**
  - Engineering: `Softtact` (`May 2025 – Jul 2025`), `Equitec` (`Dec 2023 – Mar 2024`, resume dates; earlier handover notes cited approx. `Dec 2024 – Mar 2025`), `SDAC Infotech` (`Apr 2023 – May 2023`).
  - Teaching: `Assistant Professor` at `Thakur College of Science & Commerce` (`Jun 2026 – Present`; start date `13 June 2026` in handover notes), `The New Sarwajanik Education Society Junior College` (`Dec 2025 – Mar 2026`), `Anandibai College` (`Aug 2025 – Nov 2025`), and Visiting Lecturer at `Thakur College of Science & Commerce` (`Jul 2025 – Dec 2025`).
- **Skills (`23` confirmed + `3` active focus areas):**
  - `T.01` Confirmed Experience (`23`): full-stack, .NET, Java/JSP, MERN, database, Android, Git, teaching, and resume certifications (`JS Full Stack Developer — SDAC Infotech`, `JavaScript / HTML / CSS — Codecademy`).
  - `T.02` Active Focus & Tool Usage (`3`): `AI-Assisted Development Tools`, `AI Agents`, and `Automation Engineering`—explicitly kept separate from commercial AI engineering claims and excluded from JSON-LD `knowsAbout`.
- **Projects (`3` verified + `2` Planned / Concept):**
  - Verified: `Call Logger Android App` (`EX.01`), `MERN Blog App` (`EX.02`), `CRUD with Dapper` (`EX.03`).
  - `Planned / Concept`: `StudyShelf` (`EX.04`) and `AI Lead Qualification Agent` (`EX.05`), clearly marked conceptual with zero fake demo/repo URLs.
- **Publications (`1` verified):** `Design and Implementation of an Intelligent Android-Based Call Logging and Analytics System` (`2026`, Research Paper).

Optional pre-deploy enhancements:

1. Reconcile the `Equitec` date discrepancy (`Dec 2023 – Mar 2024` resume vs. `Dec 2024 – Mar 2025` handover notes) if needed.
2. Add verified `repoUrl` / `liveUrl` links for projects and a DOI/URL for the 2026 paper as published.
3. Optionally place a CV PDF under `public/` and set `profile.resumeUrl`.
4. Add production `og:url`, `og:image`, `twitter:image`, `apple-touch-icon`, and `<link rel="canonical">` to `index.html` once hosted on a live domain.

## Local Backup & Git Hygiene

- A complete snapshot of the original `v0.1.0` build (excluding `node_modules/`) is preserved at `_backups/v0.1.0/` and ignored by both `.gitignore` and `eslint.config.js`.
- No environment variables or secrets are required.

## Deployment

Run `npm.cmd run build` and deploy `dist/` to any static host (Vercel, Netlify, Cloudflare Pages, or GitHub Pages). Configure standard static security headers (`X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, and a Content Security Policy permitting Google Fonts if retained).
