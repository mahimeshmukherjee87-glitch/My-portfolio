# Phase 9.4 — Mobile compatibility and responsive optimization

## Implementation

Based on synchronized main at `88a9e48376629a48dd7d303763f99c02840fe9ad`
after successful CI run 52975595818. Work is isolated on
`feature/phase-9.4-mobile-compatibility`.

- Bound the mobile navigation to the available dynamic viewport height,
  with a viewport-height fallback, internal vertical scrolling, non-shrinking
  links, and overscroll containment. Reopening resets the menu to its start.
- Removed the 320px root minimum width; the header wraps its brand name on
  narrow screens, narrow grids can shrink, and the constellation scales
  its labels and central symbol.
- Increased interactive button, header, navigation, and footer targets
  to at least 44px high on small screens and coarse pointers; contact
  inputs and submit use 48px minimum height.
- Contact input, select, and textarea text now uses 16px on phones and
  coarse pointers, including wide landscape phones. This improves text
  legibility and addresses the common small-font focus-zoom trigger on iOS;
  actual native Safari behavior has not been tested.
- Existing content, desktop mouse layout, reduced-motion behavior, themes,
  canonical routes, assets, Formspree integration, Netlify configuration, and
  security policies are preserved. No dependency or hosting plan change.

## Local checks

Typecheck, lint, format, 49 automated tests in 8 files, production build
(5 prerendered pages), and npm audit (0 vulnerabilities) passed. The menu
reset has an automated regression test. The local build uses the confirmed
canonical origin and a test-only Formspree endpoint; the latter is not
tracked or deployed. All form delivery checks intercepted the provider
request; no real email was sent.

## Browser verification

Chromium mobile emulation covered 21 viewport sizes, 5 pages, and both themes
(210 layout observations). The initial resize sweep found transient layout
viewport widening on four case-study pages when resizing from desktop
directly to 280px; each settled at 280px. The final narrow-header refinement
was built and independently verified using fresh contexts sized to 280,
320, 344, 360, and 1440px: all 50 route/theme combinations returned HTTP 200,
matched their intended layout and document widths, and showed no measured
horizontal overflow or console errors. The wider phone and tablet
observations also passed both themes and had no broken images.

| Verification                  | Result                                                 |
| ----------------------------- | ------------------------------------------------------ |
| 280px narrow viewport         | Full header name, both buttons, and no forced zoom-out |
| 568×320 landscape touch swipe | Menu scrolls 98px; underlying page stays at scroll 0   |
| Contact link in landscape     | Link within viewport after scroll; section navigates   |
| Reopen and Escape             | Menu scroll resets; Escape returns focus to toggle     |
| Primary mobile touch targets  | At least 44px high; input/select at least 48px high    |
| Contact fields                | 16px input text; four invalid-field errors; mock 200   |
| Resume                        | HTTP 200, PDF MIME type, correct PDF signature         |
| Theme and project routes      | Both themes; expected headings, no broken local assets |
| Desktop 1440px mouse layout   | Five routes, both themes, no horizontal overflow       |

Screenshots of the narrow hero, constellation, contact form, case studies,
and scrolled landscape menu were captured and visually inspected locally.
Device emulation is not certification for every physical device or native
mobile browser. The previous production Netlify tooling CSP warning was not
reproduced in the local preview; security policy was not relaxed.

## Delivery

Publish the reviewed changes through a feature-branch PR targeting main.
Confirm mandatory checks are successful, then wait for owner merge approval
before the production deployment. Recheck the live Netlify deployment and
mobile layout after merge. Keep Free plan, visibility, security settings,
and production environment variables unchanged.
