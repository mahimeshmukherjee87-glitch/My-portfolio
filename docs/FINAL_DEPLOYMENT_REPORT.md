# Final deployment report

## Deployment status

**Not deployed.** No Vercel project is connected and no actual public portfolio
URL has been assigned or confirmed. This report does not claim a live launch.

| Item                  | Status                                                                           |
| --------------------- | -------------------------------------------------------------------------------- |
| Public portfolio URL  | Not available; no deployment URL confirmed                                       |
| GitHub repository     | `mahimeshmukherjee87-glitch/My-portfolio`                                        |
| Production branch     | `main`                                                                           |
| Phase 7 pull request  | [PR #7](https://github.com/mahimeshmukherjee87-glitch/My-portfolio/pull/7), open |
| Latest CI status      | Initial required checks passed on `f485360`; recheck after report update         |
| Merge status          | Not merged; pending owner approval                                               |
| Vercel deployment     | Not started                                                                      |
| Production Lighthouse | Not run; a public URL does not exist yet                                         |

## Prepared configuration

- Framework: Vite
- Install command: `npm ci`
- Build command: `npm run build`
- Output directory: `dist`
- Node.js: `24.x`
- Static route rewrites: explicit rules for the four case-study routes only
- Security headers: CSP, `X-Content-Type-Options`, `Referrer-Policy`,
  `Permissions-Policy`, and `X-Frame-Options`

The project retains its five prerendered HTML routes. No rewrite sends all
paths to the homepage. The prior Netlify-specific files were removed.

## Environment variables

The local `.env.local` contains the existing Formspree endpoint and is ignored
by Git. The Vercel project environment has not been configured. After the owner
connects the project, set:

```text
VITE_CONTACT_FORM_ENDPOINT=https://formspree.io/f/xrpkjgyg
VITE_SITE_URL=<confirmed HTTPS production origin>
```

Until `VITE_SITE_URL` is set to the real origin, the production build omits
canonical URLs, absolute Open Graph image URLs, and `sitemap.xml`. No
placeholder URL has been added.

## Security and contact verification

The Vercel header configuration is prepared but has not been observed on a
Vercel response. Vercel documents HTTPS for all deployments; actual HTTPS,
redirects, mixed-content behavior, and active headers still require a deployed
URL to verify.

The Formspree integration is configured locally and its earlier inbox delivery
was owner-confirmed in Phase 5. This is not production verification: the
Vercel environment is unset, no production submission has been made, and no
Phase 7 test email was sent. A final real production test requires separate
owner approval; provider acceptance and Gmail delivery must be confirmed
separately.

## Known limitations and required owner actions

- Connect the GitHub repository to a Vercel project and confirm its production
  branch. Git integration may create branch previews and deploy to production
  after a merge, so do not enable a production path before launch approval.
- Confirm whether the Vercel Hobby plan is permitted for a portfolio soliciting
  freelance work. Current Vercel terms restrict Hobby to personal or
  non-commercial use. No paid plan was purchased.
- Confirm the actual deployment origin and set `VITE_SITE_URL` before the
  production build.
- Supply approved project screenshots if the current text-first fallbacks are
  to be replaced.
- After launch, run route, asset, contact, header, HTTPS, sitemap, robots,
  console, accessibility, and live Lighthouse checks.

## Maintenance instructions

Keep Node.js on `24.x` for local and Vercel builds. Run `npm ci`, then the
typecheck, lint, format, test, build, and audit commands before merging changes.
Use feature branches and pull requests; review Vercel preview deployments
before merge. Watch the Vercel usage dashboard and avoid enabling paid services
without owner approval. Recheck plan eligibility, provider configuration, and
security headers after hosting or dependency changes.
