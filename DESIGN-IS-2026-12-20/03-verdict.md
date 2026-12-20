# 03 — Verdict: REDESIGN

**The page scores 10/30 with honesty at 0, so it must be redesigned from its
purpose — showing Basil's real work and letting a visitor reach him — not
polished.**

Rule applied: total < 20, and #6 (honest, load-bearing) scored 0. Either alone
triggers REDESIGN.

This is not a "one ugly screen" call. The failures sit in what the page *is*:
its one job (evidence of work → contact) is unsupported, and its largest
surface (a full-screen decorative hero) carries no information. The parts
worth keeping — the token system, the type family, the real profile links,
the About copy — are small and named in the handoff.

## Highest-leverage moves

1. **#6 Honest** — Replace the three placeholder projects with 2–4 real ones,
   each with a one-line outcome and a link; if none can be shown yet, remove
   the section rather than fake it. Evidence: `Projects.tsx:6-22` (E-C1, E-C3).
2. **#2 Useful** — Make contact real and always visible: a real email address,
   the real GitHub/LinkedIn URLs already in `Header.tsx:48,53`, and no
   scroll-gated reveal on it. Evidence: `ContactSection.tsx:18,24,30`;
   `page.tsx:60-72` leaves Contact at `opacity: 0` on viewports taller than
   about 1,565 px (E-C2, E-V7).
3. **#10 / #5 Less, unobtrusive** — Replace the decorative 100vh hero with
   name, role, one sentence and a contact action, above the fold. Drop the
   blobs, grid, floating loops, parallax, cursor trail, scroll line and
   heading icons. Evidence: `Hero.tsx:19-114, 151-181, 213-291` (E-V6, E-W4).
4. **#9 Environmentally friendly** — Render the page on the server, ship
   client JS only where interaction exists, honor `prefers-reduced-motion`,
   and delete the dead animation block and unused Geist Mono. Evidence:
   `page.tsx:1, 19-87`; `layout.tsx:11-14` (E-W1, E-W5, E-S5).
5. **#3 / #8 Aesthetic, thorough** — One heading voice, one palette across
   light and dark, label the icon links, fix "Developement", and give the
   page title Basil's name. Evidence: `Hero.tsx:266, 283`;
   `globals.css:49-82`; `Header.tsx:47-56`; `layout.tsx:17-18`
   (E-V2, E-V3, E-A1, E-C4).
