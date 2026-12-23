# Mahimesh Portfolio

A premium, responsive portfolio foundation for Mahimesh Mukherjee. Phase 1 sets up the React application, visual system, typed profile content, reusable UI primitives, and CI checks.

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
public/                 Add only when approved static assets are supplied
src/
  components/
    common/             Container and Button primitives
    layout/             Navigation and footer
    sections/           Portfolio page sections
    ui/                 Section heading and small presentation components
  config/               Navigation configuration
  data/                 Typed profile, project, skill, experience, and education content
  styles/               Theme tokens and responsive global styles
  tests/                UI behavior tests
  types/                Shared portfolio types
docs/                   Architecture, design system, roadmap, and phase report
.github/workflows/      CI quality checks
```

## Current scope

- Responsive single-page preview with Home, About, Skills, Experience, Projects, Education, Certifications, Resume, and Contact content.
- Dark theme by default, light theme toggle, keyboard focus styles, reduced-motion handling, and responsive navigation.
- Project URLs and screenshots stay `null` until supplied; unavailable actions are hidden. WorkSync AI has a verified repository link and no live demo URL. A resume button is disabled because no resume file was provided.
- No contact backend, project detail pages, admin dashboard, or deployment configuration is included in Phase 1.

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md), [docs/DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md), and [docs/ROADMAP.md](docs/ROADMAP.md).

## Phase 1 verification status

- `npm ci`, typecheck, lint, formatting, tests, and production build passed locally.
- Browser screenshots and rendered viewport checks are pending: the installed Edge headless browser could not initialize its GPU process in this environment.
- Portfolio repository: [mahimeshmukherjee87-glitch/My-portfolio](https://github.com/mahimeshmukherjee87-glitch/My-portfolio).
- [PR #1](https://github.com/mahimeshmukherjee87-glitch/My-portfolio/pull/1) was merged into `main` as `f4cbb3b`; push and pull-request CI passed on the final feature commit `b7c2b22`.
- The repository owner is the only collaborator and authorized merge after code review and passing checks.
- Local `main` is synchronized from `origin/main`. The report status update will trigger another `main` CI run.
- See [docs/PHASE_1_REPORT.md](docs/PHASE_1_REPORT.md) for the full results and limitations.
