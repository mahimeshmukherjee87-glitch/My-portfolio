# Production readiness

Phase 6 prepares the portfolio for a production host without publishing it.
The deployment provider and public site URL remain unconfirmed.

## Ready in the repository

- Homepage and four case-study routes are prerendered with route-specific
  titles, descriptions, social metadata, and structured data.
- The production preview serves the route documents directly, including
  extensionless project paths and browser refreshes.
- `robots.txt` is included. Sitemap and canonical generation are gated on a
  valid, confirmed `VITE_SITE_URL`; no local or placeholder URL is emitted.
- Local system fonts remove the previous blocked Google Fonts dependency.
- Responsive browser checks passed at 360, 390, 768, 1024, 1440, and 1920 pixels
  in both themes. Lighthouse homepage scores were 100 for all four categories
  on both mobile and desktop.
- The approved profile photograph and CV render from their existing public
  paths. Contact form validation and provider behavior are covered by mocked
  tests, and the existing user-confirmed email delivery is recorded in the
  Phase 5 report.
- Dependency audit is clean. `.env.local` is ignored and is not tracked.
- Netlify-compatible headers and rewrites are prepared in `public/_headers` and
  `public/_redirects`. Preview applies the same security headers locally.

## Required before public deployment

- Confirm the production hostname. Set `VITE_SITE_URL` to its HTTPS origin in
  the host build environment, then verify canonical URLs, social image URLs,
  and the generated sitemap.
- Set `VITE_CONTACT_FORM_ENDPOINT` in the host build environment. The endpoint
  is intentionally public browser configuration; never place private secrets
  in a `VITE_` variable.
- Select the host and confirm its rewrite and header syntax. Verify that all
  five prerendered HTML documents remain reachable at their intended URLs,
  static assets are not rewritten, the CSP permits Formspree, and all prepared
  headers are present on actual production responses.
- Provide approved project screenshots if they are to appear in the case-study
  galleries. No project screenshots were supplied, so the current text-first
  fallbacks remain.
- After an authorized deployment in a future phase, repeat route, download,
  contact, accessibility, browser-console, and Lighthouse checks on the live
  origin.

## Deployment state

No public deployment has been made. No production URL or host-specific active
configuration has been asserted. Phase 7 has not started.
