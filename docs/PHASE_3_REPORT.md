# Phase 3 report

**Status:** Implementation and local/browser verification are complete. Phase 3 is on `feature/phase-3-skills-experience-education`; PR #3 targets `main` and is awaiting owner authorization before merge.

## Summary

- Reorganized personal skills into eight categorized cards with accessible category icons. TypeScript is not listed as a personal skill; the portfolio application remains TypeScript-based.
- Reworked professional experience into a responsive internship timeline with the supplied company, role, employment type, dates, location, Travclicks context, and responsibilities.
- Presented education in reverse chronological order with the supplied CGPAs and locations.
- Added a reusable certification card and a View Certificate link for the verified public Core Java training certificate.
- Preserved the Phase 1/2 navigation, photo, resume download, social links, projects, contact section, dark/light themes, and reduced-motion support.
- Added tests for Phase 3 content and retained tests for Phase 2 behavior.

## Content and certificate verification

- Skill groups: Programming Languages; Frontend Development; Backend & APIs; Databases; Testing & Quality Assurance; DevOps & Development Tools; Third-Party Integrations; Additional Exposure.
- Docker and Jest are listed under Additional Exposure, as they appear in the approved CV. No percentage ratings, years, or expertise levels are shown.
- The experience entry remains explicitly an internship at Coactive IT Solutions Private Limited. The project is listed as Travclicks — B2B Travel Management Platform. Responsibilities match the supplied details; no metrics or confidential information were added.
- Education lists the B.Tech at Heritage Institute of Technology (CGPA 6.69, Kolkata) before the Civil Engineering diploma at Ramakrishna Mission Shilpamandira (CGPA 7.6, Howrah).
- The supplied Google Drive certificate URL returned HTTP 200. Its download endpoint returned a one-page PDF, which was opened and visually checked; the document shows an Internshala Training Certificate of Training for Core Java. The portfolio does not display the certificate’s issue date or credential number.

## Quality checks

| Check                  | Result                                  |
| ---------------------- | --------------------------------------- |
| `npm ci`               | Passed; 232 packages, 0 vulnerabilities |
| `npm run typecheck`    | Passed                                  |
| `npm run lint`         | Passed                                  |
| `npm run format:check` | Passed                                  |
| `npm test`             | Passed; 13 tests                        |
| `npm run build`        | Passed                                  |

## Browser verification

Chrome headless checks covered 360, 390, 768, 1024, 1440, and 1920 px viewports. There was no horizontal overflow, clipped text, broken local assets, or browser console/network errors. Checks also covered both themes, reduced motion, mobile menu open/Escape/focus return, the profile photo, resume response/download link, skill categories, education and experience content, and certificate link attributes.

- Profile photo loaded from `/images/profile.webp` at 1200 × 899 with descriptive alt text.
- Resume returned HTTP 200 as `application/pdf`; both download links retained the correct path and `download` attribute.
- The certificate link points to the verified public Google Drive file and opens in a new tab.

## Screenshots

Full-page captures show each layout in both themes:

| Desktop dark                                                  | Desktop light                                                   |
| ------------------------------------------------------------- | --------------------------------------------------------------- |
| ![Phase 3 desktop dark](screenshots/phase-3-desktop-dark.png) | ![Phase 3 desktop light](screenshots/phase-3-desktop-light.png) |

| Mobile dark                                                 | Mobile light                                                  |
| ----------------------------------------------------------- | ------------------------------------------------------------- |
| ![Phase 3 mobile dark](screenshots/phase-3-mobile-dark.png) | ![Phase 3 mobile light](screenshots/phase-3-mobile-light.png) |

Desktop captures are 1425 × 6744 px from a 1440 px viewport. Mobile captures are 390 × 9776 px.

## GitHub workflow and review

- Base: synchronized `main` at `7c09bd0` with successful main CI before branching.
- Feature branch: `feature/phase-3-skills-experience-education`.
- [PR #3](https://github.com/mahimeshmukherjee87-glitch/My-portfolio/pull/3) targets `main`.
- Final review checks centralized content, no TypeScript in personal skills, timeline and academic details, certificate URL behavior, responsive styling, reduced motion, and retained Phase 2 functionality.
- Merge status: not merged. Owner authorization is required before merge; repository protection rules remain in force.

## Files changed

- `src/components/sections/SkillsSection.tsx`
- `src/components/sections/ExperienceSection.tsx`
- `src/components/sections/EducationSection.tsx`
- `src/components/sections/CertificationCard.tsx`
- `src/data/skills.ts`, `experience.ts`, `education.ts`, and `certifications.ts`
- `src/types/portfolio.ts`, `src/tests/App.test.tsx`, and `src/styles/global.css`
- `README.md`, `docs/ROADMAP.md`, this report, and four Phase 3 screenshots

Phase 4 has not started.
