# 02 — Scorecard

```
1. Good design is innovative — Score: 1/3
   Evidence: E-V6, E-S4 — centered wordmark over grid + blurred blobs + cursor
   trail, then the stock About / Skills / Projects / Contact stack on shadcn.
   Justification: a familiar dev-portfolio template with small variations; not
   a 0 because it copies no single competitor's flow wholesale.

2. Good design makes a product useful — Score: 1/3
   Evidence: E-C1, E-C2, E-V7 reveal bug, E-S2.
   Justification: a visitor can reach Basil only by detouring to the header
   icons — the Contact CTA email is fake, Contact never appears on tall
   viewports, there is no real work to judge and no mobile nav; not a 0
   because the header GitHub/LinkedIn links do work.

3. Good design is aesthetic — Score: 1/3
   Evidence: E-V1 (clean spacing) vs E-V2, E-V3, E-V5, E-V6.
   Justification: 5 inconsistencies (light h1 vs bold h2, orphan neon trail
   colors, inline tracking overrides, mixed alignment, light theme on a
   different palette) put it in the 3–5 band.

4. Good design makes a product understandable — Score: 2/3
   Evidence: E-S1, E-A1, E-C4.
   Justification: every control is visually recognizable, but the two
   icon-only links need a label; not a 1 because no other control is unclear.

5. Good design is unobtrusive — Score: 1/3
   Evidence: E-V6, E-W4, E-S4.
   Justification: the first full screen is decoration (blobs, grid, floating
   loops, cursor trail, scroll line) around two lines of content, and icons
   decorate every heading and card — decoration competes with content.

6. Good design is honest — Score: 0/3
   Evidence: E-C1, E-C2, E-C3.
   Justification: "Featured Projects" presents three projects that do not
   exist as Basil's work, and "Email Me" routes a visitor's message to
   example.com; any visitor who believes the page is misled (scored on the
   worst instance, tie-break to the lower score).

7. Good design is long-lasting — Score: 1/3
   Evidence: E-V6, E-V2, E-V3.
   Justification: 3 dated markers — blurred gradient blobs, the faint grid
   overlay, and the ultra-wide letter-spaced uppercase tagline (plus a neon
   cursor trail); the monochrome base alone would last.

8. Good design is thorough down to the last detail — Score: 1/3
   Evidence: E-V7, E-A1, E-S5, E-C4.
   Justification: 3 states missing or rough — no empty state (placeholders
   instead), default 404, the reveal that leaves Contact invisible — plus
   unnamed links, a typo and 9 console warnings.

9. Good design is environmentally friendly — Score: 1/3
   Evidence: E-W1, E-W4, E-W5, E-S5.
   Justification: 785 KB raw JS for a static page that is fully client-rendered
   and motion that is always on and ignores reduced-motion — the 500 KB–2 MB,
   motion-always-on band.

10. Good design is as little design as possible — Score: 1/3
    Evidence: E-S4, E-S5, E-V6.
    Justification: well over 5 removable elements (3 blobs, grid, trail,
    scroll line, 6 decorative icons, duplicate social links, dead animation
    block); not a 0 because below the hero the page is content.
```

## Total: 10 / 30

- Load-bearing principles: #2 = 1, #4 = 2, #6 = 0.
- Robustness: scoring #6 at 1 instead of 0 gives 11/30. The verdict does not
  change, because the total is below 20 either way.
