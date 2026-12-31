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

The `/projects/:projectId` routes are prerendered in Phase 6. Phase 7 restores the Netlify headers and exact case-study rewrites; no SPA catch-all overrides the five HTML documents or static assets.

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
- [x] Verify the latest mandatory PR CI and complete the final code review
- [x] Receive owner approval, merge PR #6 under repository protection, verify post-merge main CI, and synchronize local `main`

## Phase 7 — Netlify Free production deployment preparation

- [x] Verify PR #6 merged, latest main CI passed, and clean local `main` matches `origin/main` at `624bf366`
- [x] Create `feature/phase-7-production-deployment` from synchronized `main`
- [x] Verify current Netlify Vite, build, Node 24, Git, routing, project visibility, and Free plan terms
- [x] Prepare Netlify build/output configuration, Node 24, exact case-study rewrites, and security headers
- [x] Confirm this public GitHub repository is compatible with Netlify Free without changing repository visibility
- [x] Keep production canonical generation gated on a confirmed Netlify origin; preserve the existing Formspree integration
- [x] Complete all local quality checks, production build, dependency audit, and configuration review
- [x] Run local checks for the Netlify configuration, restore local production files, and verify the latest build
- [x] Push the Netlify update to existing [PR #7](https://github.com/mahimeshmukherjee87-glitch/My-portfolio/pull/7), verify required CI, and review the update
- [ ] Request owner approval before merge; do not enable production launch without separate approval
- [ ] After Netlify account setup, link the public repository, set production branch `main`, keep Free with no paid add-ons or recharge, and configure production variables
- [ ] Confirm the actual Netlify production origin, set `VITE_SITE_URL`, verify generated canonical/sitemap and production security headers
- [ ] Obtain launch approval, deploy, run live Lighthouse and route/contact verification, then update deployment reports
- [ ] Request separate approval before any final real contact-form test email and confirm provider acceptance and inbox delivery separately

Netlify Free includes 300 credits each month, with a hard limit and no auto recharge. Each successful production deploy uses 15 credits; projects pause when the monthly limit is exhausted. The Phase 7 report records the hosting preparation state at that time. The owner later supplied the production origin used for local Phase 8.1 SEO output; hosting settings and live behavior still require direct verification. Approved project screenshots remain pending.

## Phase 8.1 — Premium homepage hero redesign

- [x] Synchronize `main` with `origin/main`, confirm Phase 7 merge and main CI, and create `feature/phase-8.1-premium-hero-redesign`
- [x] Establish reusable dark navy and mint design tokens with an accessible light theme
- [x] Replace only the hero portrait presentation with an original animated developer constellation; retain the profile photo asset unchanged
- [x] Add the requested hero copy, opportunity status, technology labels, work/CV/contact actions, and professional links
- [x] Respect reduced-motion preferences and disable pointer response on touch devices
- [x] Preserve project routes, approved CV download, contact integration, themes, SEO, sitemap, and Netlify configuration
- [x] Run clean install, typecheck, lint, format check, tests, build, and dependency audit; verify all local production routes, assets, canonical URLs, and sitemap
- [x] Test theme switching, keyboard-reachable mobile navigation, pointer response, and reduced-motion/touch behavior in automated tests
- [ ] Complete desktop/mobile browser layout and console review, then capture screenshots in both themes; the local headless Chrome renderer currently crashes before rendering
- [ ] Capture desktop and mobile screenshots in both themes; update `docs/PHASE_8_1_REPORT.md`
- [x] Push `feature/phase-8.1-premium-hero-redesign`, open [PR #8](https://github.com/mahimeshmukherjee87-glitch/My-portfolio/pull/8) targeting `main`, and verify the implementation commit's GitHub checks
- [ ] Verify checks for the latest report/documentation commit and complete the desktop/mobile visual review
- [ ] Wait for owner review and approval; do not merge, manually deploy, alter Netlify visibility, or begin Phase 8.2

The owner supplied `https://my-portfolio-mahimesh.netlify.app` as the production origin. Local production builds use it through ignored `.env.local`; the Netlify environment and live deployment behavior are not changed by Phase 8.1.

## Phase 8.2 — Premium navigation and scroll animations

- [x] Continue from Phase 8.1 merge `cbdfea339c34585fd5dbbef67351e15a021e43d3` on `feature/phase-8.2-navigation-motion`
- [x] Add a glassmorphism sticky navbar, animated active-section marker, horizontal progress indicator, and sticky-header anchor offsets
- [x] Add one-time section reveals, animated mobile navigation, keyboard support, and smooth theme transitions
- [x] Respect reduced-motion settings, avoid scroll-handler work beyond passive `requestAnimationFrame` updates, and preserve touch behavior
- [x] Preserve the Phase 8.1 hero, project routes, resume, contact form, SEO, security headers, and Netlify configuration
- [x] Run typecheck, lint, format check, tests, build, and dependency audit; complete desktop/mobile theme, keyboard, reduced-motion, scroll, and console checks
- [x] Capture desktop and mobile screenshots in both themes and an open mobile-menu state; document the work in `docs/PHASE_8_2_REPORT.md`
- [x] Push the feature branch, create PR #9 targeting `main`, verify its implementation commit checks, and complete final code review
- [x] Receive owner authorization, merge PR #9 under repository protection, verify post-merge main CI, and synchronize local `main`; keep Netlify access and deployment settings unchanged

## Phase 8.3 — Premium About and interactive skills

- [x] Verify Phase 8.2 merge `067fa7b65ed8a041750e16bf4b17585f7f1b7578`, main CI, and synchronized `main`; create `feature/phase-8.3-about-interactive-skills`
- [x] Rebuild About as a responsive Bento Grid using verified profile, education, internship, and development-focus content
- [x] Rework all verified skill categories with relevant icons, subtle hover feedback, and visible keyboard focus
- [x] Preserve all skill data, keep TypeScript unlisted, and retain Docker and Jest under Additional Exposure
- [x] Respect reduced motion and both themes while preserving the Phase 8.1 hero, Phase 8.2 navigation, and existing routes/integrations
- [x] Verify desktop, tablet, and mobile layouts in both themes; test keyboard focus, hover behavior, reduced motion, overflow, and browser console
- [x] Run typecheck, lint, format check, tests, build, and dependency audit; capture desktop and mobile screenshots and create `docs/PHASE_8_3_REPORT.md`
- [x] Push the feature branch, create PR #10 targeting `main`, verify implementation commit CI, and complete final code review
- [x] Receive owner authorization, merge PR #10 under repository protection, verify post-merge CI, and synchronize local `main` with `origin/main` at `34bdc647f5cb6d21b81711487b028deb488e8dd2`

## Phase 8.4 — Premium experience and education timeline

- [x] Verify the Phase 8.3 merge base and main CI; create `feature/phase-8.4-experience-education` from synchronized `main`
- [x] Present the verified Coactive IT Solutions internship in an animated vertical timeline with its Travclicks context, employment type, dates, location, and supplied responsibilities
- [x] Redesign the B.Tech, Diploma, and Core Java certification cards while preserving verified institutions, CGPAs, dates, and certificate URL
- [x] Preserve the navy/mint design system, light theme, all existing sections and functionality; respect reduced-motion preferences
- [x] Verify desktop (1440×1000), tablet (768×1024), and mobile (390×844) layouts in dark and light themes; confirm no horizontal overflow or browser console errors
- [x] Verify reduced-motion emulation and capture desktop/mobile screenshots for Experience and Education in both themes under `docs/screenshots/phase-8-4/`
- [x] Run typecheck, lint, format check, tests, production build, and dependency audit
- [x] Push the feature branch, create PR #11 targeting `main`, and verify both Quality checks and Netlify header/redirect CI checks; Pages changed was neutral
- [x] Receive owner authorization to merge PR #11 after required checks pass; keep Netlify visibility/security unchanged and do not start Phase 8.5
- [x] Merge PR #11 as `c7e06e327cadc30b1d40a87c8b36b334c71fffc6`, verify post-merge CI, and synchronize clean local `main` with `origin/main`; the production URL returned HTTP 401 and Netlify's deployment API had no record for this commit

Deferred to Phase 8.7:

- [ ] Reduce unnecessary whitespace in the mobile education cards
- [ ] Improve the active navigation indicator for the Education section

## Phase 8.5 — Premium project showcase and case studies

- [x] Verify main CI and synchronize with `origin/main` at `c7e06e327cadc30b1d40a87c8b36b334c71fffc6`; create `feature/phase-8.5-premium-project-showcase`
- [x] Redesign WorkSync AI as the flagship and Bank Transaction System, Music Streaming Backend, and Imagify as responsive project cards
- [x] Add technology and architecture icons, restrained hover feedback, stronger project hierarchy, and concise verified descriptions
- [x] Redesign all four case-study pages while retaining verified architecture, features, status, and technology records
- [x] Keep only public verified repository links and omit unavailable demos; do not expose WorkSync AI source or change its repository visibility
- [x] Use text-first architecture summaries because no owner-approved project screenshots are available; do not fabricate product screens or metrics
- [x] Preserve routing, prerendered SEO, security configuration, themes, reduced-motion behavior, and contact functionality
- [x] Run all quality checks and verify all four direct routes and refreshes at desktop, tablet, and mobile sizes in both themes
- [x] Capture the Projects section and all four case-study pages in dark/light desktop/mobile screenshots under `docs/screenshots/phase-8-5/`
- [x] Prepare `docs/PHASE_8_5_REPORT.md`
- [x] Push the feature branch, open PR #12 targeting `main`, and verify both Quality checks, Netlify header/redirect checks, and a successful Deploy Preview; Pages changed was neutral
- [x] Receive owner authorization, merge PR #12 as `a225fe469300872b670b71998851ed4d048b39e7`, verify post-merge main CI, and synchronize local `main` with `origin/main`

## Phase 8.6 — Premium Contact & Footer Redesign

- [x] Create `feature/phase-8.6-premium-contact-footer` from synchronized `main` after verifying PR #12 merge and passing main CI
- [x] Redesign Contact with a responsive two-column layout, verified email/GitHub/LinkedIn channels, resume link, and refined contact form
- [x] Preserve Formspree endpoint validation, honeypot spam protection, existing field validation, and submission behavior
- [x] Add accessible focus states and animated validation, loading, success, and error feedback; respect reduced-motion preferences
- [x] Redesign the responsive footer with section navigation, verified social links, copyright, and Back to Top navigation
- [x] Run typecheck, lint, format check, tests (45), production build, and `npm audit` (0 vulnerabilities)
- [x] Verify desktop, tablet, and mobile in both themes; keyboard navigation, reduced motion, mocked Formspree success/failure, and browser console
- [x] Capture Contact and Footer screenshots at desktop and mobile sizes in both themes under `docs/screenshots/phase-8-6/`
- [x] Complete `docs/PHASE_8_6_REPORT.md`
- [x] Push `feature/phase-8.6-premium-contact-footer` and create [PR #13](https://github.com/mahimeshmukherjee87-glitch/My-portfolio/pull/13) targeting `main`
- [x] Verify both required GitHub `Quality checks`, Netlify header/redirect checks, neutral Pages changed status, and successful Deploy Preview
- [x] Merge PR #13 as `07cd0a5fe20e926c984eabded80b01eb3298bf19`, verify post-merge GitHub Actions Quality checks, and synchronize local `main` with `origin/main`
- [x] Investigate Netlify read-only status: merge check remains queued, no deployment record is available, and the production URL returns HTTP 401; keep visibility and security settings unchanged

## Phase 8.7 — Final Polish & Optimization

- [x] Verify PR #13 merge and passing post-merge main CI; synchronize clean local `main` at `07cd0a5fe20e926c984eabded80b01eb3298bf19` and create `feature/phase-8.7-final-polish-optimization`
- [x] Add Education to header and footer navigation and verify its active indicator while scrolling
- [x] Reduce mobile Education card height and improve skill-chip size and contrast
- [x] Fix mobile menu visibility timing so keyboard focus reaches links immediately while close animation remains intact
- [x] Run 80 production-browser route, viewport, and theme combinations; verify navigation, resume, mocked contact responses, keyboard, reduced motion, SEO, sitemap, robots, console, and network behavior
- [x] Capture desktop/mobile homepage and Education screenshots in both themes under `docs/screenshots/phase-8-7/`
- [x] Run Lighthouse against local production preview: desktop and mobile Performance, Accessibility, Best Practices, and SEO scores are 100 each
- [x] Finish `npm ci`, typecheck, lint, format check, tests, production build, and `npm audit`; document results in `docs/PHASE_8_7_REPORT.md`, README, and this roadmap
- [x] Push the feature branch, open [PR #14](https://github.com/mahimeshmukherjee87-glitch/My-portfolio/pull/14) targeting `main`, and verify both required `Quality checks`, Netlify header/redirect checks, neutral Pages changed status, and successful Deploy Preview on the implementation commit
- [x] Verify all required checks again after the final report update
- [ ] Wait for owner approval before merging or public launch; preserve security and Netlify visibility, and send no real contact email

## Phase 9.4 — Mobile compatibility and responsive optimization

- [x] Verify synchronized Phase 9.3 main and create a separate feature branch
- [x] Constrain the landscape mobile menu to the viewport and support internal touch scrolling and scroll reset
- [x] Support 280px foldable layouts, wrapping header text and scaling the coding constellation
- [x] Improve small-screen and coarse-pointer touch targets and form typography
- [x] Run repository quality gates, responsive browser matrix, narrow-device direct-route checks, and touch-navigation regression checks
- [x] Document the results in `docs/PHASE_9_4_REPORT.md`
- [ ] Publish the feature PR, verify required checks, and obtain owner merge approval
- [ ] Verify the merged main CI and live Netlify deployment without changing the plan, visibility, or security settings

## Phase 9.5 — Mobile coding constellation motion

- [x] Restore upright technology-label orbit animations on touch devices
- [x] Fit badges throughout the orbit on narrow and landscape layouts
- [x] Preserve reduced-motion preferences and disable touch parallax and decorative motion
- [x] Verify 36 touch viewport/theme combinations and local quality gates
- [ ] Verify PR checks and obtain owner approval before merge
- [ ] Verify post-merge CI and live Netlify production
