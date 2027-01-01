# Tasks — `01-akash-portfolio`

## MVP (v0.1.0)

- [x] Inspect workspace and verify Git / Node.js / `npm.cmd` environment
- [x] Define implementation plan and visual direction
- [x] Scaffold Vite + React 19 + TypeScript (strict) + Tailwind CSS v4 project
- [x] Author typed single-source content module (`src/data/portfolio.ts`) with explicit placeholders only
- [x] Implement all 8 required sections (Hero, About, Professional Experience, Teaching Experience, Technical Skills, Selected Projects, Publications, Contact) plus Header and Footer
- [x] Add SEO metadata, JSON-LD `Person` schema, SVG favicon, and accessibility controls
- [x] Create living docs (`README.md`, `PROJECT_STATUS.md`, `ARCHITECTURE.md`, `TASKS.md`, `CHANGELOG.md`)
- [x] Pass `typecheck`, `lint`, and `build`
- [x] Start Vite dev server (`http://127.0.0.1:5173/`) and verify `vite preview` serves `/`, `/favicon.svg`, CSS, and JS with `200 OK`
- [ ] Complete live browser visual & interaction QA (blocked: Chrome remote debugging `DevToolsActivePort` not enabled)

## Next (Content & Release Readiness — User Input Required)

- [ ] Replace `[Placeholder: ...]` entries in `src/data/portfolio.ts` with verified career, teaching, education, skill, project, and publication data
- [ ] Add real email address and GitHub / LinkedIn / Google Scholar / ORCID URLs
- [ ] Add live demo and repository URLs for Selected Projects (and remove unused sample cards)
- [ ] Optionally add CV PDF under `public/` and wire `profile.resumeUrl`
- [ ] Set `meta.showPlaceholderNotices: false`
- [ ] Add production domain (`og:url`, `<link rel="canonical">`), social preview image (`og:image`), and JSON-LD `sameAs` links in `index.html`
- [ ] Configure Git `user.name` and `user.email`, initialize repo if desired, and commit verified milestone
- [ ] Deploy static `dist/` build to Vercel, Netlify, or Cloudflare Pages with security headers

## Deferred (Only If Needed Later)

- [ ] Self-host fonts (`@fontsource/ibm-plex-*`) if zero external font requests or offline resilience is desired
- [ ] Add automated Playwright E2E smoke test covering filters, mobile menu, and form validation
- [ ] Add dark-mode toggle if requested
- [ ] Add print stylesheet fine-tuning for exporting a clean PDF view
