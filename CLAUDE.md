# Gentrixs Web: project rules for Claude Code

Frontend for gentrixs.com (AI studio, Coimbatore). Vite + React 19 + TypeScript + Tailwind v4 + GSAP/ScrollTrigger + Lenis.
Pages so far: Home (`/`), About (`/about`), Services (`/services`), Work (`/work`), case study (`/work/:slug`), Contact (`/contact`, no FAQ section), plus a 404. Three.js objects live in `components/three/` and load lazily; never import them statically from a page. Routing is React Router (BrowserRouter). Backend does not exist yet. Read README.md for the folder map.

## Commands
- `npm run dev` (http://localhost:5173), `npm run build` (tsc + vite build, must pass), `npm run preview`
- Open any page with `?debug` to get `__ST.getAll()` in the console (ScrollTrigger inspector).

## Design language (do not drift from it)
- Monochrome, cinematic, Trionn-inspired motion: dark `ink` stage, light `plate` chapters, blind-wipe transitions, text fill reveals, pinned sequences.
- Tokens: `bg-ink` `text-bone` `bg-plate` `text-plate-ink` `text-mute`, `font-display` (Familjen Grotesk), `font-body` (Hanken Grotesk), `font-mono` (JetBrains Mono), `ease-studio`, breakpoint `desk:` = 900px.
- Headings: tight tracking (-.06em), line-height ~.9, `text-wrap:balance`. Small mono uppercase captions (`.cap`, `.ulink`).
- No orange, no gradients on UI chrome, no stock "SaaS template" look, no emoji. Wordmark is `components/ui/Wordmark` (never retype the logo as text).
- Do not clone Trionn's brand or copy. Experience only.

## Hard rules
1. **Content lives in `src/content/*.ts`**, typed by `src/types/content.ts`. Components never hard-code copy. New page = new content file.
2. **Every server call goes through `src/lib/api.ts`.** No `fetch` inside components. Base URL from `VITE_API_URL`; empty means demo mode.
3. **Do not rewrite `src/styles/site.css` into utilities** and do not change its pinned-section values (heights, `end:` lengths, `top`/`left` offsets) without testing; scroll sequences depend on them. Add new page styles in new files or with Tailwind utilities.
4. **GSAP only inside `useGSAP` (from `lib/motion`)** with a `scope` ref. Return cleanup for anything you create outside GSAP (listeners, tickers, text splits via `splitText().revert`). Use `gsap.matchMedia()` with `DESKTOP` / `MOBILE` from `lib/motion`; mobile never gets desktop-only pins.
5. **ScrollTrigger order matters.** Sections create triggers in DOM order. Keep sections in visual order in the page file. After changing layout above a pinned section, verify pin start/end values.
6. **Respect `reduceMotion`**: with it on, the page must stay complete and readable (no `.js` class, no pins, no hidden content).
7. Placeholders stay visibly marked (`Placeholder`, `.slot-tag`, "Sample content"). Never invent client names, quotes, numbers or logos.
8. Accessibility: one `h1` per page, real `<a>`/`<button>`, labels on inputs, focus-visible kept, alt text on real images.
9. Performance: lazy-load below-the-fold images, `width`/`height` on images, no new heavy dependency without asking.
10. TypeScript strict; no `any`. `npm run build` must pass before you say a task is done.

## Routing and page conventions (already in place)
- Use plain `<a href="/page">` or `<a href="/#section">`. `components/layout/Curtain.tsx` intercepts internal links, plays the wipe, changes route and scrolls. Do not add `<Link>` or manual scroll code.
- Every page entrance uses `createIntro()` from `lib/intro.ts` (preloader on first visit only). A page that never calls it leaves the preloader on screen.
- Every page ends with a dark closing section containing `<Footer />`, and sets its title with `usePageMeta`.
- Per-page styles go in `src/styles/<page>.css` (imported in `index.css`), class prefix per page (`sv-` for Services).
- The header "Let's talk" button opens `components/layout/TalkPanel.tsx` (state in `lib/ui-context`, `setTalk`). The inquiry form lives once in `components/ui/ContactForm.tsx`; change fields there, not per page.
- Never run a GSAP opacity tween directly on `.ulink` (it has a CSS opacity transition and ends up invisible); animate its `.links` wrapper.
- Services page is the reference for new pages: `pages/Services.tsx`, `sections/services/*`, `content/services.ts`.

## How to verify (do this before finishing any UI task)
- Run `npm run build`.
- Start `npm run preview` and check in a real browser at **1440px and 390px**: no horizontal scroll, no console errors, pinned sections start/end correctly, menu + in-page links work.
- If Playwright is available, take screenshots at both widths and look at them; do not claim a motion "works" from code reading alone.
- For motion changes, compare against the previous behaviour; say what changed.

## Working style
- Plan first for anything that touches more than 3 files: list files to change, then wait for my OK.
- One task per prompt. Do not refactor unrelated code. Do not rename or reformat files you were not asked to touch.
- Reply to me in Tanglish (Tamil + English mix), short. Code, commits and comments stay in English.
- When a decision is mine (copy, brand, pricing, legal text), ask or leave a clearly marked placeholder.

## Planned structure (build in this order)
1. DONE: router, shared Footer, Services page
2. DONE: Work, Contact and About pages. Next: product detail pages
3. SEO/GEO (meta, JSON-LD, sitemap, llms.txt), prerender or SSR decision
4. Backend (FastAPI or Django) + contact form + admin content, then deploy
