# Phase 8.4 — Premium experience and education timeline

## Status

Implementation is on `feature/phase-8.4-experience-education`, based on the
Phase 8.3 merge `34bdc647f5cb6d21b81711487b028deb488e8dd2`. The approved Phase
8.1 hero, Phase 8.2 navigation, Phase 8.3 About and Skills, and existing
portfolio functionality remain in place. No Netlify visibility or security
policy settings were changed. [PR #11](https://github.com/mahimeshmukherjee87-glitch/My-portfolio/pull/11)
is open; implementation commit `0e45eb6640ffeeeae836f566140af743beb78906`
passed its required checks. Merge awaits owner approval.

## Experience

- Reworked Experience as a vertical timeline with a numbered rail, mint
  milestone, and restrained reveal/line animation using the existing Framer
  Motion dependency.
- Presents the verified Software Trainee Intern — Backend Developer role at
  Coactive IT Solutions Private Limited, Internship type, May 2026 – December
  2026 dates, and Kolkata location.
- Shows Travclicks as the B2B Travel Management Platform project context and
  preserves the four supplied responsibilities covering platform workflows,
  manual functional testing, data validation, and backend application support.
- No achievements, performance metrics, or additional responsibilities were
  added.

## Education and certification

- Redesigned the Heritage Institute of Technology B.Tech and Ramakrishna
  Mission Shilpamandira Diploma cards with their supplied periods, locations,
  and CGPAs (6.69 and 7.6).
- Reworked the Core Java certification card while retaining the Internshala
  provider and verified certificate URL.
- Kept the content data-driven from the existing `education`, `experience`,
  and `certifications` records.

## Verification

| Check                  | Result                                                                                          |
| ---------------------- | ----------------------------------------------------------------------------------------------- |
| `npm run typecheck`    | Passed                                                                                          |
| `npm run lint`         | Passed                                                                                          |
| `npm run format:check` | Passed                                                                                          |
| `npm test`             | Passed — 44 tests across 8 files                                                                |
| `npm run build`        | Passed — five prerendered route documents                                                       |
| `npm audit`            | Passed — 0 vulnerabilities                                                                      |
| Desktop                | Chrome headless at 1440×1000, dark and light; both sections rendered and no horizontal overflow |
| Tablet                 | Chrome headless at 768×1024, dark and light; both sections rendered and no horizontal overflow  |
| Mobile                 | Chrome headless at 390×844, dark and light; both sections rendered and no horizontal overflow   |
| Reduced motion         | Emulated; preference detected and document scroll behavior resolved to `auto`                   |
| Browser console        | No application errors or exceptions during viewport/theme checks                                |

Screenshots are stored in [`docs/screenshots/phase-8-4/`](screenshots/phase-8-4/):

- [Desktop Experience, dark](screenshots/phase-8-4/desktop-experience-dark.png)
- [Desktop Experience, light](screenshots/phase-8-4/desktop-experience-light.png)
- [Desktop Education, dark](screenshots/phase-8-4/desktop-education-dark.png)
- [Desktop Education, light](screenshots/phase-8-4/desktop-education-light.png)
- [Mobile Experience, dark](screenshots/phase-8-4/mobile-experience-dark.png)
- [Mobile Experience, light](screenshots/phase-8-4/mobile-experience-light.png)
- [Mobile Education, dark](screenshots/phase-8-4/mobile-education-dark.png)
- [Mobile Education, light](screenshots/phase-8-4/mobile-education-light.png)

## Deferred refinements

These owner-reviewed, non-blocking refinements are recorded for Phase 8.7:

- Reduce unnecessary whitespace in mobile education cards.
- Improve the active navigation indicator for the Education section.

## Delivery

PR #11 targets `main`. On the reviewed commit, both GitHub Actions `Quality
checks` runs passed, Netlify redirect and header checks passed, and the Pages
changed check was neutral. GitHub reported the PR mergeable. Owner
authorization to merge after required checks pass has been provided. The
authorized merge and post-merge verification are the final delivery steps.
Keep Netlify visibility and security policies unchanged and do not start
Phase 8.5.
