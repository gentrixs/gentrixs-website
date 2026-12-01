# Gentrixs Web (frontend)

Gentrixs website (Home, Services and Work pages so far), built with React 19, TypeScript, Vite, Tailwind CSS v4, GSAP (ScrollTrigger) and Lenis.
It is a direct port of the approved HTML prototype: the same layout, motion and scroll lengths.

## Run

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build into dist/
npm run preview    # serve dist/ locally
```

Node 20 or newer.

See also: `CLAUDE.md` (rules for Claude Code) and `docs/PROMPTS.md` (ready prompts for each next step).

## Folder map

```
src/
  main.tsx                 fonts, global CSS, bootMotion() (Lenis + GSAP setup), React root
  App.tsx                  global layers (preloader, curtain, cursor, header, menu) + the page
  pages/                   Home.tsx, About.tsx, Services.tsx, Work.tsx, WorkDetail.tsx (/work/:slug), Contact.tsx, NotFound.tsx (routes are listed in App.tsx)
  sections/                one file per section: Stage (hero/about/values), Facts, Products,
                           Services, Process, Testimonials, Lab, Contact (+ footer)
  components/layout/       Header, Menu, Preloader, Curtain, Cursor, Grain, Blinds
  components/ui/           Wordmark, Placeholder, LabShot
  components/three/        HeroField: the 3D placeholder (canvas)
  sections/services/       Services page: ServicesStage, ServiceRows, ServicesCta
  content/home.ts          Home copy and data (edit text here, not in components)
  content/services.ts      Services page copy
  content/contact.ts       Contact page copy, budgets, booking link (placeholders)
  content/about.ts         About page copy (first draft: hero, intro, values, CTA); process steps come from services.ts
  content/work.ts          Work page projects (entries with sample: true are placeholders)
  types/content.ts         shapes of that data (the backend should return the same shapes)
  lib/motion.ts            GSAP/Lenis setup + splitText / fillText helpers
  lib/intro.ts             createIntro(): preloader on first visit + page entrance timeline
  hooks/usePageMeta.ts     per-page title and description
  lib/ui-context.tsx       menu open/close state
  lib/api.ts               every backend call lives here
  assets/brand/            wordmark SVGs + wordmark.ts (path used by header, preloader, footer)
  styles/site.css          studio styles from the prototype (inside @layer components)
  index.css                Tailwind import + brand tokens (@theme)
```

## Styling

Brand tokens are Tailwind theme values, so new pages can use utilities directly:
`bg-ink`, `text-bone`, `bg-plate`, `text-plate-ink`, `text-mute`, `font-display`, `font-body`, `font-mono`, `ease-studio`, and a `desk:` breakpoint (900px).

The home page's own styles stay in `styles/site.css` because the pinned scroll sequences depend on exact values there.
That file sits in `@layer components`, so any Tailwind utility you add on an element wins over it.

## Swapping placeholders

| What | Where |
|---|---|
| Hero 3D | `components/three/HeroField.tsx`: replace the canvas with your Three.js / R3F / Spline scene; keep `id="field"` on its root |
| Home "Our services" board | `components/ui/ServiceWiring.tsx`: centre chip, circuit traces and one line-art shape per service (`ServiceShape`, same order as `services` in `content/home.ts`); sequence in `sections/Services.tsx` |
| Services page orbit 3D | `components/three/OrbitField.tsx` (reads `orbit.p`, 0 to 1 through the dark stage) |
| Work page hero 3D mark | `.wk-mark` in `sections/work/WorkStage.tsx` (keep id="wkMark"); the dust is `components/three/Particles.tsx` |
| About hero object | `components/three/AiHead3D.tsx` (chrome assistant head drawn as draggable strips); swap it inside `.ab-obj` in `sections/about/AboutHero.tsx` |
| About copy | `content/about.ts` is a first draft (story, Est. year, values): check every line |
| "Let's talk" popup | `components/layout/TalkPanel.tsx` (full-screen panel opened by the header button) + `styles/talk.css`; copy in `talkPanel` in `content/contact.ts`; the form is the shared `components/ui/ContactForm.tsx` (also used on the Contact page) |
| Contact hero object | `components/three/Wordmark3D.tsx` (floating metal wordmark) + `IconField.tsx` (glass AI icons); booking link `bookingUrl` in `content/contact.ts` |
| Case study text and visuals | `detail` per item in `content/work.ts` (tagline, services, challenge, approach, outcome, whatWeDid, gallery) |
| Work page project media | `media` field per item in `content/work.ts` (10:7 image or video) |
| Services page media | `media` field per service in `content/services.ts` (image or .mp4/.webm) |
| Product shots (1600×1100) | `image` field per product in `content/home.ts` |
| Fact card images | `components/ui/Placeholder` accepts `src` |
| Lab thumbnails | `LabShot` accepts `src` (image or .mp4/.webm) |
| Client quotes | `testimonials` in `content/home.ts`; set `testimonialsAreSamples = false` to remove the "sample" tag |

## Connecting the backend

1. Copy `.env.example` to `.env` and set `VITE_API_URL` (e.g. `http://localhost:8000/api`).
2. The contact form calls `submitContact()` in `src/lib/api.ts` → `POST {VITE_API_URL}/contact` with JSON
   `{ name, email, service, message, company?, budget? }` (the hidden `website` honeypot is dropped in the browser). Any 2xx response counts as success.
   With `VITE_API_URL` empty the form runs in demo mode and sends nothing.
3. To load copy from a CMS/API later, add fetchers to `lib/api.ts` that return the types in `types/content.ts`
   and pass the data into the sections instead of importing `content/home.ts`.
   Allow the site's origin in the backend's CORS settings.

## Hosting note
Routes are client-side (`/services`). The host must serve `index.html` for unknown paths (SPA fallback), or a refresh on `/services` returns 404.

## Motion notes

- Sections register their ScrollTriggers in page order. Keep new sections in their visual order in `pages/Home.tsx`, or pinned sections below them will measure wrong.
- Users with "reduce motion" switched on get a static, fully readable page (no `.js` class, no pins).
- Open the site with `?debug` to inspect triggers in the console: `__ST.getAll()`.
- Tested in headless Chrome at 1440px and 390px; check on real phones before launch.
