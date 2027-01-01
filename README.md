# Akash Gupta — Professional Portfolio

Static, responsive personal portfolio presenting Akash Gupta as a **Computer Science Educator**, **Software Developer**, and **AI Application Builder**.

## Stack

- **Framework:** React 19 + TypeScript (strict)
- **Bundler / Dev Server:** Vite
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Icons:** `lucide-react`
- **Linting:** ESLint (flat config, TypeScript ESLint, React Hooks & Refresh rules)
- **Backend / Database / Auth:** None (strictly static output in `dist/`)

## Prerequisites

- Node.js (`v26.15.1` verified locally)
- npm (`11.21.3` verified locally)
- On Windows PowerShell with default `Restricted` execution policy, use **`npm.cmd`** and **`npx.cmd`** instead of bare `npm` / `npx`.

## Setup & Commands

Run from `01-akash-portfolio/`:

```powershell
# Install dependencies (from lockfile after initial setup)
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

## Replacing Placeholder Content

All portfolio copy, dates, employers, courses, skills, projects, publications, and links live in a single typed file:

- `src/data/portfolio.ts`

No fabricated employers, dates, metrics, degrees, publications, or testimonials are included. Every unpopulated field is marked with `isPlaceholder: true` (rendered with an amber `Placeholder` pill).

Before publishing:

1. Replace every `[Placeholder: ...]` entry in `src/data/portfolio.ts`.
2. Add a real email address, profile URLs, project links, and publication DOIs/URLs (and remove unused sample rows).
3. Optionally place a CV PDF under `public/` and set `profile.resumeUrl` (e.g. `'/Akash-Gupta-CV.pdf'`).
4. Set `meta.showPlaceholderNotices: false` in `src/data/portfolio.ts`.
5. Update `index.html` with your production `og:url`, `og:image`, `<link rel="canonical">`, and `sameAs` entries inside the JSON-LD `Person` block.

## Environment Variables

None required. The contact composer builds a validated client-side `mailto:` draft—no server endpoint, API key, or third-party form backend is used.

## Deployment

Build with `npm.cmd run build` and deploy the static `dist/` directory to any static host (Vercel, Netlify, Cloudflare Pages, or GitHub Pages). Ensure HTML responses are served with standard security headers (e.g., `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, and a Content Security Policy allowing Google Fonts if retained).
