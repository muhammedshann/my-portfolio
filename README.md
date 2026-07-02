# Muhammed Shan — Portfolio

**"Ink & Turmeric"** — an editorial, paper-first portfolio with a deep indigo
mid-act. Turmeric comes from the art in the hero portrait; indigo nods to the
historic Kerala dye trade. The signature is **kinetic variable typography**:
Fraunces' `wght` / `SOFT` / `WONK` axes respond to the cursor, so the display
type literally bends toward you.

## Stack
- **Vite + React**, **Tailwind CSS**
- **GSAP** + ScrollTrigger + `@gsap/react`, **Lenis** smooth scroll
- Fonts: **Fraunces variable** (display — opsz/wght/SOFT/WONK), **Instrument
  Sans** (body), **Space Mono** (utility), **Instrument Serif** (italic accents)

## Signature moments
- **Preloader** — ink curtain, serif word cycle, lifts onto the paper hero
- **Kinetic name** — hero letters grow heavier/softer near the cursor (variable axes)
- **Arch portrait** — Kerala-arch frame with turmeric offset, clip reveal + 3D tilt
- **Side rail** — fixed section index, blend-inverted, active-label animation
- **Work** — pinned horizontal gallery (desktop), serif ledger numerals
- **Approach** — sticky card stack, fade locked to actual covering
- **Footer signature** — "muhammed shan." with a weight+lift wave under the cursor
- Curved section transitions, velocity marquees, custom cursor, magnetic CTA,
  live Kochi clock, collage stickers on a graph-paper grid

All motion respects `prefers-reduced-motion`; touch gets calm fallbacks.

## Content
- Photo: `public/portrait.jpg` · Project images: `public/projects/*.jpg`
- Copy lives in each component under `src/components/`

## Run
```bash
npm run dev      # http://localhost:5773
npm run build    # production → dist/
```

## QA flags
- `?static` — final state, no entrance animation
- `?nosmooth` — disable Lenis (reliable programmatic scrolling)
