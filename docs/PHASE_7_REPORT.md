# Phase 7 — Vercel deployment preparation

## Status

Phase 6 preflight passed: PR #6 is merged, the latest main CI run passed, and
local `main` was clean and synchronized at merge commit `624bf3660eaed67bacb13e7b1c8373b12628b0ff`.
This work is on `feature/phase-7-production-deployment`.

PR #7 is open at
[github.com/mahimeshmukherjee87-glitch/My-portfolio/pull/7](https://github.com/mahimeshmukherjee87-glitch/My-portfolio/pull/7).
The initial PR head is `f485360aa9e49418afb621ff000c1e932d131a8a`; both GitHub
Actions `Quality checks` runs completed successfully. A final code review found
no blocking repository issues. Merge still requires owner approval.

Vercel configuration is prepared in the repository. No Vercel account or
project is connected, no production URL has been confirmed, and no deployment
has been launched. Paid hosting and domain purchases were not made.

## Vercel configuration

- `vercel.json` specifies the Vite framework, `npm ci`, `npm run build`, and
  `dist` as the output directory.
- The repository pins Node.js to `24.x`, a Vercel-supported version that also
  matches the GitHub Actions workflow.
- Four exact rewrites serve each prerendered case-study `index.html`. No
  catch-all rewrite is present; static assets and the homepage keep their
  filesystem routes.
- The existing CSP, content-type, referrer, permissions, and frame protections
  were adapted to Vercel headers. Netlify-only `public/_headers` and
  `public/_redirects` files were removed.
- `src/tests/vercelConfig.test.ts` checks build settings, route rules, and
  parity with the reviewed security-header source.

## Environment and SEO state

The local `.env.local` already holds the owner-provided public Formspree
endpoint and remains ignored by Git. Vercel environment variables have not
been configured because there is no connected Vercel project. Once a project
is available, set:

```text
VITE_CONTACT_FORM_ENDPOINT=https://formspree.io/f/xrpkjgyg
VITE_SITE_URL=<confirmed HTTPS production origin>
```

No production origin has been supplied or assigned, so `VITE_SITE_URL` remains
unset. The build will continue to omit canonical URLs, absolute Open Graph
images, and `sitemap.xml` until the actual public origin is confirmed. The five
prerendered HTML routes and `robots.txt` remain in the build.

## Plan eligibility and account access

Vercel's current terms limit Hobby to personal or non-commercial use. Because
the portfolio invites freelance inquiries, Hobby eligibility is uncertain and
may not cover solicitation of paid work. The owner must confirm eligibility
with Vercel or authorize a paid plan. No plan or domain was purchased.

Connecting GitHub in Vercel can create a preview deployment for a pushed PR
branch and a production deployment after merge to the configured production
branch. No integration was enabled because this environment has no Vercel
project access and launch requires owner approval.

## Verification

Local Phase 7 verification passed:

| Check                    | Result                                                                                                |
| ------------------------ | ----------------------------------------------------------------------------------------------------- |
| `npm ci`                 | Passed — 232 packages installed                                                                       |
| `npm run typecheck`      | Passed                                                                                                |
| `npm run lint`           | Passed                                                                                                |
| `npm run format:check`   | Passed                                                                                                |
| `npm test`               | Passed — 40 tests across 6 files                                                                      |
| `npm run build`          | Passed — 5 prerendered route documents                                                                |
| `npm audit`              | Passed — 0 vulnerabilities                                                                            |
| Vercel config tests      | Passed — build, Node, route, and header assertions                                                    |
| Production preview       | Passed — all five pages plus photo, CV, favicon, robots, and local security headers returned HTTP 200 |
| GitHub Actions PR checks | Passed — both initial `Quality checks` runs completed successfully on `f485360`                       |

The preview confirms the generated HTML route metadata. Since `VITE_SITE_URL`
is intentionally unset, canonicals and `sitemap.xml` are absent and `robots.txt`
contains no unconfirmed sitemap origin.

The following production checks are intentionally not claimed as complete until
a Vercel project and confirmed origin are available:

- Live Vercel build and generated deployment URL
- Production environment variables and canonical/sitemap generation
- Active response headers, HTTPS/mixed-content inspection, and direct route
  access on Vercel
- Live Lighthouse scores and production contact-form delivery
- A final real contact-form test email, which requires separate owner approval

## Official documentation reviewed

- [Vite on Vercel](https://vercel.com/docs/frameworks/frontend/vite)
- [Build configuration](https://vercel.com/docs/builds/configure-a-build)
- [Supported Node.js versions](https://vercel.com/docs/functions/runtimes/node-js/node-js-versions)
- [`vercel.json` rewrites and headers](https://vercel.com/docs/project-configuration/vercel-json)
- [Git integration and deployments](https://vercel.com/docs/git)
- [Vercel HTTPS and certificates](https://vercel.com/docs/cdn-security/encryption)
- [Hobby plan terms](https://vercel.com/legal/terms)
- [Current plan pricing](https://vercel.com/pricing)
