# Final deployment report

## Deployment status

**Not deployed.** Netlify account setup and launch approval are still pending.
No Netlify URL has been assigned or confirmed; no production host settings or
live results are claimed.

| Item                  | Status                                                                           |
| --------------------- | -------------------------------------------------------------------------------- |
| Hosting provider      | Netlify Free selected; no account/project connected                              |
| Hosting budget        | $0; no paid service, add-on, custom domain, or auto recharge enabled             |
| Public portfolio URL  | Not available; wait for an actual Netlify production origin                      |
| GitHub repository     | Public `mahimeshmukherjee87-glitch/My-portfolio`; visibility was not changed     |
| Production branch     | Set `main` in Netlify project settings during account setup                      |
| Phase 7 pull request  | [PR #7](https://github.com/mahimeshmukherjee87-glitch/My-portfolio/pull/7), open |
| CI status             | Check the linked PR for checks on the latest Netlify update                      |
| Merge status          | Not merged; owner approval is required                                           |
| Netlify deployment    | Not started                                                                      |
| Production Lighthouse | Not run; there is no public production origin                                    |

## Prepared configuration

- Framework: React with Vite
- Build command: `npm run build`
- Publish directory: `dist`
- Netlify build Node.js: `24`
- GitHub production branch: `main`, to be selected in Netlify's project UI
- Four exact, non-forced case-study rewrites; no catch-all SPA rule
- Preserved CSP, `X-Content-Type-Options`, `Referrer-Policy`,
  `Permissions-Policy`, and `X-Frame-Options`

The site keeps the homepage and all four prerendered case-study HTML pages.
The repository is public, which is compatible with Netlify Free's public
repository workflow. Netlify Free does not include connected private repos;
no repository visibility change was made. The Free project must be made public
only with launch approval.

## Free plan usage

Netlify Free currently includes 300 credits each month with a hard limit and
no auto recharge. A successful production deploy uses 15 credits. Projects
pause when the monthly limit is exhausted. Monitor usage and avoid unnecessary
production deploys. Deploy previews are available on the Free plan.

## Environment variables and SEO

The local `.env.local` is ignored by Git and contains the existing public
Formspree endpoint. The Netlify project environment is not configured. After
the project is created, configure these values in the production deploy
context:

```text
VITE_CONTACT_FORM_ENDPOINT=<owner-provided Formspree endpoint>
VITE_SITE_URL=<confirmed actual HTTPS Netlify production origin>
```

Do not set `VITE_SITE_URL` until Netlify assigns the actual public origin and
the owner confirms it. Until then, canonical URLs, absolute Open Graph image
URLs, and `sitemap.xml` remain omitted. No placeholder URL is generated.

## Security and contact status

Netlify headers are prepared in `public/_headers`, and the CSP allows Formspree
form submissions and requests. These headers have not been observed on a
Netlify response. Live HTTPS, mixed-content, and header checks require an
actual deployment.

The contact form's validation and provider adapter are covered by local tests.
The earlier Phase 5 test delivery was owner-confirmed, but it does not verify
a Netlify production build. No Phase 7 real email was sent. Before any final
production email, obtain separate owner approval and verify provider acceptance
and Gmail inbox delivery separately.

## Remaining steps

1. Review PR #7 and provide merge approval. Do not merge or launch without it.
2. Create the Netlify project on Free, connect the public repository, set
   `main` as production branch, and keep paid add-ons and auto recharge off.
3. Keep the project private while preparing. Configure the production
   environment only after the real Netlify origin is assigned and confirmed.
4. Obtain separate launch approval, make the project public, deploy, and run
   live route, refresh, asset, header, HTTPS, browser-console, contact, and
   Lighthouse checks.
5. Request separate approval for a final real contact-form email; record
   provider acceptance and owner-confirmed inbox delivery.

Approved project screenshots are still unavailable. The existing text-first
case-study galleries remain as-is.

## Maintenance

Keep Node.js on `24.x` locally and Node `24` in Netlify. Run `npm ci`, then
typecheck, lint, format check, tests, build, and audit before merging. Use
feature branches and PRs. Review build previews, keep `main` as the production
branch, and monitor the Free plan credit balance. Avoid unnecessary production
deploys because each successful one uses 15 credits. Recheck the Free plan
limits and build image after significant Netlify or Node changes.
