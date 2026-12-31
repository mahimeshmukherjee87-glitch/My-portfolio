# Mahimesh Portfolio

A responsive personal portfolio for Mahimesh Mukherjee, with an accessible
homepage, four project case studies, and a Formspree contact form. Phase 6 adds
route prerendering, SEO, and performance improvements. Phase 7 prepares the
Netlify Free deployment. Phase 8.1 refreshes the homepage hero and visual
identity while preserving the remaining sections.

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

The owner-confirmed production origin is
`https://my-portfolio-mahimesh.netlify.app`. Set `VITE_SITE_URL` to this HTTPS
origin for production builds to generate canonical URLs, absolute social image
URLs, and `sitemap.xml`. Keep `.env.local` ignored and configure the same
variable in Netlify only through its environment settings.

## Quality checks

```sh
npm run typecheck
npm run lint
npm run format:check
npm test
npm run build
npm audit
```

`npm run build` type-checks and builds the client, prerenders the homepage and
four case-study routes, and emits `robots.txt`. Sitemap and canonical output are
omitted when `VITE_SITE_URL` is not configured with a confirmed production
origin. A local `.env.local` with the confirmed origin also enables canonical
and sitemap output for local production-build verification.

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

- Recruiter-focused home page with a dark navy and mint-green visual identity,
  animated coding constellation, verified professional title, social links,
  enabled resume download, and contact actions. The approved profile photo is
  retained at its existing asset path for possible later use.
- About, skills, experience, education, and certification sections.
- Responsive navigation for Home, About, Skills, Experience, Projects,
  Education, and Contact; saved dark/light themes, visible keyboard focus,
  Escape support for the mobile menu, and reduced-motion handling.
- Four project case studies at `/projects/worksync-ai/`,
  `/projects/bank-transaction-system/`,
  `/projects/music-streaming-backend/`, and `/projects/imagify/`. The
  extensionless variants without a trailing slash remain supported.
- Unique prerendered route metadata, Open Graph and Twitter metadata,
  `Person`/`CreativeWork` structured data, and a valid `robots.txt`.
- System font fallbacks instead of Google Fonts requests. Gallery images load
  lazily.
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
  and compatible with Netlify Free. The owner-confirmed production origin is
  `https://my-portfolio-mahimesh.netlify.app`. The Phase 8.6 merge's Netlify
  check remained queued and the production URL returned HTTP 401 during
  read-only verification; no visibility or security settings were changed.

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
- Phase 7 Netlify preparation was merged through
  [PR #7](https://github.com/mahimeshmukherjee87-glitch/My-portfolio/pull/7).
  Its report records the preparation state at that time. See
  [docs/PHASE_7_REPORT.md](docs/PHASE_7_REPORT.md) and
  [docs/FINAL_DEPLOYMENT_REPORT.md](docs/FINAL_DEPLOYMENT_REPORT.md).
- Phases 8.1–8.6 are complete and merged through PRs #8–#13. Their reports are
  in `docs/PHASE_8_1_REPORT.md` through `docs/PHASE_8_6_REPORT.md`.
- Phase 8.7 final polish and optimization is in progress on
  `feature/phase-8.7-final-polish-optimization`; see
  [docs/PHASE_8_7_REPORT.md](docs/PHASE_8_7_REPORT.md). It is not merged or
  publicly launched.

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md),
[docs/DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md), and
[docs/ROADMAP.md](docs/ROADMAP.md) for additional project details.
