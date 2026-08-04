# Viren Padarthi — Product Portfolio

A cinematic, editorial single-page portfolio with keynote-style scroll motion, built to your exact color, type, and content spec.

## Design system

- Background `#FAFAF8`, secondary `#F3F4F6`, cards pure white, hairline borders `#E5E7EB`
- Text `#101010` / `#555555`, accent Deep Navy `#0F172A`, highlight Apple Orange `#FF7A30`, success `#34C759`
- Type: SF Pro Display with Inter fallback (Inter loaded via font link; SF Pro used natively on Apple devices)
- Oversized display headings, generous whitespace, restrained radii and shadows — no glassmorphism, no neon

## Sections (one page, anchor navigation)

1. **Nav** — sticky, transparent at top, turns solid white with hairline border on scroll. `VP` logo, links: About, Projects, Experience, Skills, Resume, Contact. Mobile sheet menu.
2. **Hero** — full viewport, headline "Building AI Products That People Actually Want To Use.", subheadline, description, three buttons (View Projects, Download Resume, Contact Me). Very subtle animated gradient wash + mouse-parallax depth; content fades and lifts away on scroll.
3. **About** — two columns: large portrait left, cards right (Who I Am, Current Focus, What I Love chips, Current Mission).
4. **Featured Projects** — the centerpiece. Four alternating left/right rows with large rounded screenshot cards, soft shadow, gentle image zoom on hover. Each shows title, status pill (LIVE / MVP / Concept), category, Problem, Solution, Features, Tech, What I Learned, and buttons.
  - Who's Dat! — Live Demo (placeholder until you send the URL), GitHub
  - Schooler — Live Demo → [https://schoolerhubs.lovable.app](https://schoolerhubs.lovable.app), GitHub
  - FlyBack — Coming Soon (disabled), GitHub
  - TAXXY — Coming Soon (disabled)
5. **Skills** — floating cards grouped into Languages, Frameworks, AI, Tools, Product; lift on hover, staggered reveal.
6. **Experience** — vertical timeline: KU Memorial Union Crew Lead, Science Laboratory Assistant, each with highlight chips.
7. **Resume** — preview panel + Download button, wired to a placeholder file you swap for your real PDF.
8. **Contact** — "Let's Build Something Meaningful." with Email ([v216p014@ku.edu](mailto:v216p014@ku.edu)), GitHub, LinkedIn, Resume buttons.
9. **Footer** — minimal: "Designed and Built by Viren Padarthi. © 2026".

## Imagery

AI-generated placeholders in matching editorial style: one professional portrait and four product mockups (mobile app for Who's Dat!, dashboards for Schooler / FlyBack / TAXXY). Easy to swap later.

## Motion

Scroll-reveal fades that rise into place, staggered card entrances, hover lifts on buttons and cards, animated counters, nav transform, hero parallax. Smooth anchor scrolling. All motion respects `prefers-reduced-motion`.

## Technical notes

- Single route at `/` (replaces the placeholder index), split into focused section components under `src/components/portfolio/`.
- Tokens added to `src/styles.css` as oklch semantic variables — no hardcoded color classes in components.
- Motion via `motion` (Framer Motion) plus an IntersectionObserver reveal hook; Inter loaded through a `<link>` in `__root.tsx`.
- Route `head()` gets portfolio-specific title, description, og/twitter tags, and Person JSON-LD.
- No backend needed — contact is a mailto link.

## Follow-ups from you

- Who's Dat! live demo URL and GitHub repo links (buttons ship as placeholders until then)
- Your resume PDF