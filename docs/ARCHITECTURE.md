# Architecture

## Application shape

This is a Vite single-page React application. `src/main.tsx` owns the React root and global stylesheet import. `src/App.tsx` composes the page sections and theme state. The page currently uses native anchors, with one small mobile navigation disclosure, so the content remains easy to navigate without a router.

## Content and presentation

Portfolio content is centralized in `src/data/` and described by interfaces in `src/types/portfolio.ts`. Components receive or import typed content and focus on rendering it. Contact details and the optional resume URL live in `src/data/profile.ts`. Project screenshot, demo, repository, and case-study fields are nullable; components render only supplied actions or assets.

## Components

- `components/common`: reusable container and button.
- `components/layout`: navigation and footer.
- `components/sections`: page-level portfolio sections.
- `components/ui`: shared section heading.

The visual system uses Tailwind CSS v4 through its Vite plugin. CSS custom properties define theme colors and reusable visual values; Tailwind's theme layer maps color and font tokens to those values.

## State and accessibility

The theme is the only persistent UI state. It updates the root `data-theme` and is stored in browser local storage, with dark as the default. The interface uses semantic landmarks, labelled sections, keyboard-visible focus, a skip link, an accessible menu disclosure, and reduced-motion support. It does not fetch or send personal data.

## Phase 1 boundaries

The app has no backend, database, contact form service, routing dependency, analytics, authentication, or deployment target. Add those only when a later phase defines the need and the required behavior.
