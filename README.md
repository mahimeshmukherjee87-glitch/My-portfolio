# Mahimesh Portfolio

A responsive personal portfolio for Mahimesh Mukherjee. Phase 4 adds a recruiter-focused project showcase and shareable technical case studies while preserving the completed Phase 1, Phase 2, and Phase 3 work.

## Getting started

Requirements: Node.js 24 or newer (or Node 22.13+ within the 22.x line) and npm.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. Public profile details are centralized in `src/data/profile.ts`; no secrets or API keys are used by the frontend.

To enable contact message delivery, create a form in [Formspree](https://formspree.io/) and copy its HTTPS form endpoint into `.env.local`:

```sh
cp .env.example .env.local
```

Set `VITE_CONTACT_FORM_ENDPOINT` to the endpoint shown by Formspree, then restart Vite. Configure the same variable in the production hosting environment before building. The Vite `VITE_` prefix makes this endpoint public in browser code; it is a form identifier, not a place for private credentials. The form remains available for validation and clearly reports that message delivery is not configured until a valid endpoint is provided.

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
  images/projects/      Reserved project screenshot folders by project
  resume/Mahimesh_Mukherjee_CV.pdf  Approved CV for public download
src/
  components/
    common/             Container and Button primitives
    layout/             Sticky navigation and footer
    sections/           Portfolio sections, project cards, gallery, and case studies
    ui/                 Section heading and small presentation components
  config/               Navigation and lightweight project route configuration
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
- Skills, Experience, Education, and Certifications remain intact. Projects feature WorkSync AI and three additional project cards, each with a directly shareable case study. Contact now includes accessible Formspree-ready validation and submission feedback, plus the existing direct email, social, location, and resume actions.
- WorkSync AI has no source button because its repository returned 404 to an unauthenticated public GitHub API request. Its visibility was not changed. No live demo URLs were supplied or verified, so demo buttons are hidden.
- No project screenshots were supplied. Cards and case studies use text-first layouts; reserved screenshot folders are under `public/images/projects/`.
- Case studies are available at `/projects/:projectId`. Static hosting must rewrite these paths to `index.html` while preserving the requested URL; no hosting configuration has been added.
- Resume download is enabled for the approved CV. Its unavailable WorkSync AI hyperlink was removed while preserving the visible CV content, layout, and all other link annotations. No project screenshots or live demo URLs were invented.
- Technical skills are grouped into eight recruiter-friendly categories with matching icons. TypeScript remains in the application codebase and is not listed as a personal skill.
- Experience is presented as an internship timeline with the supplied responsibilities and Travclicks project context. Education is shown newest first with the supplied CGPAs and locations.
- The reusable certification card links to the publicly viewable Internshala Core Java training certificate. No credential ID or issue date is repeated in the portfolio.
- Contact delivery uses the configured Formspree endpoint; no custom Express server, database, analytics, or tracking is included. No Formspree endpoint has been supplied yet, so live email delivery is not configured or claimed. The form’s provider configuration and security notes are documented in [docs/PHASE_5_REPORT.md](docs/PHASE_5_REPORT.md).

## Verification and project history

- Phase 2 verification and screenshots are recorded in [docs/PHASE_2_REPORT.md](docs/PHASE_2_REPORT.md).
- Phase 3 checks include the skill groups, internship facts, education order, accessible certificate link, resume download, theme behavior, and responsive navigation.
- Phase 3 screenshots in both themes are in [docs/screenshots](docs/screenshots/); results are recorded in [docs/PHASE_3_REPORT.md](docs/PHASE_3_REPORT.md).
- Phase 3 merged through [PR #3](https://github.com/mahimeshmukherjee87-glitch/My-portfolio/pull/3) at `96a1e3e`.
- Phase 4 local and browser verification, screenshots, and repository link checks are recorded in [docs/PHASE_4_REPORT.md](docs/PHASE_4_REPORT.md).
- Phase 4 work is on `feature/phase-4-projects-case-studies` in [PR #4](https://github.com/mahimeshmukherjee87-glitch/My-portfolio/pull/4), targeting `main`. Required CI passed on the implementation commit; see PR #4 for the latest rollup.
- Phase 5 contact form validation, provider setup, privacy notes, and delivery status are recorded in [docs/PHASE_5_REPORT.md](docs/PHASE_5_REPORT.md).
- Phase 5 is on `feature/phase-5-contact-integration` in [PR #5](https://github.com/mahimeshmukherjee87-glitch/My-portfolio/pull/5), targeting `main`. Required Quality checks passed on the implementation commit; the PR has not been merged.

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md), [docs/DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md), [docs/ROADMAP.md](docs/ROADMAP.md), and [docs/PHASE_1_REPORT.md](docs/PHASE_1_REPORT.md).
