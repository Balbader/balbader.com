# 00 — Scope

## What was audited

- **Surface** — the single landing page at `/` of balbader.com.
- **Build** — production build (`next build` + `next start`), Next.js 16.1.3, commit `58bbd92`.
- **Viewports** — 1200×2029 desktop (dark), 390×844 mobile (dark).
- **Source** — `src/app/` and every hand-written component under
  `src/components/home/`, `src/components/navigation/`, `mode-toggle.tsx`,
  `theme-provider.tsx`. The vendored shadcn primitives in `src/components/ui/`
  were not audited as design, only as used.

## Primary user and task (inferred)

- **User** — a recruiter, hiring manager or prospective client who has just
  clicked a link to Basil's site.
- **Task** — learn who Basil is and what he has built, then contact him.

## Constraints

- Stack: Next.js App Router, React 19, Tailwind v4, shadcn/ui, GSAP.
- Brand: monochrome, dark by default, Geist Sans.
- No deadline given.

## Reference designs

None given.

## Method

The codebase is 866 lines of hand-written UI, so evidence was gathered
directly instead of by fanned-out subagents: every source file read in full,
the production build run in headless Chrome, screenshots taken, the
accessibility tree and console read, initial JS measured, and contrast
computed from the oklch tokens.

## Input materials

- `screens/hero-dark.png`: desktop hero, dark
- `screens/mid-dark.png`: desktop About, Skills mid-reveal
- `screens/bottom-dark.png`: desktop bottom of page at max scroll
- `screens/hero-mobile.png`: mobile hero
