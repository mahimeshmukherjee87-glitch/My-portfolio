# Phase 2 report

**Status:** Implementation, local/browser verification, PR creation, and PR CI are complete. The PR is open and awaiting owner review; it has not been merged.

## Summary

- Reworked the hero around Mahimesh Mukherjee’s verified professional title, location, and recruiter-focused introduction.
- Added project, resume, and contact actions plus the verified GitHub and LinkedIn profiles.
- Kept the requested professional profile-photo placeholder. The referenced old photo was not published.
- Expanded About with the supplied B.Tech background, internship work, MERN projects, and focus areas. No experience, testimonials, or performance figures were added.
- Improved sticky navigation with active-section state, responsive menu behavior, Escape support, and return of keyboard focus to the menu toggle.
- Preserved the dark/light theme, reduced-motion behavior, existing sections, TypeScript architecture, and project links.
- Added a local SVG favicon and UI tests for the new navigation and profile content.

## Assets and verified links

- Profile photo: an old image was referenced, but the request was to keep a temporary placeholder. The photo was not copied or published.
- CV: a PDF was referenced but not identified as approved for public distribution. `profile.resumeUrl` remains `null`, and Download Resume is disabled.
- Prepared photo path: `public/images/profile.webp`. Set `profile.photoUrl` to `/images/profile.webp` after the approved photo is added.
- Prepared resume path: `public/resume/Mahimesh_Mukherjee_CV.pdf`. Set `profile.resumeUrl` to `/resume/Mahimesh_Mukherjee_CV.pdf` after the approved CV is added.
- Both public folders are present with empty `.gitkeep` markers. No unapproved image or PDF content was copied.
- GitHub: [Mahi-06-24](https://github.com/Mahi-06-24)
- LinkedIn: [Mahimesh Mukherjee](https://www.linkedin.com/in/mahimesh-mukherjee-149428212/)
- Email: `mahimeshmukherjee8@gmail.com`
- WorkSync AI repository and other existing project URLs are preserved.

## Local quality checks

| Check                  | Result                                                      |
| ---------------------- | ----------------------------------------------------------- |
| `npm ci`               | Passed; 232 packages installed, no reported vulnerabilities |
| `npm run typecheck`    | Passed                                                      |
| `npm run lint`         | Passed                                                      |
| `npm run format:check` | Passed                                                      |
| `npm test`             | Passed; 7 tests                                             |
| `npm run build`        | Passed                                                      |

## Browser verification

Chrome headless was driven through the DevTools protocol. Viewport checks found no horizontal overflow or clipped text. The browser reported no console errors or failed network responses after the favicon was added.

| Viewport | Horizontal overflow | Clipped text | Responsive menu             |
| -------: | :-----------------: | :----------: | --------------------------- |
|   360 px |        None         |     None     | Visible                     |
|   390 px |        None         |     None     | Visible                     |
|   768 px |        None         |     None     | Hidden; desktop links shown |
|  1024 px |        None         |     None     | Hidden; desktop links shown |
|  1440 px |        None         |     None     | Hidden; desktop links shown |
|  1920 px |        None         |     None     | Hidden; desktop links shown |

Additional checks passed for dark/light theme switching, placeholder rendering, the future photo and resume configuration paths, working GitHub and LinkedIn destinations, active-section updates while scrolling, mobile menu open/close, Escape handling and focus return, closing after link selection, and `prefers-reduced-motion` behavior. The placeholder rendered without broken image requests.

## Screenshots

Captured at 1440 × 1000 (desktop) and 390 × 844 (mobile).

| Desktop dark                                                | Desktop light                                                 |
| ----------------------------------------------------------- | ------------------------------------------------------------- |
| ![Desktop dark theme](screenshots/phase-2-desktop-dark.png) | ![Desktop light theme](screenshots/phase-2-desktop-light.png) |

| Mobile dark                                               | Mobile light                                                |
| --------------------------------------------------------- | ----------------------------------------------------------- |
| ![Mobile dark theme](screenshots/phase-2-mobile-dark.png) | ![Mobile light theme](screenshots/phase-2-mobile-light.png) |

## GitHub workflow

- Starting point: clean `main`, synchronized to `origin/main` at `2d770c0`.
- Latest `main` CI run before Phase 2: [CI run 51265104173](https://github.com/mahimeshmukherjee87-glitch/My-portfolio/actions/runs/51265104173), completed successfully on `2d770c0`.
- Feature branch: `feature/phase-2-homepage-about`.
- Initial feature and report commits: `dfe4a10` (`feat: refine homepage, about and navigation`) and `937f1a5` (`docs: report phase 2 implementation and browser checks`).
- [PR #2](https://github.com/mahimeshmukherjee87-glitch/My-portfolio/pull/2) targets `main` and is open.
- Both the branch push and pull-request runs passed: [push CI 52119505370](https://github.com/mahimeshmukherjee87-glitch/My-portfolio/actions/runs/52119505370) and [PR CI 52119613909](https://github.com/mahimeshmukherjee87-glitch/My-portfolio/actions/runs/52119613909).
- Code review found no blocking issues. Merge status: not merged; owner approval is still required.

## Files changed

- `src/components/sections/HeroSection.tsx`
- `src/components/sections/AboutSection.tsx`
- `src/components/layout/Navbar.tsx`
- `src/data/profile.ts` and `src/types/portfolio.ts`
- `src/styles/global.css`
- `src/tests/App.test.tsx`
- `index.html`, `public/favicon.svg`, `README.md`, and `docs/ROADMAP.md`
- Prepared `public/images/` and `public/resume/` directories with empty markers
- Four screenshots under `docs/screenshots/`

## Phase 3 input

Phase 3 has not started. It will need the latest approved CV and public-distribution decision, the supplied profile photograph, approved project screenshots, and any verified project demo or case-study URLs. Deployment and contact-backend decisions can be made when that phase is scoped.
