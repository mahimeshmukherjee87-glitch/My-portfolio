# Design system

## Direction

The portfolio uses a calm, editorial dark-first interface with light theme support. Layouts rely on clear type scale, generous section spacing, thin borders, restrained blue and violet accents, and small technical labels. Decorative project panels are explicitly placeholders rather than mock screenshots.

## Tokens

| Token      | Dark      | Light     | Use                  |
| ---------- | --------- | --------- | -------------------- |
| Background | `#0B1120` | `#F5F7FB` | Page canvas          |
| Surface    | `#111827` | `#FFFFFF` | Cards and panels     |
| Primary    | `#38BDF8` | `#0369A1` | Actions and emphasis |
| Accent     | `#A78BFA` | `#7C3AED` | Secondary emphasis   |
| Text       | `#F8FAFC` | `#142033` | Main copy            |
| Muted      | `#94A3B8` | `#52627A` | Supporting copy      |

Tokens are CSS custom properties in `src/styles/global.css`. Tailwind theme aliases expose their colors plus the Inter and JetBrains Mono font families.

## Type and spacing

- Inter is the primary content face; JetBrains Mono is used for labels and technical metadata.
- Section headings use a compact responsive scale and tight tracking.
- Containers cap the main content width and use smaller side gutters on narrow screens.
- Sections use a consistent vertical rhythm, with cards using smaller spacing steps.

## Interaction

- Buttons and links share visible hover and keyboard focus states.
- Theme switching is a labelled button and remembers the choice locally.
- Mobile navigation exposes `aria-expanded` and `aria-controls`.
- Motion is limited to a small hero entrance; reduced-motion preferences remove movement and transitions.
- Status colors are paired with readable text labels.
