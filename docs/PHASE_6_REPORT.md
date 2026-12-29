# Phase 6 — SEO, Security, Performance, and Production Readiness

## Status

Phase 6 implementation and local verification are complete on
`feature/phase-6-production-optimization`. [PR #6](https://github.com/mahimeshmukherjee87-glitch/My-portfolio/pull/6)
is open against `main`. The changes have not been deployed or merged. Current CI
status and review are tracked on the pull request.

## SEO and route rendering

- The home page and all four case studies are prerendered as production HTML.
  Direct requests and refreshes return route-specific headings and metadata.
- Each route has a unique title and description, Open Graph and Twitter
  metadata, and the applicable `Person` or `CreativeWork` JSON-LD.
- `robots.txt` is generated for every build. Canonical links, absolute social
  image URLs, `og:url`, and `sitemap.xml` are generated only when
  `VITE_SITE_URL` contains a confirmed HTTPS production origin. No deployment
  domain has been provided, so those URLs and the sitemap are currently omitted.
- All four case-study routes scored 100 in Lighthouse SEO. The homepage scored
  100 on mobile and desktop.
- The browser preview handles extensionless case-study paths and serves their
  prerendered documents. `public/_redirects` includes the matching Netlify
  rewrites before its general SPA fallback.

## Performance measurements

Lighthouse 13.9.1 was run against the production preview. The baseline figures
were captured before Phase 6 on the same project; the later figures are from the
finished production build. Scores are out of 100. Timings are milliseconds and
transfer weight is bytes.

| Device  | Stage    | Performance | Accessibility | Best practices | SEO |   FCP |   LCP |      CLS | TBT | Transfer |
| ------- | -------- | ----------: | ------------: | -------------: | --: | ----: | ----: | -------: | --: | -------: |
| Mobile  | Baseline |          98 |           100 |            100 |  92 | 1,609 | 1,609 |        0 | 131 |  269,089 |
| Mobile  | Phase 6  |         100 |           100 |            100 | 100 |   954 |   954 |        0 |  70 |  202,355 |
| Desktop | Baseline |         100 |           100 |            100 |  92 |   602 |   602 | 0.000245 |   0 |  269,089 |
| Desktop | Phase 6  |         100 |           100 |            100 | 100 |   378 |   398 |        0 |   0 |  202,355 |

The measured transfer weight fell by about 24.8%. The browser no longer
requests Google Fonts; the existing system font stack is used, so no font
license or third-party font request is introduced. The hero photo remains eager
and high priority. Project gallery images are lazy loaded and have intrinsic
dimensions.

| Production asset                |  Raw size | Gzip size |
| ------------------------------- | --------: | --------: |
| Shared entry JavaScript         | 241.26 kB |  76.14 kB |
| Homepage chunk                  | 173.26 kB |  58.92 kB |
| Project page chunk              |   4.56 kB |   1.36 kB |
| Shared project technology chunk |   3.18 kB |   1.29 kB |
| CSS                             |  45.49 kB |   8.97 kB |

The homepage’s complete JavaScript is comparable to the prior bundle, while
case-study routes no longer need the 173 kB homepage chunk. The larger overall
transfer reduction came from removing the external font requests.

## Security review

- `npm audit` reported 0 vulnerabilities: 0 critical, 0 high, 0 moderate, and
  0 low.
- `.env.local` remains ignored and untracked. It contains the public Formspree
  form endpoint, which is a browser-facing form identifier rather than a secret.
  `.env.example` contains blank values. No private credentials or API keys were
  found in tracked source or build output.
- No `dangerouslySetInnerHTML` use was found. External links opened in a new tab
  use `rel="noreferrer"`.
- The existing contact adapter accepts only the expected HTTPS Formspree form
  URL. Form validation, provider failures, rate limiting, duplicate submissions,
  and missing configuration are covered by mocked automated tests. No real
  message was sent during Phase 6.
- Only the already-approved profile photo and CV are public personal assets.
  The approved CV includes its existing contact details; review found no
  government ID, date of birth, or street address. No additional private assets
  were added.
- The CSP allows same-origin resources and the Formspree connection/form action.
  It blocks plugins, framing, and other origins. Google Fonts is no longer
  needed. `X-Content-Type-Options`, `Referrer-Policy`, and `Permissions-Policy`
  are also prepared.
- These headers were verified on the local production preview. The matching
  Netlify-style `public/_headers` file is prepared, but no production host is
  selected and no production response has been checked.

## Accessibility and browser regression

The production preview was checked on the homepage and four project routes at
360, 390, 768, 1024, 1440, and 1920 pixels in both themes (60 route/theme/
viewport combinations). No horizontal overflow, missing image alt text, unsafe
external links, failed required requests, or browser console errors were found.
The profile photo loaded successfully at each applicable viewport.

Manual keyboard checks confirmed the skip link receives first focus, the mobile
menu opens, Escape closes it and restores focus, and browser back navigation
returns to the homepage. The contact form controls have associated labels; the
form’s response and validation states use status or alert announcements. Reduced
motion support remains in place. Lighthouse’s automated homepage accessibility
score was 100 on mobile and desktop. These checks are not a formal WCAG
conformance certification.

Production preview checks also confirmed the CV request returns HTTP 200 with
`application/pdf`, the download link is present, the certification link is
present, direct case-study routes render their expected heading, and the
Formspree integration reports its configured state. Form submission itself was
tested with mocks, not by sending another email.

## CI maintenance

The application uses Node.js 24. The previous Node 20 deprecation notice came
from GitHub Actions runtime versions on `actions/checkout@v4` and
`actions/setup-node@v4`, not from the application’s Node version. The workflow
now pins `actions/checkout@v7.0.1` and `actions/setup-node@v7.1.0`, which use the
supported Node 24 action runtime. Both push and pull-request Quality checks
passed on commit `847e185`; their logs contained no Node 20 runtime warning and
no `punycode` deprecation notice. Current latest status is tracked on
[PR #6](https://github.com/mahimeshmukherjee87-glitch/My-portfolio/pull/6).

Official references checked for the action update:

- [GitHub: Node 20 is no longer available in GitHub Actions](https://blog.github.com/changelog/2026-09-23-node-20-is-no-longer-available-in-github-actions/)
- [actions/checkout changelog](https://github.com/actions/checkout/blob/main/CHANGELOG.md)
- [actions/setup-node releases](https://github.com/actions/setup-node/releases)

## Local checks

| Check                  | Result                                                     |
| ---------------------- | ---------------------------------------------------------- |
| `npm ci`               | Completed from the lockfile (232 packages)                 |
| `npm run typecheck`    | Passed                                                     |
| `npm run lint`         | Passed                                                     |
| `npm run format:check` | Passed                                                     |
| `npm test`             | Passed — 37 tests across 5 files                           |
| `npm run build`        | Passed — 5 prerendered routes                              |
| `npm audit`            | Passed — 0 vulnerabilities                                 |
| Lighthouse             | Passed — scores and metrics above                          |
| Production preview     | Passed — routes, assets, headers, browser regression above |

## Screenshots

- [Home, desktop, dark](screenshots/phase6-home-desktop-dark.png)
- [Home, desktop, light](screenshots/phase6-home-desktop-light.png)
- [Home, mobile, dark](screenshots/phase6-home-mobile-dark.png)
- [Home, mobile, light](screenshots/phase6-home-mobile-light.png)
- [WorkSync AI case study, desktop, dark](screenshots/phase6-worksync-ai-desktop-dark.png)
- [WorkSync AI case study, mobile, dark](screenshots/phase6-worksync-ai-mobile-dark.png)

## Remaining production setup

- Confirm the public deployment origin and set `VITE_SITE_URL` in the build
  environment to enable production canonicals, absolute social images, and the
  sitemap.
- Select the production host, apply and verify the prepared headers and route
  rewrites there, and configure `VITE_CONTACT_FORM_ENDPOINT` in its environment.
- Supply approved project screenshots before replacing the text-first project
  gallery fallbacks.
- Run the final live-domain checks after deployment. Phase 7 has not started.
