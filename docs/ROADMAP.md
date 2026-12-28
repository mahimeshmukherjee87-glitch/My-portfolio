# Roadmap

## Phase 1 — UI/UX design and foundation

- [x] React, Vite, strict TypeScript, and Tailwind CSS foundation
- [x] Dark/light theme and responsive one-page portfolio
- [x] Reusable Button, Container, and SectionHeading
- [x] Typed centralized portfolio content
- [x] ESLint, Prettier, Vitest, React Testing Library, and CI workflow
- [x] Architecture and design documentation
- [x] Local quality checks, GitHub integration, and merge of PR #1
- [x] Browser viewport and screenshot verification, completed during Phase 2

## Phase 2 — Premium homepage, About, and personal branding

- [x] Recruiter-focused hero, verified profile title, social links, and calls to action
- [x] Integrate the approved profile photo as optimized WebP and retain a fallback placeholder
- [x] About section with supplied education, internship experience, MERN project background, and focus areas
- [x] Sticky navigation, active-section state, responsive menu, theme control, and keyboard close behavior
- [x] Automated interaction tests and reduced-motion support
- [x] Publish the approved profile photo and CV at their prepared paths; enable the resume download
- [x] Remove the unavailable WorkSync AI repository link from the CV and portfolio without changing CV content or layout
- [x] Browser checks at 360, 390, 768, 1024, 1440, and 1920 pixel widths
- [x] Desktop/mobile screenshots in dark and light themes
- [x] Local type, lint, format, test, and build checks
- [x] Update README and publish the Phase 2 report
- [x] Push the final Phase 2 changes to PR #2, verify mandatory CI, and complete the final code review
- [x] Receive owner authorization to merge once mandatory checks pass and no blocking issues remain
- [x] Merge PR #2 under repository branch-protection rules and synchronize local `main` with `origin/main`

## Phase 3 — Skills, experience, education, and certification

- [x] Organize the supplied personal skills into accessible, responsive categories with relevant icons; do not list TypeScript as a personal skill
- [x] Present the Coactive internship as a professional timeline with the supplied Travclicks context and responsibilities
- [x] Show Heritage Institute of Technology and Ramakrishna Mission Shilpamandira in reverse chronological order with supplied CGPAs and locations
- [x] Add a reusable certification card and verify the public Internshala Core Java certificate link
- [x] Extend automated tests for skills, internship, education, certification, and preserved Phase 2 functionality
- [x] Verify desktop/mobile viewports, themes, reduced motion, navigation, profile photo, resume, certificate link, overflow, and browser console
- [x] Update the README and add `docs/PHASE_3_REPORT.md`
- [x] Push the Phase 3 feature branch, verify mandatory CI, and complete final review
- [x] Receive owner authorization, merge PR #3 under repository branch-protection rules, verify post-merge CI, and synchronize local `main` with `origin/main`

## Phase 4 — Projects showcase and professional case studies

- [x] Synchronize `main` with `origin/main`, verify main CI, and create `feature/phase-4-projects-case-studies`
- [x] Rework Projects into a featured WorkSync AI panel and a responsive text-first grid
- [x] Use only publicly verified repository links; omit the unavailable WorkSync AI source button without changing repository visibility
- [x] Add four data-driven project case studies and direct `/projects/:projectId` routes
- [x] Hide unverified live demos and use screenshot fallbacks without broken images or fabricated project UI
- [x] Add reusable project card, featured project, technology list, gallery, and case study components
- [x] Add regression tests for project content, conditional links, missing screenshots, and case study routes
- [x] Finish viewport, theme, keyboard, reduced-motion, refresh/back-navigation, and browser-console verification
- [x] Capture desktop and mobile screenshots in both themes and complete `docs/PHASE_4_REPORT.md`
- [x] Run `npm ci`, typecheck, lint, format check, tests, and production build on the local branch state
- [x] Push the feature branch, create PR #4, verify its required CI, and complete final code review
- [ ] Request owner authorization before merge; after authorized merge, verify `main` CI and synchronize local `main`

The `/projects/:projectId` routes require static hosting to rewrite project paths to `index.html` while preserving the requested path. No host-specific rewrite is configured yet.

## Phase 5 — Professional contact form and email integration

- [x] Synchronize clean `main` with `origin/main`, verify main CI, and create `feature/phase-5-contact-integration`
- [x] Redesign Contact as a responsive two-column communication section with centralized profile details, social links, email, and resume action
- [x] Add an accessible ContactForm with required-field, email, and maximum-length validation; field errors; pending, accepted, failure, retry, and unconfigured states
- [x] Add a typed contact adapter that accepts only a configured HTTPS Formspree form endpoint and handles rejection, network, and rate-limit responses
- [x] Add Formspree `_gotcha` honeypot support and provider-level spam/rate-limit guidance without adding secrets, storage, analytics, a server, or a database
- [x] Add automated tests for required fields, invalid email, input lengths, provider acceptance/rejection, network errors, rate limits, duplicate submits, and missing endpoint behavior
- [x] Complete all quality checks and desktop/mobile browser verification, and capture screenshots in both themes
- [ ] Provide the actual Formspree endpoint, configure it in hosting, and verify any real email delivery (with approval before sending a test inquiry)
- [x] Update the Phase 5 report with final results, push the feature branch, create PR #5, verify required CI, and complete the final code review
- [ ] Request owner authorization before merge; after authorized merge, verify `main` CI and synchronize local `main`

No Formspree endpoint has been supplied, so live contact email delivery is not configured. Phase 6 has not started.
