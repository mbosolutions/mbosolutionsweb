# MBO Solutions — Lovable-ready build

A single-page marketing site for MBO Solutions, set up as a **Vite + React + TypeScript + Tailwind** project so it drops straight into Lovable and stays editable there.

## Stack
- Vite + React 18 + TypeScript
- Tailwind CSS (custom theme in `tailwind.config.ts`)
- All custom CSS (grain, glass, marquee, reveal, swipe hint, headline animation) lives in `src/index.css`

## Run locally
```bash
npm install
npm run dev      # local dev server
npm run build    # production build to /dist
```

## Project structure
```
index.html                 # SEO meta + OG tags + font links + #root
tailwind.config.ts         # brand colors (paper / ember / night…) + fonts (Fraunces / Inter)
postcss.config.js
src/
  main.tsx                 # entry — mounts <App/>
  index.css                # Tailwind directives + all custom CSS
  App.tsx                  # composes the page sections
  components/
    ui.tsx                 # shared primitives: Reveal, Button, Eyebrow, Arrow, Check, SwipeHint, useReveal
    Nav.tsx                # floating glass pill nav (hides on scroll)
    Hero.tsx               # headline + CTAs + browser mockup + stat marquee
    Problem.tsx            # 3 glass cards (mobile = horizontal swipe)
    HowItWorks.tsx         # 3 numbered steps (mobile = scroll highlight)
    Work.tsx               # portfolio cards (mobile = horizontal swipe)
    Results.tsx            # dark benchmark bars
    Pricing.tsx            # $97/mo dark card
    MockupForm.tsx         # free-mockup lead form
    Footer.tsx
public/
  logo-ink.png             # nav logo (referenced as /logo-ink.png)
  logo-white.png           # footer logo (referenced as /logo-white.png)
```

## How to bring this into Lovable

**Option 1 — GitHub (recommended, keeps it editable in Lovable):**
1. Push this `lovable/` folder to a new GitHub repo (the repo root should contain `package.json`).
2. In Lovable: create a project, then connect/import the GitHub repo. Lovable syncs both ways, so you (or its AI) can keep editing.

**Option 2 — Paste into a fresh Lovable project:**
1. Start a new Lovable project (it scaffolds Vite + React + TS + Tailwind).
2. Replace its `tailwind.config.ts`, `src/index.css`, `src/App.tsx`, and add the `components/` files.
3. Drop the two logos into `public/`.

## The lead form
`MockupForm.tsx` currently just shows a success message (`setSent(true)`) — it does **not** send anything yet. To actually capture leads, wire `onSubmit` to a backend:
- **Supabase** (Lovable's built-in option) — insert the form object into a table, or
- **Formspree / Resend / an email API** — POST the form data.
The `// TODO` comment in `onSubmit` marks the spot.

## Notes
- Fonts load from Google Fonts via `<link>` in `index.html`.
- `tsconfig.json` is intentionally non-strict so the port runs without type friction; tighten later if you like.
