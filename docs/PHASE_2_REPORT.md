# Phase 2 report

**Status:** The approved profile photo and CV are integrated. The CV download is enabled. The unavailable WorkSync AI repository link was removed from the CV and portfolio; its visibility was not changed. PR #2 remains subject to required CI and repository branch protection.

## Summary

- Reworked the hero around Mahimesh Mukherjee’s verified professional title, location, and recruiter-focused introduction.
- Added project, resume, and contact actions plus the verified GitHub and LinkedIn profiles.
- Converted the supplied approved profile photo to optimized WebP and wired it into the hero image slot. The fallback placeholder remains available when no image URL is configured.
- Added the approved CV at `public/resume/Mahimesh_Mukherjee_CV.pdf` and enabled the Download Resume links.
- Removed the unavailable WorkSync AI hyperlink from the CV without changing its visible content, page layout, or page content stream. Removed the same unavailable repository link from the WorkSync AI project card while retaining its project information.
- Expanded About with the supplied B.Tech background, internship work, MERN projects, and focus areas. No experience, testimonials, or performance figures were added.
- Improved sticky navigation with active-section state, responsive menu behavior, Escape support, and return of keyboard focus to the menu toggle.
- Preserved dark/light themes, reduced-motion behavior, existing sections, and the TypeScript architecture.

## Assets and link verification

- Profile photo: `public/images/profile.webp` is the approved supplied image converted without cropping or generated edits (1200 × 899, 43,206 bytes). `profile.photoUrl` points to `/images/profile.webp`; the hero uses responsive sizing and descriptive alt text.
- CV: the supplied approved one-page PDF is saved to `public/resume/Mahimesh_Mukherjee_CV.pdf`; `profile.resumeUrl` points to `/resume/Mahimesh_Mukherjee_CV.pdf`. The file remains readable, and its page text, content stream, and dimensions are unchanged from the supplied PDF.
- The PDF originally contained eight link annotations. The WorkSync AI target `https://github.com/mahimeshmukherjee87-glitch/WorkSync-AI-` returns GitHub API 404 to an unauthenticated public request, so the link was removed. This does not distinguish a private repository from a missing repository. No visibility change was made. The visible CV text was preserved.
- Seven CV links remain: the GitHub profile, Bank Transaction System repository, Imagify repository, LinkedIn profile, Google Drive file, email, and phone. Public checks returned 200 for the GitHub profile and both project repositories, and 200 for the Drive URL. LinkedIn rejects automated requests (999 on GET / 405 on HEAD), so automated access could not be confirmed. Email and phone links use the supplied CV contact details.
- The matching WorkSync AI source button is absent from the portfolio because its target is unavailable to public visitors. The project description and feature details remain visible; no alternative URL was invented.
- The CV contains expected email and phone contact details. The prior review found no home-address, birth-date, government-ID, family-status, or marital-status labels.

## Local quality checks

| Check                  | Result          |
| ---------------------- | --------------- |
| `npm run typecheck`    | Passed          |
| `npm run lint`         | Passed          |
| `npm run format:check` | Passed          |
| `npm test`             | Passed; 9 tests |
| `npm run build`        | Passed          |

## Browser verification

Chrome headless was driven through the DevTools protocol. Viewport checks found no horizontal overflow or clipped text. The browser reported no console errors or failed local asset requests.

| Viewport | Horizontal overflow | Clipped text | Responsive menu             |
| -------: | :-----------------: | :----------: | --------------------------- |
|   360 px |        None         |     None     | Visible                     |
|   390 px |        None         |     None     | Visible                     |
|   768 px |        None         |     None     | Hidden; desktop links shown |
|  1024 px |        None         |     None     | Hidden; desktop links shown |
|  1440 px |        None         |     None     | Hidden; desktop links shown |
|  1920 px |        None         |     None     | Hidden; desktop links shown |

Checks include dark/light theme switching, profile photo rendering, placeholder fallback, the actual CV response and browser download, active-section updates, mobile menu open/close, Escape handling and focus return, closing after link selection, and `prefers-reduced-motion` behavior. The rendered PDF opens in the browser. The automated CV download test verifies both download anchors and the PDF signature.

## Screenshots

Captured at 1440 × 1000 (desktop) and 390 × 1200 (mobile), in both themes.

| Desktop dark                                                | Desktop light                                                 |
| ----------------------------------------------------------- | ------------------------------------------------------------- |
| ![Desktop dark theme](screenshots/phase-2-desktop-dark.png) | ![Desktop light theme](screenshots/phase-2-desktop-light.png) |

| Mobile dark                                               | Mobile light                                                |
| --------------------------------------------------------- | ----------------------------------------------------------- |
| ![Mobile dark theme](screenshots/phase-2-mobile-dark.png) | ![Mobile light theme](screenshots/phase-2-mobile-light.png) |

## GitHub workflow and review

- Feature branch: `feature/phase-2-homepage-about`.
- [PR #2](https://github.com/mahimeshmukherjee87-glitch/My-portfolio/pull/2) targets `main`.
- Earlier branch and PR CI runs passed. The latest CI status is linked from PR #2 and will be reported with the final commit details.
- The final review covers the profile and resume paths, PDF hyperlink removal, unavailable WorkSync source link, responsive photo, and updated tests. Owner authorization to merge after all mandatory checks pass and no blocking issues remain has been received. Repository protection rules remain in force.

## Files changed in Phase 2

- `src/components/sections/HeroSection.tsx`, `AboutSection.tsx`, and `src/components/layout/Navbar.tsx`
- `src/data/profile.ts`, `src/data/projects.ts`, and `src/types/portfolio.ts`
- `src/styles/global.css` and `src/tests/App.test.tsx`
- `public/images/profile.webp`, `public/resume/Mahimesh_Mukherjee_CV.pdf`, and `public/favicon.svg`
- `README.md`, `docs/ROADMAP.md`, and this report
- Four screenshots under `docs/screenshots/`

## Phase 3

Phase 3 has not started. It will need approved project screenshots, verified public project/demo or case-study URLs, and deployment/contact-backend decisions.
