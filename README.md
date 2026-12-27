# Mahimesh Portfolio

A responsive personal portfolio for Mahimesh Mukherjee. Phase 3 organizes technical skills, professional experience, education, and a verified certification while preserving the completed Phase 1 and Phase 2 work.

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
  images/profile.webp   Approved, optimized profile photo
  resume/Mahimesh_Mukherjee_CV.pdf  Approved CV for public download
src/
  components/
    common/             Container and Button primitives
    layout/             Sticky navigation and footer
    sections/           Portfolio sections and reusable certification card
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

- Recruiter-focused homepage with the verified professional title, location, project and contact actions, verified GitHub and LinkedIn links, and the supplied approved profile photo in optimized WebP format.
- About section with the supplied education, internship experience, MERN project background, and verified focus areas.
- Sticky responsive navigation with active-section state, Escape support, theme toggle, and reduced-motion support.
- Existing Skills, Experience, Projects, Education, Certifications, and Contact sections are retained. WorkSync AI keeps its project details, but has no public source link or live-demo URL because the supplied repository is unavailable to public visitors.
- Resume download is enabled for the approved CV. Its unavailable WorkSync AI hyperlink was removed while preserving the visible CV content, layout, and all other link annotations. No project screenshot, demo, or case-study links were invented.
- Technical skills are grouped into eight recruiter-friendly categories with matching icons. TypeScript remains in the application codebase and is not listed as a personal skill.
- Experience is presented as an internship timeline with the supplied responsibilities and Travclicks project context. Education is shown newest first with the supplied CGPAs and locations.
- The reusable certification card links to the publicly viewable Internshala Core Java training certificate. No credential ID or issue date is repeated in the portfolio.
- No contact backend, project detail pages, admin dashboard, or deployment configuration is included.

## Phase 2 verification

- Phase 2 verification and screenshots are recorded in [docs/PHASE_2_REPORT.md](docs/PHASE_2_REPORT.md).
- Phase 3 checks include the skill groups, internship facts, education order, accessible certificate link, resume download, theme behavior, and responsive navigation.
- Phase 3 screenshots in both themes are in [docs/screenshots](docs/screenshots/); results are recorded in [docs/PHASE_3_REPORT.md](docs/PHASE_3_REPORT.md).
- Phase 3 work is on `feature/phase-3-skills-experience-education` in [PR #3](https://github.com/mahimeshmukherjee87-glitch/My-portfolio/pull/3), targeting `main`. Merge awaits your authorization after required checks and final review; branch protection remains in force.

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md), [docs/DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md), [docs/ROADMAP.md](docs/ROADMAP.md), and [docs/PHASE_1_REPORT.md](docs/PHASE_1_REPORT.md).
