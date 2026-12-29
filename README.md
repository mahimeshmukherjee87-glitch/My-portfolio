# Mahimesh Portfolio

A responsive personal portfolio for Mahimesh Mukherjee, with an accessible
homepage, four project case studies, and a Formspree contact form. Phase 6 adds
route prerendering, SEO, and performance improvements. Phase 7 prepares a
Netlify Free deployment; the public site has not been launched.

## Getting started

Requirements: Node.js 24.x and npm.

```sh
npm ci
npm run dev
```

Public profile details are centralized in `src/data/profile.ts`. Local
environment values belong in the ignored `.env.local` file. The existing
Formspree endpoint is configured there; the public form identifier is included
in browser code and is not a private credential. Keep `.env.local` out of Git.

`VITE_SITE_URL` is intentionally unset until the production origin is
confirmed. Set it to the HTTPS origin in the production build environment to
generate canonical URLs, absolute social image URLs, and `sitemap.xml`.

## Quality checks

```sh
npm run typecheck
npm run lint
npm run format:check
npm test
npm run build
```

`npm run build` type-checks and builds the client, prerenders the homepage and
four case-study routes, and emits `robots.txt`. Sitemap and canonical output are
omitted when `VITE_SITE_URL` is not configured with a confirmed production
origin.

## Project structure

```text
public/
  images/profile.webp                Approved optimized profile photo
  images/projects/                   Reserved folders for approved screenshots
  resume/Mahimesh_Mukherjee_CV.pdf   Approved CV for public download
  _headers                           Netlify production security headers
  _redirects                         Exact Netlify case-study rewrites
config/                              Route and security-header configuration
netlify.toml                         Netlify build command, output, Node version
scripts/prerender.mjs                Production route and SEO generation
src/
  components/                        Layout, contact, project, and UI components
  data/                              Typed profile and portfolio content
  entry-server.tsx                   Static route rendering entry
  lib/                               SEO and contact behavior
  pages/                             Lazy-loaded homepage and case-study pages
  tests/                             UI, SEO, and contact behavior tests
docs/                                Architecture, reports, roadmap, screenshots
.github/workflows/                   GitHub Actions quality checks
```

## Current scope

- Recruiter-focused home page with the approved profile photo, verified
  professional title, social links, resume download, and contact actions.
- About, skills, experience, education, and certification sections.
- Responsive navigation, saved dark/light themes, visible keyboard focus,
  Escape support for the mobile menu, and reduced-motion handling.
- Four project case studies at `/projects/worksync-ai`,
  `/projects/bank-transaction-system`,
  `/projects/music-streaming-backend`, and `/projects/imagify`.
- Unique prerendered route metadata, Open Graph and Twitter metadata,
  `Person`/`CreativeWork` structured data, and a valid `robots.txt`.
- System font fallbacks instead of the previously blocked Google Fonts
  requests. The hero portrait loads eagerly; gallery images load lazily.
- Formspree contact validation, a honeypot field, duplicate-submit prevention,
  and provider/network/rate-limit feedback. The owner confirmed delivery in
  Gmail; the details are in [docs/PHASE_5_REPORT.md](docs/PHASE_5_REPORT.md).
- Lighthouse and production-browser results, security review, and remaining
  host configuration are in
  [docs/PHASE_6_REPORT.md](docs/PHASE_6_REPORT.md) and
  [docs/PRODUCTION_READINESS.md](docs/PRODUCTION_READINESS.md).
- No project screenshots or live demo URLs have been supplied and verified.
  Project galleries therefore keep their text-first fallback; no project UI
  screenshots or repository status were fabricated.
- Netlify Free build settings, security headers, and four exact case-study
  rewrites are prepared in `netlify.toml`, `public/_headers`, and
  `public/_redirects`. There is no catch-all rewrite. The repository is public
  and compatible with Netlify Free; no Netlify project is connected and no
  deployment has been made. Configure `VITE_CONTACT_FORM_ENDPOINT` in Netlify
  and set `VITE_SITE_URL` only after its actual production origin is confirmed.

## Phase history

- Phase 1 foundation and Phase 2 homepage implementation are complete; the
  original Phase 2 report remains in `docs/PHASE_2_REPORT.md`.
- Phase 3 skills, experience, education, and certification are complete. See
  `docs/PHASE_3_REPORT.md`.
- Phase 4 project showcase and case studies are complete. See
  `docs/PHASE_4_REPORT.md`.
- Phase 5 contact integration and owner-confirmed Gmail delivery are complete
  and merged through PR #5. See `docs/PHASE_5_REPORT.md`.
- Phase 6 merged through [PR #6](https://github.com/mahimeshmukherjee87-glitch/My-portfolio/pull/6).
- Phase 7 Netlify preparation continues on the existing [PR #7](https://github.com/mahimeshmukherjee87-glitch/My-portfolio/pull/7)
  from `feature/phase-7-production-deployment`; use the PR for current CI
  status. No public deployment has been launched. See
  [docs/PHASE_7_REPORT.md](docs/PHASE_7_REPORT.md) and
  [docs/FINAL_DEPLOYMENT_REPORT.md](docs/FINAL_DEPLOYMENT_REPORT.md).

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md),
[docs/DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md), and
[docs/ROADMAP.md](docs/ROADMAP.md) for additional project details.
