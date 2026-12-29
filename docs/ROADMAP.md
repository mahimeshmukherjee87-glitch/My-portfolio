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
- [x] Receive owner authorization, merge PR #4 under repository protection, verify post-merge CI, and synchronize `main`

The `/projects/:projectId` routes are prerendered in Phase 6. Netlify-compatible rewrites are prepared in `public/_redirects`; activate and verify them only after a production host is selected.

## Phase 5 — Professional contact form and email integration

- [x] Synchronize clean `main` with `origin/main`, verify main CI, and create `feature/phase-5-contact-integration`
- [x] Redesign Contact as a responsive two-column communication section with centralized profile details, social links, email, and resume action
- [x] Add an accessible ContactForm with required-field, email, and maximum-length validation; field errors; pending, accepted, failure, retry, and unconfigured states
- [x] Add a typed contact adapter that accepts only a configured HTTPS Formspree form endpoint and handles rejection, network, and rate-limit responses
- [x] Add Formspree `_gotcha` honeypot support and provider-level spam/rate-limit guidance without adding secrets, storage, analytics, a server, or a database
- [x] Add automated tests for required fields, invalid email, input lengths, provider acceptance/rejection, network errors, rate limits, duplicate submits, and missing endpoint behavior
- [x] Complete all quality checks and desktop/mobile browser verification, and capture screenshots in both themes
- [x] Configure the owner-provided Formspree endpoint locally and record the owner-confirmed Gmail delivery
- [x] Update the Phase 5 report with final results, push the feature branch, create PR #5, verify required CI, and complete the final code review
- [x] Receive owner authorization, merge PR #5 under repository protection, verify post-merge CI, and synchronize local `main`

## Phase 6 — SEO, security, performance, and production readiness

- [x] Synchronize with the merged Phase 5 `main` and create `feature/phase-6-production-optimization`
- [x] Prerender the homepage and four case-study routes with unique SEO/social metadata and structured data
- [x] Gate canonical URLs, absolute social images, and sitemap generation on a confirmed `VITE_SITE_URL`; do not invent a deployment domain
- [x] Remove the blocked Google Fonts dependency, preserve the eager hero image, lazy-load project images, and split route chunks
- [x] Prepare and locally verify CSP, content-type, referrer, permissions, and route-rewrite configuration
- [x] Review dependencies, public assets, environment files, external links, Formspree validation, and safe rendering
- [x] Replace the GitHub Actions Node 20 runtime pins with supported Node 24-compatible action releases
- [x] Verify keyboard navigation, responsive layouts, both themes, routes, assets, and browser console
- [x] Run all quality checks, dependency audit, Lighthouse mobile/desktop audits, and production preview checks
- [x] Save Phase 6 screenshots and update this roadmap, README, Phase 6 report, and production readiness guide
- [x] Push the feature branch, create PR #6, and add the measured implementation and screenshots
- [ ] Verify the latest mandatory PR CI and complete the final code review
- [ ] Request owner approval before merging; after approval, verify post-merge CI and synchronize local `main`

No public deployment has been made. A production hostname and approved project screenshots are still needed before production configuration can be completed. Phase 7 has not started.
