# Mahimesh Portfolio

A responsive personal portfolio for Mahimesh Mukherjee. Phase 2 refines the homepage, professional introduction, About section, navigation, and browser accessibility while preserving the React, Vite, and TypeScript foundation.

## Getting started

Requirements: Node.js 24 or newer (or Node 22.13+ within the 22.x line) and npm.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. Public profile details are centralized in `src/data/profile.ts`; no secrets or API keys are used by the frontend.

## Quality checks

```sh
npm run typecheck
npm run lint
npm run format:check
npm test
npm run build
```

## Project structure

```text
public/
  images/profile.webp   Prepared destination for an approved profile photo
  resume/Mahimesh_Mukherjee_CV.pdf  Prepared destination for an approved CV
src/
  components/
    common/             Container and Button primitives
    layout/             Sticky navigation and footer
    sections/           Portfolio page sections
    ui/                 Section heading and small presentation components
  config/               Navigation configuration
  data/                 Typed profile, project, skill, experience, and education content
  styles/               Theme tokens and responsive global styles
  tests/                UI behavior tests
  types/                Shared portfolio types
docs/                   Architecture, design system, roadmap, reports, and screenshots
.github/workflows/      CI quality checks
```

## Current scope

- Recruiter-focused homepage with the verified professional title, location, project and contact actions, verified GitHub and LinkedIn links, and an intentional profile-photo placeholder.
- About section with the supplied education, internship experience, MERN project background, and verified focus areas.
- Sticky responsive navigation with active-section state, Escape support, theme toggle, and reduced-motion support.
- Existing Skills, Experience, Projects, Education, Certifications, and Contact sections are retained. WorkSync AI keeps its verified repository URL and has no live-demo URL.
- Resume download remains disabled because the referenced CV has not been confirmed as approved for public distribution. The old photo reference was not published; the requested professional placeholder remains. No project screenshot, demo, or case-study links were invented.
- No contact backend, project detail pages, admin dashboard, or deployment configuration is included.

## Phase 2 verification

- `npm ci`, typecheck, lint, formatting, tests, and production build passed locally.
- Chrome headless checks at 360, 390, 768, 1024, 1440, and 1920 pixels found no horizontal overflow or clipped text. Dark/light themes, mobile navigation, social link targets, keyboard close behavior, image loading, reduced motion, and console errors were checked.
- Desktop and mobile screenshots in both themes are in [docs/screenshots](docs/screenshots/). Detailed results are in [docs/PHASE_2_REPORT.md](docs/PHASE_2_REPORT.md).
- The latest `main` CI run passed on `2d770c0`. [PR #2](https://github.com/mahimeshmukherjee87-glitch/My-portfolio/pull/2) is open from `feature/phase-2-homepage-about`; branch and PR CI passed. Owner review is pending before merge.

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md), [docs/DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md), [docs/ROADMAP.md](docs/ROADMAP.md), and [docs/PHASE_1_REPORT.md](docs/PHASE_1_REPORT.md).
