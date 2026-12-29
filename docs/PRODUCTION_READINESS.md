# Production readiness

Phase 6 prepared static prerendering and the security policy. Phase 7 adapts
that configuration for Vercel. No Vercel project has been linked and no public
deployment has been made.

## Repository configuration

- `vercel.json` declares the Vite framework, `npm ci`, `npm run build`, and
  `dist` output directory.
- `package.json` and `package-lock.json` pin the build engine to Node.js 24.x,
  which is supported by Vercel and matches GitHub Actions.
- Four exact route rewrites target each prerendered project `index.html`. There
  is no catch-all rewrite, so the homepage, case-study pages, and static assets
  are not routed to the homepage.
- Vercel headers include CSP, `X-Content-Type-Options`, `Referrer-Policy`,
  `Permissions-Policy`, and `X-Frame-Options`. CSP permits same-origin assets
  and the Formspree HTTPS form endpoint.
- `public/_headers` and `public/_redirects` were removed after replacing their
  Netlify-specific rules with `vercel.json`.

## Required Vercel account setup

The repository does not have access to a connected Vercel account or project.
Before enabling GitHub integration, import this repository in Vercel and
confirm that the selected Production Branch is `main`. Vercel's Git integration
can create preview deployments on pushes and production deployments after
merging to the production branch, so project setup must align with the owner's
launch approval.

Set these project environment variables for the production build:

```text
VITE_CONTACT_FORM_ENDPOINT=https://formspree.io/f/xrpkjgyg
VITE_SITE_URL=<owner-confirmed HTTPS production origin>
```

The Formspree value is a public browser configuration value, not a private
secret. `VITE_SITE_URL` remains unset until the actual public deployment origin
is confirmed. Without it, the build intentionally omits canonical URLs,
absolute Open Graph images, and `sitemap.xml`; it does not emit a placeholder.

## Hosting plan eligibility

Vercel's current Terms restrict the free Hobby plan to personal or
non-commercial use. Because the portfolio includes a freelance inquiry path,
Hobby eligibility is not established and may not cover the intended commercial
use. Confirm eligibility with Vercel or select a paid plan before connecting
the project. No plan or domain has been purchased.

## Verification still required after account setup

- Validate the Vercel project settings and exact rewrite/header behavior using
  an owner-approved preview deployment.
- Confirm HTTPS and the assigned public origin. Then set `VITE_SITE_URL` and
  rebuild to generate canonicals, social image URLs, and `sitemap.xml`.
- Verify the production environment variable, Formspree provider acceptance,
  and the live route/assets/header behavior. A final real contact email needs
  separate owner approval, followed by separate inbox-delivery confirmation.
- Capture live Lighthouse results and record the production URL only after the
  website is actually deployed.

## Official Vercel references

- [Vite on Vercel](https://vercel.com/docs/frameworks/frontend/vite)
- [Configuring a Vercel build](https://vercel.com/docs/builds/configure-a-build)
- [Supported Node.js versions](https://vercel.com/docs/functions/runtimes/node-js/node-js-versions)
- [Static configuration and `vercel.json`](https://vercel.com/docs/project-configuration/vercel-json)
- [Deploying Git repositories](https://vercel.com/docs/git)
- [Vercel Terms of Service](https://vercel.com/legal/terms)
- [Vercel pricing](https://vercel.com/pricing)
