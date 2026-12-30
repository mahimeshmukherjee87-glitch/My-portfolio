# Production readiness

Phase 7 prepared this prerendered Vite site for Netlify Free. Its report
records the hosting account state at that time. The owner later supplied
`https://my-portfolio-mahimesh.netlify.app` as the production origin. Phase 8.1
uses it for local canonical and sitemap generation; this does not verify or
change Netlify account settings or a live deployment.

## Repository and plan compatibility

- The GitHub repository is public. Netlify Free supports public repository
  workflows; its current plan comparison does not include connected private
  repositories on Free. Repository visibility was not changed.
- Netlify Free includes 300 credits per month, a hard limit, and no auto
  recharge. A successful production deploy uses 15 credits. Projects pause
  when the credit balance reaches zero, so avoid unnecessary production
  deployments and monitor usage.
- Free supports private project visibility for the Team Owner. Before launch,
  the production site must be intentionally made public so visitors can view
  it. No Netlify project settings were changed.

## Repository configuration

- `netlify.toml` sets `npm run build`, `dist`, and `NODE_VERSION = "24"`.
  Netlify's current build image is Ubuntu 24.04 with Node 24 as its default.
- Vite prerenders the homepage and four case-study pages. The exact rewrites
  in `public/_redirects` target only the four case-study `index.html` files;
  there is no SPA catch-all and the rules are not forced over static files.
- `public/_headers` restores the reviewed CSP, content-type, referrer,
  permissions, and frame-protection headers. The CSP allows Formspree for
  both form submission and `fetch` requests.
- Netlify copies the `public` directory into the Vite `dist` output, so the
  `_headers` and `_redirects` files are present in the publish directory.
- The Netlify production branch is set in the Netlify project UI, not in
  `netlify.toml`. Set it to `main` during account setup.
- Vercel-specific configuration has been removed.

## Environment variables and SEO

The owner-confirmed origin is `https://my-portfolio-mahimesh.netlify.app`.
Local `.env.local` uses it for canonical URLs, absolute Open Graph image URLs,
and `sitemap.xml`. The ignored local environment file is not committed. The
Netlify deploy-context variable and live generated responses still need direct
verification.

The owner-provided Formspree endpoint remains in the ignored local `.env.local`.
After a Netlify project exists, add `VITE_CONTACT_FORM_ENDPOINT` and the
confirmed `VITE_SITE_URL` in the production deploy context through Netlify's
UI. Do not add either value to `netlify.toml` or commit local environment
files. The Formspree URL is public browser configuration, not a secret.

## Netlify account setup requirements

1. Create or select a Netlify account and choose the Free plan only.
2. Connect the existing public GitHub repository without changing its
   visibility. Keep paid add-ons and auto recharge disabled.
3. Set `main` as the production branch and keep the existing Phase 7 PR branch
   out of the production role.
4. Confirm that production publishing is paused until the owner authorizes
   launch. Keep project visibility private while preparing the site; make the
   production site public only with launch approval.
5. Set the owner-confirmed `VITE_SITE_URL` and existing
   `VITE_CONTACT_FORM_ENDPOINT` in the production environment and rebuild.

## Verification still required after account setup

- Confirm Netlify's account settings, public repository integration,
  production branch, Free plan, disabled recharge, and project visibility.
- Verify all five routes on a Netlify preview or production deploy, including
  direct access and refresh for the four case studies, static assets,
  response headers, and HTTPS.
- Confirm generated canonicals, Open Graph URLs, and `sitemap.xml` after the
  real production origin is set. Do not claim Google indexing without checking
  it directly.
- Confirm contact-form configuration in Netlify. A real production email test
  requires separate owner approval; provider acceptance and inbox delivery
  must be verified separately.
- Run Lighthouse against the actual public origin after launch. No production
  Lighthouse scores or live browser-console results are claimed yet.
- Approved case-study screenshots remain unavailable; the existing text-first
  fallbacks are unchanged.

## Official Netlify references

- [Vite on Netlify](https://docs.netlify.com/build/frameworks/framework-setup-guides/vite/)
- [Build configuration](https://docs.netlify.com/build/configure-builds/overview/)
- [Available build software](https://docs.netlify.com/build/configure-builds/available-software-at-build-time/)
- [Redirects and rewrites](https://docs.netlify.com/manage/routing/redirects/overview/)
- [Custom headers](https://docs.netlify.com/manage/routing/headers/)
- [Connect a project to Git](https://docs.netlify.com/manage/projects/connect-project-to-repo/)
- [Production branch and deploys](https://docs.netlify.com/deploy/deploy-overview/)
- [Credit-based plan limits](https://docs.netlify.com/manage/billing/billing-for-credit-based-plans/credit-based-pricing-plans/)
- [Project visibility](https://docs.netlify.com/manage/security/secure-access-to-sites/project-visibility/)
