# Phase 8.1 — Premium homepage hero redesign

## Status

Implementation is on `feature/phase-8.1-premium-hero-redesign`, based on
Phase 7 merge `2e44cf5a4f612924332d636d8069ca8adc174fb2`. It is open for
owner review in [PR #8](https://github.com/mahimeshmukherjee87-glitch/My-portfolio/pull/8).
The owner-confirmed
production origin is `https://my-portfolio-mahimesh.netlify.app`; it is used by
the ignored local `.env.local` for build-time canonical and sitemap output.
This work has not been merged or deployed, and no Netlify account or project
settings were changed.

The repository's original `public/images/profile.webp` was compared with
`main` by SHA-256 and is unchanged. It remains available for future use and is
not displayed in the hero.

## Hero and visual system

- Added reusable dark navy and mint-green tokens and a readable light theme.
- Rebuilt only the homepage hero around the requested role, introduction,
  opportunity status, core technologies, project/CV/contact actions, and
  GitHub and LinkedIn links.
- Added a compact desktop-only hero rhythm above the mobile breakpoint and
  tightened the summary copy so the project and CV actions can sit higher in
  standard laptop viewports. The existing mobile spacing rules are unchanged.
- Replaced the hero photograph presentation with an original coding
  constellation: central code symbol, React, Node.js/API, MongoDB, and Git
  labels, connecting lines, and restrained particle movement.
- CSS handles the orbit and line motion. Reduced-motion styles make the
  graphic static, touch devices pause orbit motion, and pointer response runs
  only for mouse input without reduced-motion preference.
- The approved CV remains downloadable. No public-distribution approval
  notice is present; an automated assertion covers its absence.
- About, skills, experience, education, projects, case studies, contact form,
  profile asset, SEO data, Netlify files, and security configuration remain in
  place.

## Verification

| Check                          | Result                                                                                                                                                             |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `npm ci`                       | Passed — 232 packages installed; no vulnerabilities reported by install                                                                                            |
| `npm run typecheck`            | Passed                                                                                                                                                             |
| `npm run lint`                 | Passed                                                                                                                                                             |
| `npm run format:check`         | Passed                                                                                                                                                             |
| `npm test`                     | Passed — 41 tests across 7 files                                                                                                                                   |
| `npm run build`                | Passed — five prerendered route documents                                                                                                                          |
| `npm audit`                    | Passed — 0 vulnerabilities                                                                                                                                         |
| Dependency advisory            | Updated `minimatch` 11.0.22 to 11.0.31 and its compatible transitive dependency; clean install and audit report 0 vulnerabilities                                  |
| Local production preview       | Homepage and all four case-study paths returned HTTP 200 with prerendered headings                                                                                 |
| Static assets                  | Profile WebP, approved CV PDF, `robots.txt`, `sitemap.xml`, `_headers`, and `_redirects` were present in `dist`; profile and CV returned HTTP 200 from preview     |
| SEO output                     | Five route-specific canonical URLs and structured data were emitted using the owner-supplied origin; sitemap contains all five routes and `robots.txt` links to it |
| Automated interaction coverage | Theme switching, keyboard-reachable mobile navigation, mouse response, and static touch/reduced-motion pointer behavior passed                                     |
| Profile asset preservation     | SHA-256 matches `main`                                                                                                                                             |

## Browser and screenshot limitation

The local headless Chrome 159 renderer crashed with `Inspector.targetCrashed`
before it could render the local Vite preview. As a result, visual desktop and
mobile review, browser-console inspection, and the four requested screenshots
could not be completed in this environment. No screenshot files are claimed
or included. Automated tests cover the theme, keyboard menu, pointer, and
reduced-motion behavior; they do not replace visual browser verification.

## Delivery state

On implementation commit `abe3a634d395e21c6637b5578c8276d63dd3a823`, both
GitHub Actions `Quality checks` runs passed. Netlify redirect and header checks
passed, and the Pages changed job completed neutral. Every subsequent push to
PR #8 triggers checks for its new head; use the PR for current status. No
merge, manual production deployment, Netlify visibility change, paid service,
or Phase 8.2 work was started.
