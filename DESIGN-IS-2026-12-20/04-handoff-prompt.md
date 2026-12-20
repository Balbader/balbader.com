# 04 — /make-plan handoff

````
/make-plan Redesign the balbader.com landing page (Next.js 16 App Router, React 19, Tailwind v4, shadcn/ui, GSAP; single page at `/`). Current design failed a Dieter Rams audit at 10/30 with critical gaps in principles #6 honest (0), #2 useful (1).

Verdict paragraph (quoted from 03-verdict.md):
> The page scores 10/30 with honesty at 0, so it must be redesigned from its purpose — showing Basil's real work and letting a visitor reach him — not polished.

Primary user: a recruiter, hiring manager or prospective client who just clicked a link to the site.
Primary task: learn who Basil Al Bader is and what he has built, then contact him.

Why redesign and not refine: honesty (#6, load-bearing) scored 0 — "Featured Projects" shows three projects that do not exist and the "Email Me" button mails hello@example.com — and the total of 10/30 is far below the 20 threshold.

Preserve from current design:
- Dark-theme grayscale tokens, src/app/globals.css:84-116 (near-black background oklch(0.12 0 0), neutral foreground, no hue). Extend the same neutral palette to light mode instead of the current blue-slate light tokens at globals.css:49-82.
- Geist Sans as the only typeface, src/app/layout.tsx:6-9.
- Real profile URLs, src/components/navigation/Header.tsx:48 (https://github.com/Balbader) and :53 (https://www.linkedin.com/in/basilalba/).
- The name "Basil Al Bader" and a quiet fixed header, Header.tsx:11-18.
- The theme toggle with its sr-only label, src/components/mode-toggle.tsx:21-25.
- About copy as raw material to cut down, src/components/home/about/AboutSection.tsx:13-20, and the skills list, src/components/home/skills/SkillsAndTechnologySection.tsx:4-14.
- The consistent Tailwind 4-px spacing scale (8–96 px; py-24 section rhythm).

Discard:
- Placeholder projects ("Project One/Two/Three", invented copy and stacks). Evidence: src/components/home/projects/Projects.tsx:6-22. Caused failure on principle #6.
- Placeholder contact links (mailto:hello@example.com, https://github.com, https://linkedin.com). Evidence: src/components/home/contact/ContactSection.tsx:18,24,30. Caused failure on principles #6 and #2.
- The decorative 100vh hero: three blurred blobs, grid overlay, infinite floating loops, cursor dot trail with emerald/sky/fuchsia colors, scroll line, and the "BALBADER" wordmark that differs from the name in the header. Evidence: src/components/home/hero/Hero.tsx:19-114, 151-181, 213-291. Caused failure on principles #5, #7, #10.
- Scroll-gated fade-in reveal that starts content at opacity 0 (start: "top 80%"); it leaves Contact invisible on viewports taller than about 1,565 px. Evidence: src/app/page.tsx:60-72. Caused failure on principles #2 and #8.
- The dead page-level animation block: five refs never attached, 9 "GSAP target null" console warnings, and a dead parallax. Evidence: src/app/page.tsx:19-87. Caused failure on principles #8 and #9.
- Whole-page "use client" rendering. Evidence: src/app/page.tsx:1. Caused failure on principle #9 (785 KB raw / 250 KB gzip initial JS for static content).
- Icon-before-every-heading and Sparkles-on-every-card decoration. Evidence: AboutSection.tsx:9, SkillsAndTechnologySection.tsx:22, Projects.tsx:30,43. Caused failure on principle #10.

Top 5 moves from the audit (verbatim):
1. #6 Honest — Replace the three placeholder projects with 2–4 real ones, each with a one-line outcome and a link; if none can be shown yet, remove the section rather than fake it. Evidence: Projects.tsx:6-22.
2. #2 Useful — Make contact real and always visible: a real email address, the real GitHub/LinkedIn URLs already in Header.tsx:48,53, and no scroll-gated reveal on it. Evidence: ContactSection.tsx:18,24,30; page.tsx:60-72 leaves Contact at opacity 0 on viewports taller than about 1,565 px.
3. #10 / #5 Less, unobtrusive — Replace the decorative 100vh hero with name, role, one sentence and a contact action, above the fold. Drop the blobs, grid, floating loops, parallax, cursor trail, scroll line and heading icons. Evidence: Hero.tsx:19-114, 151-181, 213-291.
4. #9 Environmentally friendly — Render the page on the server, ship client JS only where interaction exists, honor prefers-reduced-motion, and delete the dead animation block and unused Geist Mono. Evidence: page.tsx:1, 19-87; layout.tsx:11-14.
5. #3 / #8 Aesthetic, thorough — One heading voice, one palette across light and dark, label the icon links, fix "Developement", and give the page title Basil's name. Evidence: Hero.tsx:266, 283; globals.css:49-82; Header.tsx:47-56; layout.tsx:17-18.

Redesign principles in priority order:
1. #6 Honest — every claim on the page is true and checkable: real projects with links, real contact details, no superlatives ("cutting-edge", "innovative", "systems that don't just respond, but think" go). One name everywhere: "Basil Al Bader".
2. #2 Useful — a visitor knows who Basil is, sees real work, and has a working contact action within the first screen, on every viewport from 360 px wide to 2,500 px tall, with or without JavaScript.
3. #10 As little design as possible — every element earns its place; motion is at most one restrained entrance, off under prefers-reduced-motion, never hiding content.

Deliverables for the plan:
- New information architecture (not derived from old): decide which sections exist, given the primary task. Do not assume About / Skills / Projects / Contact survive as-is.
- New primary flow (low-fi, labeled, compared side-by-side to current): land → who/role → proof of work → contact.
- Content inventory Basil must supply before build: 2–4 real projects (title, one-line outcome, link), contact email, one-sentence positioning. Mark the plan blocked on these rather than inventing placeholders.
- Token decisions: one neutral palette for both themes, one heading weight, a type scale capped at ~6 sizes, the existing spacing scale.
- States checklist: empty (no projects yet → section hidden, not faked), loading (n/a, static), error (custom 404 in the same style), success (n/a), focus (visible on every link and button), disabled (n/a); plus no-JS and reduced-motion rendering.
- Weight budget: server-rendered page, initial JS well under 100 KB gzip, one font file, no idle animation.
- Accessibility: accessible names on icon links, a <main> landmark, a skip link, WCAG AA contrast in both themes (the current light-mode tagline is 2.7:1), working mobile navigation or none at all.
- Honesty audit on every user-facing string before ship, including <title> and meta description (currently "Portfolio | Full Stack Developer", no name).
- Migration path: the site is a single static page with no user state; replace in one deploy on main. Remove now-unused deps (three, @react-three/*, unused Radix packages) and assets (public/pro-profile-pic.png unless used, Next starter SVGs) in the same change.
- Cutover criteria: the old design is retired when the new page passes the honesty audit, shows real projects or no projects section, has a working email link, renders Contact visibly at 390×844 and 1200×2029 with JS disabled, logs zero console warnings, and passes `pnpm build`.

Anti-patterns to guard against (specific to REDESIGN):
- Porting old structure under new styling (the same five stacked sections with new colors).
- Keeping both designs behind a flag indefinitely.
- Redesigning to follow a trend rather than the principles above (no new blobs, grids, glows, 3D scenes or cursor effects — three.js is installed but should not be reached for).
- Treating the Preserve list as optional — it must be filled before this handoff is valid.
- Shipping placeholder content again "for now".
````
