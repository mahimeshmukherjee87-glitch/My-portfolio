# Phase 2 report

**Status:** Photo integration and local/browser verification are complete. The CV is held out of the public branch pending confirmation of public distribution and correction of one broken project link. PR #2 is open and unmerged; CI for this update will be checked after push.

## Summary

- Reworked the hero around Mahimesh Mukherjee’s verified professional title, location, and recruiter-focused introduction.
- Added project, resume, and contact actions plus the verified GitHub and LinkedIn profiles.
- Converted the user-approved supplied profile photo to optimized WebP and wired it into the existing hero image slot. The fallback placeholder remains available when no image URL is configured.
- Expanded About with the supplied B.Tech background, internship work, MERN projects, and focus areas. No experience, testimonials, or performance figures were added.
- Improved sticky navigation with active-section state, responsive menu behavior, Escape support, and return of keyboard focus to the menu toggle.
- Preserved the dark/light theme, reduced-motion behavior, existing sections, TypeScript architecture, and project links.
- Added a local SVG favicon and UI tests for the new navigation and profile content.

## Assets and verified links

- Profile photo: the attached approved JPEG was converted without cropping or generated edits to `public/images/profile.webp` (1200 × 899, 43,206 bytes; about 43% smaller). `profile.photoUrl` points to `/images/profile.webp`; the hero uses descriptive alt text and responsive sizing.
- CV: the referenced PDF opens locally as a one-page document. It contains expected email and phone contact details; no home-address, birth-date, government-ID, family-status, or marital-status labels were detected. It has eight link annotations: four GitHub links, one LinkedIn link, one Google Drive link, email, and phone.
- Link checks found the PDF's WorkSync AI GitHub target returns 404. The other three GitHub targets returned 206 for a one-byte range request, the Drive link returned 200, and LinkedIn returned 999 to automated requests. The PDF's WorkSync target needs correction before publication.
- The request asked to confirm public-distribution approval. The PDF has not been copied to the repository, `profile.resumeUrl` remains `null`, and Download Resume remains disabled until that confirmation.
- Prepared resume path: `public/resume/Mahimesh_Mukherjee_CV.pdf`. After confirmation, add the approved CV there and set `profile.resumeUrl` to `/resume/Mahimesh_Mukherjee_CV.pdf`.
- `public/resume/` remains present with an empty `.gitkeep` marker. No PDF content has been published.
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
| `npm test`             | Passed; 8 tests                                             |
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

Additional checks passed for dark/light theme switching, approved photo rendering, fallback placeholder rendering, future resume URL configuration, working GitHub and LinkedIn destinations, active-section updates while scrolling, mobile menu open/close, Escape handling and focus return, closing after link selection, and `prefers-reduced-motion` behavior. The local CV opened in Chrome; portfolio resume downloading remains unverified while the PDF is held out of the public branch.

## Screenshots

Captured at 1440 × 1000 (desktop) and 390 × 1200 (mobile).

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
- Earlier branch push and pull-request runs passed: [push CI 52119505370](https://github.com/mahimeshmukherjee87-glitch/My-portfolio/actions/runs/52119505370) and [PR CI 52119613909](https://github.com/mahimeshmukherjee87-glitch/My-portfolio/actions/runs/52119613909). Check the [current PR](https://github.com/mahimeshmukherjee87-glitch/My-portfolio/pull/2) for required checks on the latest update before merge.
- Code review found no blocking issues. Merge status: not merged; owner approval is still required.

## Files changed

- `src/components/sections/HeroSection.tsx`
- `src/components/sections/AboutSection.tsx`
- `src/components/layout/Navbar.tsx`
- `src/data/profile.ts` and `src/types/portfolio.ts`
- `src/styles/global.css`
- `src/tests/App.test.tsx`
- `index.html`, `public/favicon.svg`, `public/images/profile.webp`, `public/resume/.gitkeep`, `README.md`, and `docs/ROADMAP.md`
- Four screenshots under `docs/screenshots/`

## Phase 3 input

Phase 3 has not started. It will need approved project screenshots, verified project demo or case-study URLs, and deployment/contact-backend decisions. CV publication approval and its broken WorkSync AI link remain Phase 2 work.
