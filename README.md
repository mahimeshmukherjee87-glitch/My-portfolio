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
public/                 Static files such as an approved resume or images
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
- Optional project URLs and screenshots stay `null` until supplied; unavailable actions are hidden. A resume button is disabled because no resume file was provided.
- No contact backend, project detail pages, admin dashboard, or deployment configuration is included in Phase 1.

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md), [docs/DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md), and [docs/ROADMAP.md](docs/ROADMAP.md).
