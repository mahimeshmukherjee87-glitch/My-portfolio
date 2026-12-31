# Phase 9.5 — Mobile coding constellation motion

The previous touch-device styles intentionally paused the technology-label
orbits. This fix restores the 52-second orbit and counter-rotation on touch
devices, so React, Node.js / API, MongoDB, and Git move as on desktop while
remaining upright. The compact layout reserves room for badges throughout
their orbits. Touch parallax and decorative particle/connection animation
remain disabled; the reduced-motion preference disables the orbit as well.

## Verification

- Typecheck, lint, format check, 50 automated tests, five-route production
  build, and npm audit (zero vulnerabilities) passed.
- Chromium/Playwright checked 18 mobile/tablet viewport sizes from 280 to 932
  pixels, including landscape, in both themes. All 36 combinations passed;
  72 sampled positions per complete orbit (2,592 total) showed no badge
  clipping or overlap with other badges, the core, or the footer.
- Observed orbit movement on emulated touch and desktop. Fresh reduced-motion
  emulation stopped the orbit on both. No local browser console errors were
  observed. Physical devices and native Safari were not tested.

## Delivery

The fix is based on Phase 9.4 merge
`de5719fad0b8bd706c2770433c706fb93d97120b` on the separate branch
`fix/phase-9.5-mobile-constellation-motion`. No Netlify settings, security
policies, plan, contact integration, or production deployment were changed.
Merge and production verification await owner approval.
