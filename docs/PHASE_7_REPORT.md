# Phase 7 — Netlify Free deployment preparation

## Status

Phase 6 preflight passed. PR #6 was merged at
`624bf3660eaed67bacb13e7b1c8373b12628b0ff`; its main CI passed and the local
`main` branch was clean and synchronized before the Phase 7 branch was created.

Work continues on `feature/phase-7-production-deployment` and the existing
[PR #7](https://github.com/mahimeshmukherjee87-glitch/My-portfolio/pull/7).
The initial Phase 7 commit `f485360aa9e49418afb621ff000c1e932d131a8a` and
documentation commit `1cfd57c0de991a09edac65954066763c3aa749f6` each passed
both GitHub Actions `Quality checks` runs. The Netlify configuration commit
`ea32a4719ecd83324edf43404394ff8c0519fc9e` also passed both checks (runs
`52531716072` and `52531704449`). Use the linked PR for the current status
after any later commit. No new PR was created.

Netlify Free is the selected host and the budget is $0. No Netlify account or
project is connected, no production URL has been assigned or confirmed, and
no site has been deployed or made public. No paid subscription, add-on,
custom domain, or auto recharge was purchased or enabled.

## Netlify configuration

- `netlify.toml` sets `npm run build`, publish directory `dist`, and
  `NODE_VERSION = "24"`. Netlify's current build image is Ubuntu 24.04 and
  Node 24 is its default.
- `public/_redirects` contains exactly four non-forced rewrites, one for each
  prerendered project route. There is no catch-all SPA rewrite. The homepage
  and static files retain normal file-system handling.
- `public/_headers` restores the existing CSP, `X-Content-Type-Options`,
  `Referrer-Policy`, `Permissions-Policy`, and `X-Frame-Options`. The CSP
  allows HTTPS requests and form submissions to Formspree.
- The old Vercel `vercel.json` and Vercel-specific config test were removed.
  A Netlify configuration test now checks build settings, exact rewrites,
  header parity, and Formspree CSP access.
- The repository is public, verified through the GitHub API. This is
  compatible with Netlify Free's public-repository workflow; repository
  visibility was not changed. Netlify Free does not include connected private
  repositories.
- Netlify's production branch is configured in the project UI, not in
  `netlify.toml`. Set it to `main` during account setup.

## Free plan and usage

The current Netlify Free plan includes 300 credits per month with a hard limit
and no auto recharge. A successful production deployment uses 15 credits.
When the balance is exhausted, projects pause until the next billing cycle.
Avoid unnecessary production deploys and monitor the Netlify usage dashboard.
The plan supports public Git repository workflows. No billing or project
settings have been changed because there is no connected Netlify account.

For the public portfolio, the Netlify project must be made public only after
launch approval. Netlify Free supports private project visibility for the
Team Owner during preparation.

## Environment and SEO state

The owner-provided Formspree endpoint is present only in ignored local
`.env.local`; the Netlify production environment is not configured. Add
`VITE_CONTACT_FORM_ENDPOINT` in the Netlify UI after creating the project.

No production origin has been supplied or assigned. Keep `VITE_SITE_URL`
unset until Netlify assigns the actual site origin and the owner confirms it.
The build then continues to omit canonical URLs, absolute Open Graph image
URLs, and `sitemap.xml`. It must not emit a placeholder origin. The five
prerendered route documents and `robots.txt` remain in the local build.

## Account setup and launch prerequisites

1. Create or select a Netlify account and use Free only. Keep paid add-ons and
   auto recharge disabled.
2. Connect the existing public GitHub repository without changing its
   visibility, then set `main` as the production branch.
3. Keep production publishing paused and the project private until the owner
   approves launch. Do not merge this PR or publish the site without approval.
4. After a real Netlify production origin is assigned and confirmed, configure
   `VITE_SITE_URL` and the Formspree endpoint in the production deploy context.
5. After separate launch approval, make the production project public and
   verify live routes, headers, HTTPS, assets, contact behavior, and Lighthouse.

## Verification

Local checks for this Netlify conversion passed:

| Check                       | Result                                                                                             |
| --------------------------- | -------------------------------------------------------------------------------------------------- |
| `npm ci`                    | Passed — 232 packages installed, no vulnerabilities found                                          |
| `npm run typecheck`         | Passed                                                                                             |
| `npm run lint`              | Passed                                                                                             |
| `npm run format:check`      | Passed                                                                                             |
| `npm test`                  | Passed — 40 tests across 6 files, including Formspree validation/service tests                     |
| `npm run build`             | Passed — five prerendered HTML documents; canonical URLs and sitemap omitted without a real origin |
| `npm audit`                 | Passed — 0 vulnerabilities                                                                         |
| Static output               | Passed — route documents, profile, resume, robots, and favicon are present                         |
| Netlify files in `dist`     | Passed — `_headers` and `_redirects` match their public source files                               |
| Local production preview    | Passed — homepage, case-study paths, profile, CV, robots, favicon, and built JS returned HTTP 200  |
| Netlify configuration tests | Passed — build settings, exact routes, header parity, and Formspree CSP permissions                |
| GitHub Actions on `ea32a47` | Passed — both `Quality checks` runs completed successfully                                         |

The local production preview uses Vite, not a deployed Netlify site. Netlify's
live redirect processing and response headers remain unverified until a
Netlify project exists. The linked PR is the source of current CI status for
any commits made after `ea32a47`.

No claim is made that a Netlify deployment, live response header, public
contact submission, inbox delivery, or production Lighthouse run has occurred.

## Official documentation reviewed

- [Vite on Netlify](https://docs.netlify.com/build/frameworks/framework-setup-guides/vite/)
- [Build configuration](https://docs.netlify.com/build/configure-builds/overview/)
- [Build image software and Node versions](https://docs.netlify.com/build/configure-builds/available-software-at-build-time/)
- [Netlify redirects and rewrites](https://docs.netlify.com/manage/routing/redirects/overview/)
- [Netlify custom headers](https://docs.netlify.com/manage/routing/headers/)
- [Netlify Git deployment and production branch](https://docs.netlify.com/deploy/deploy-overview/)
- [Free plan credits and limits](https://docs.netlify.com/manage/billing/billing-for-credit-based-plans/credit-based-pricing-plans/)
- [Netlify project visibility](https://docs.netlify.com/manage/security/secure-access-to-sites/project-visibility/)
