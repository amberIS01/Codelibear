# N7 — Banking, reimagined

A fintech landing site and mobile banking app UI, built from a Figma design.
The marketing site (12 sections) and the four app screens (Home, Transaction,
Profile, Card) share one design system — the phone mockups on the site are the
real app components, rendered live.

## Tech stack

- **React 18** + **TypeScript** (strict)
- **Vite 5** — dev server & bundler
- **Tailwind CSS 3** — styling / design tokens
- **lucide-react** — icons
- **@fontsource** — self-hosted fonts (Hanken Grotesk, Space Mono, Poppins)

## Requirements

- **Node.js 20+** (Node 18 will not work with the toolchain)
- npm 10+

## Setup

```bash
npm install
```

## Scripts

```bash
npm run dev       # start dev server  → http://localhost:5173
npm run build     # type-check + production build → dist/
npm run preview   # preview the production build locally
```

## Project structure

```
src/
  App.tsx            # renders the landing page
  main.tsx           # entry point + font imports
  data.ts            # mock banking data
  components/        # shared app pieces (StatusBar, BottomNav, Avatar, …)
  screens/           # the 4 phone screens (Home, Transaction, Profile, Card)
  landing/
    primitives.tsx   # Container, Button, MonoLabel, CheckItem, …
    brand.tsx        # N7 wordmark + X logo mark
    MockPhone.tsx    # renders an app screen inside a scaled phone frame
    sections/        # the 12 landing-page sections
    LandingPage.tsx  # assembles all sections
tailwind.config.js   # design tokens (colours, fonts, spacing)
```

## Deployment

Static build — deploys anywhere. For Netlify, `netlify.toml` pins Node 20 and
sets the build to `npm run build` (publish dir `dist/`); `public/_redirects`
handles the single-page-app fallback. Drag-and-drop the `dist/` folder to
[app.netlify.com/drop](https://app.netlify.com/drop) for an instant deploy.
