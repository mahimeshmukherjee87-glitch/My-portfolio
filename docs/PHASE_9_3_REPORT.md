# Phase 9.3 — Final SEO and live performance verification

## Status

Prepared locally on `feature/phase-9.3-canonical-url-consistency` from
`main` at `e08434af01f576a18067a99095873c18d98d716d`. The production
site is still serving the existing deployment. No remote branch, PR, merge,
new deployment, plan change, or site/security setting change has been made.
GitHub publishing requires authenticated repository access.

## Phase 9.2 production findings

- Homepage and all four case-study routes, the resume PDF, sitemap, robots,
  favicon, and profile WebP were accessible without signing in.
- Production security headers were present; HTTP redirected to HTTPS.
- The live contact form accepted the labelled test inquiry, and the owner
  confirmed receipt in Gmail. No additional real inquiry was sent in Phase 9.3.
- Netlify redirects the non-trailing-slash project URLs to directory-index
  URLs with a trailing slash. Prior canonical and sitemap entries pointed to
  the redirecting URLs.

## Implementation

- Prefer trailing-slash project URLs in internal links and route metadata.
- Derive canonical URL and structured-data URL from the preferred route,
  not its incoming alias. Keep both route variants working.
- Generate sitemap entries from the same canonical metadata, and fail the
  build if a configured prerendered route unexpectedly has no canonical URL.
- Canonicalize the homepage document alias to the root. Omit canonicals for
  unknown routes.
- Preserve the four Netlify rewrites, all security headers, assets, form
  integration, approved content, and visual design. No dependency changes.

## Quality checks

| Check            | Result                                                                                                                 |
| ---------------- | ---------------------------------------------------------------------------------------------------------------------- |
| npm ci           | Passed                                                                                                                 |
| Typecheck        | Passed                                                                                                                 |
| Lint             | Passed                                                                                                                 |
| Format check     | Passed                                                                                                                 |
| Tests            | Passed — 48 tests across 8 files                                                                                       |
| Production build | Passed — 5 prerendered routes                                                                                          |
| npm audit        | 0 vulnerabilities                                                                                                      |
| Generated output | All five canonical URLs match og:url, JSON-LD, sitemap and preferred homepage project links; robots references sitemap |

The build used the confirmed production site URL. The actual production
deployment has not been updated with these changes.

## Live Lighthouse baseline

Lighthouse 13.9.1 successfully audited the currently deployed public homepage
on 31 December 2026. These are lab measurements against the pre-fix live
deployment, not the local build or post-merge results.

| Device  | Performance | Accessibility | Best practices | SEO |    LCP | CLS |    TBT |
| ------- | ----------: | ------------: | -------------: | --: | -----: | --: | -----: |
| Mobile  |          79 |           100 |             92 | 100 | 989 ms |   0 | 621 ms |
| Desktop |          95 |           100 |             92 | 100 | 375 ms |   0 |   0 ms |

Best-practices deductions were for a blocked inline script in `about:srcdoc`
and the associated CSP inspector issue. The live audit also observed
Netlify's public HUD script. Do not weaken CSP to silence the warning.
Investigate the badge/tooling and measure again before making further
performance or host setting changes. The mobile measurement flagged long
main-thread tasks; this is a single lab run, not a real-user metric.

## Remaining acceptance

- Publish the local branch through an authenticated GitHub account and
  open a PR against main. Obtain owner review and pass all required CI
  checks before merge.
- Verify the new Netlify production deploy, check canonical URL redirects,
  compare the five live canonical/OG/JSON-LD/sitemap URLs, and repeat mobile
  and desktop Lighthouse from the deployed update.
- Keep Netlify Free, public production and private preview settings,
  security policies, and Formspree configuration unchanged. Do not send
  further test messages without owner approval.
