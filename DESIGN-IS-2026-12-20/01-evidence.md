# 01 — Evidence

Facts only. Scores live in `02-scorecard.md`. Anchors (`E-S1`, …) are cited by
the scorecard.

## Structural

- **E-S1 Interactive elements: 10** (+3 menu items).
  - 4 nav anchors, `Header.tsx:21-44`, hidden below `md` (`Header.tsx:20`).
  - 2 icon links (GitHub, LinkedIn), `Header.tsx:47-56`.
  - 1 theme toggle with 3 menu items, `mode-toggle.tsx:19-38`.
  - 3 contact buttons, `ContactSection.tsx:17-34`.
- **E-S2 No mobile navigation.** `hidden md:flex` hides the section links
  under 768 px, with no menu to replace them (`screens/hero-mobile.png`).
- **E-S3 Max nesting depth: 5** —
  `section > div.absolute > wrapper > inner blob` (`Hero.tsx:207-246`);
  `section > container > max-w > flex > heading` in every section.
- **E-S4 Repeated patterns: 3.**
  - GitHub/LinkedIn links appear twice, with *different* targets:
    header goes to the real profiles (`Header.tsx:48,53`), Contact to
    `https://github.com` and `https://linkedin.com` (`ContactSection.tsx:24,30`).
  - Icon-before-h2 heading, 3 times: `AboutSection.tsx:9`,
    `SkillsAndTechnologySection.tsx:22`, `Projects.tsx:30`. Plus a `Sparkles`
    icon on every project card (`Projects.tsx:43`).
  - Hero entrance animated twice: in `page.tsx:28-49` and in `Hero.tsx:184-198`.
- **E-S5 Dead code: 9 items.**
  - 5 refs in `page.tsx:19-23` (`heroRef`, `titleRef`, `subtitleRef`, `ctaRef`,
    `navRef`) are never attached. Their 5 tweens (`page.tsx:28-57,75-83`) hit
    `null`; the console shows **9 "GSAP target null not found" warnings**
    on load.
  - `navRef` in `Header.tsx:8` is never read.
  - `animationDelay` on skill badges and project cards
    (`SkillsAndTechnologySection.tsx:31-33`, `Projects.tsx:38-40`): no CSS
    animation consumes it.
  - Commented-out `.COM` span, `Hero.tsx:273-275`.
  - Geist Mono loaded and preloaded (`layout.tsx:11-14`), no `font-mono` use.
  - `public/pro-profile-pic.png` (1.9 MB) and 5 Next starter SVGs: unreferenced.
  - `three`, `@react-three/fiber`, `@react-three/drei` installed, unused.
  - Extra `<div>` around `<footer>`, `Footer.tsx:3`.
  - `Hero.tsx:204` effect depends on mouse handlers it never uses.
- **E-S6 No `<main>` landmark**; landmarks are 1 `nav`, 5 `section`, 1 `footer`.

## Visual

- **E-V1 Spacing scale (px):** 8, 12, 16, 24, 32, 48, 64, 96. One Tailwind
  4-px scale, applied consistently (`py-24` on every section).
- **E-V2 Type scale (px):** 12, 14, 16, 18, 20, 30, 36, 72, 128.
  - h1 is weight 300 at 128 px (`Hero.tsx:266`); every h2 is weight 700
    (`AboutSection.tsx:10` etc.). Two opposing heading voices.
  - `md:text-9xl` and `lg:text-[8rem]` both resolve to 128 px (`Hero.tsx:266`).
  - Inline `letterSpacing` overrides Tailwind classes in two places:
    `tracking-tighter` vs `-0.02em` (`Hero.tsx:266-269`), `tracking-[0.3em]`
    vs `0.5em` (`Hero.tsx:280-281`).
- **E-V3 Colors:** grayscale tokens only in `.dark` (`globals.css:84-116`),
  plus 3 orphan hues outside the system — `emerald-400`, `sky-400`,
  `fuchsia-400` — used only by the cursor trail (`Hero.tsx:71-77`). The light
  theme keeps shadcn's blue-tinted slate (`globals.css:49-82`), so light and
  dark are not the same palette.
- **E-V4 Contrast (computed from tokens):**
  - Dark: body muted text 9.1:1; hero subtitle (`muted-foreground/70`) 4.8:1.
  - Light: body muted text 4.8:1; on `muted/30` bands 4.6:1;
    **hero subtitle 2.7:1 — fails WCAG AA** for 14–16 px text.
- **E-V5 Alignment:** About h2 left in a 768 px column; Skills h2 left but
  badges centered (`SkillsAndTechnologySection.tsx:25`); Contact centered.
- **E-V6 Hero is a 100vh mostly empty field.** The blobs sit at 5–10 % opacity
  in dark mode (`Hero.tsx:222,233,244`) and read as faint smudges
  (`screens/hero-dark.png`).
- **E-V7 States:**
  - Focus: shadcn buttons have focus rings; nav links rely on the base outline.
  - Hover: present.
  - Empty: not designed — Projects is filled with placeholders instead.
  - Error: default Next 404 only.
  - Loading, success, disabled: not applicable to this static page.
  - **Reveal bug:** content starts at `opacity: 0` and waits for
    `start: "top 80%"` (`page.tsx:68`). At max scroll on a 2029 px viewport the
    Contact block sits at 85 % of viewport height, so it **never appears**
    (measured: `opacity 0`, `screens/bottom-dark.png`). By the measured offsets
    this hits any viewport taller than about 1,565 px.

## Copy and honesty

Every user-facing string:

- `layout.tsx:17` "Portfolio | Full Stack Developer"
- `layout.tsx:18` "Portfolio of a full stack developer specializing in modern web technologies"
- `Header.tsx:18` "Basil Al Bader"; `:25-43` About, Skills, Projects, Contact
- `mode-toggle.tsx:24` "Toggle theme" (sr-only); `:29-35` Light, Dark, System
- `Hero.tsx:272` "BALBADER"
- `Hero.tsx:283` "AI - Full Stack Developement - System Design"
- `AboutSection.tsx:10` "About Me"; `:13-20` three paragraphs
- `SkillsAndTechnologySection.tsx:23` "Skills & Technologies"; `:4-14` nine skills
- `Projects.tsx:31` "Featured Projects"; `:8-20` three projects
- `ContactSection.tsx:10` "Let's Work Together"; `:13-14` lead; `:20,26,32` buttons
- `Footer.tsx:7` "© {year} Balbader.com. All rights reserved."

Findings:

- **E-C1 Fabricated work.** "Featured Projects" lists "Project One/Two/Three"
  with invented descriptions and stacks (`Projects.tsx:6-22`).
- **E-C2 Label → behavior mismatches (3):**
  - "Email Me" → `mailto:hello@example.com` (`ContactSection.tsx:18`).
  - "GitHub" → `https://github.com` (`ContactSection.tsx:24`).
  - "LinkedIn" → `https://linkedin.com` (`ContactSection.tsx:30`).
- **E-C3 Inflations (5):**
  - "cutting-edge technologies" (`Projects.tsx:9`)
  - "An innovative solution for complex business challenges" (`Projects.tsx:14`)
  - "designed for performance and reliability" (`Projects.tsx:19`)
  - "crafting systems that don't just respond, but think" (`AboutSection.tsx:14`)
  - "where technology, creativity, and purpose intersect" (`AboutSection.tsx:17`)
- **E-C4 Unclear or inconsistent labels:**
  - Hero h1 "BALBADER" vs header "Basil Al Bader" — two names for one person.
    Proposed: the name, once.
  - Page title and description never name the person (`layout.tsx:17-18`).
    Proposed: "Basil Al Bader — AI and full-stack engineer".
  - "building the future of hiring" (`AboutSection.tsx:20`) has no context
    anywhere on the page.
  - Typo "Developement" (`Hero.tsx:283`).
- **E-C5 Dark patterns:** none (no forced continuity, hidden cost, scarcity
  or confirmshaming).

## Weight and friction

- **E-W1 Initial JS: 785 KB raw / 250 KB gzip**, 10 script files. Whole page is
  a client component (`page.tsx:1`), so every section ships as JS.
- **E-W2 Requests for first view: 15** — 1 HTML (35 KB), 10 JS, 2 CSS,
  2 preloaded fonts (one unused, E-S5).
- **E-W3 Time to interactive:** not measured. Estimate: under 1 s on desktop
  broadband for 250 KB gzip of JS; a Lighthouse run was not done.
- **E-W4 Animations on the idle screen: 4 running** — 3 infinite floating
  loops (`Hero.tsx:153-181`, `repeat: -1`) plus the hero entrance. Plus one DOM
  node created and tweened per `mousemove` event (`Hero.tsx:64-113`) and a
  scrubbed parallax (dead, E-S5).
- **E-W5 `prefers-reduced-motion`: not honored** anywhere (no `matchMedia`, no
  `motion-reduce` classes).
- **E-W6 Notifications / badges / modals on load: 0.**
- **E-W7 Dark mode:** supported; default is forced dark (`layout.tsx:33`)
  rather than the system preference.

## Accessibility

- **E-A1 Icon-only header links have no accessible name** — the a11y tree
  shows `link url="https://github.com/Balbader"` with no label
  (`Header.tsx:47-56`). The theme toggle does have one.
- **E-A2 Skip link:** absent.
- **E-A3 Focus order:** name → 4 nav links → GitHub → LinkedIn → theme →
  3 contact buttons. Logical. On mobile the nav links are skipped (hidden).
- **E-A4 Keyboard reachability:** all primary actions reachable.
- **E-A5 Contrast:** see E-V4 — one light-mode failure.

## Known gaps

- No Lighthouse or CPU-throttled run; TTI is an estimate.
- Light mode was checked by token math only, not screenshotted at length.
- No real-device or screen-reader test.
