# Claude Code prompts for Gentrixs Web

## How to use (terminal)
```bash
cd gentrixs-web
npm install
claude                 # CLAUDE.md is read automatically
```
- Press **Shift+Tab** until "plan mode" shows for the big prompts (1, 2, 5, 8): Claude plans, you approve, then it builds.
- Paste **one prompt at a time**. Wait for it to finish and check it in the browser before the next one.
- After each good step: `git add -A && git commit -m "..."` so you can roll back (`git init` first if you have not).
- Use `/clear` between unrelated tasks so context stays clean.
- Replace anything in `[square brackets]` before sending.

---

## 0. First run: check everything works
```
Read CLAUDE.md and README.md. Run npm install and npm run build. Start npm run dev and tell me the local URL.
Then open the Home page at 1440px and 390px widths (use Playwright if available) and confirm: no console errors,
no horizontal scroll, preloader runs, the pinned sections (products, services, testimonials, lab) work.
Do not change any code. Only report.
```

## 1. Routing and shared layout: DONE
React Router, Curtain route transitions, shared Footer, `createIntro()` and `usePageMeta` are already in the project. Skip to prompt 2.

## 2. About page (built: edit it with prompts like this)
```
The About page exists: pages/About.tsx, sections/about/*, content/about.ts, styles/about.css (prefix ab-).
Change only what I ask below, keep the scroll sequences (hero parallax, values stack, pinned process steps) working.
Task: [e.g. add a "Founder" block after AboutIntro: name Sasikumar Rajendran, role [title], 18+ years across UI/UX,
front-end and GenAI, Coimbatore; placeholder portrait using <Placeholder>; do not invent a biography].
Copy goes in content/about.ts. Mobile: no pins. Respect reduced motion. Build must pass; check 1440px and 390px.
```

## 3. Services page: DONE (use this to adjust it)
```
The Services page exists (pages/Services.tsx, sections/services/*, content/services.ts, styles/services.css).
Change: [what you want, e.g. "add a 5th service 'AI consulting'" or "make the media panel 45% wide"].
Keep the desktop behaviour: media panel sticks, copy scrolls, next panel covers the previous one. Mobile stays stacked.
Check /services at 1440px and 390px and that Home pin values did not change.
```

## 4. Products list + product detail pages
```
Create src/pages/Products.tsx (list) and src/pages/ProductDetail.tsx (route /products/:slug).
Data: products already exist in content/home.ts. Move them to src/content/products.ts and extend the type with:
tagline, problem, howItWorks (3 steps), features (6 items), whoItIsFor, status ('live' | 'beta' | 'coming soon'), ctaLabel.
Update Home to import from the new file. Products: AI Market Pulse, ExamCraft, PostNexa.
- List page: large stacked cards with a media slot (<Placeholder>), name, one-liner, status chip, "View product" link.
- Detail page: dark hero with product name in huge display type, media slot, problem, how it works (sticky steps), features grid, who it is for, CTA "Ask for a demo" to /contact?product=[slug], next-product link at the bottom.
- Unknown slug shows the 404 page.
Copy must be marked placeholder where I have not supplied facts; do not invent metrics or customer names.
```

## 5. Contact page + real form (plan mode)
```
Plan first. Build the Contact page at src/pages/Contact.tsx.
- Move the form out of sections/Contact.tsx into components/ui/ContactForm.tsx so Home and the Contact page share it.
- Fields: name, email, company (optional), service (select), budget range (select, optional), message, and a honeypot field (hidden, rejects bots).
- Read ?product=slug and ?service=... from the URL and pre-select them.
- Validation with clear inline errors (no alert()), disabled button while sending, success and failure states, all through submitContact() in lib/api.ts. Extend ContactPayload and the API doc in README.
- Page also shows email, city, local time (IST), and a "What happens next" 3-step list.
- Keep demo mode when VITE_API_URL is empty.
Do not add a form library. Check 1440px and 390px, keyboard-only submit, and the build.
```

## 6. Replace placeholders with real assets
```
I added real assets in public/media/ ([list file names]). Wire them in without changing layout:
- Product images -> image field in src/content/products.ts (use width/height, loading="lazy", object-cover).
- Lab thumbnails -> LabShot src (videos: muted, loop, playsInline, poster image, only play while the lab section is in view).
- Convert nothing yourself; if an asset is too large (>400 KB image, >3 MB video) tell me which and suggest sizes.
Check the Lab ribbon on desktop and mobile still animates smoothly, and that images do not shift layout (CLS).
```

## 7. Swap in the real hero 3D
```
Replace the placeholder canvas in src/components/three/HeroField.tsx with my 3D scene: [Spline URL | .glb file in public/models/ | Three.js code I paste].
Keep: root element id="field" (Stage.tsx fades and scales it), pointer-follow rotation, pausing when off-screen, heroSpin.boost on fast scroll.
Use @react-three/fiber + drei only if needed and lazy-load the whole component (React.lazy + Suspense) so the first paint stays fast.
Provide a static fallback (poster image) for reduced motion and for devices where WebGL fails. Cap devicePixelRatio at 1.5.
Run build, report bundle size change, test 1440px and 390px.
```

## 8. SEO + GEO (plan mode)
```
Plan first. Make the site discoverable by Google and by AI answer engines.
- Per-route title, description, canonical, Open Graph and Twitter tags (extend usePageMeta).
- JSON-LD: Organization (Gentrixs, Coimbatore, hello@gentrixs.com), WebSite, and SoftwareApplication per product.
- public/robots.txt, public/sitemap.xml (all routes), public/llms.txt (short plain-text summary of who we are, services, products, contact).
- Semantic headings check on every page (one h1).
- Tell me honestly whether a client-side Vite SPA is enough for SEO here, and compare: (a) prerendering with vite-plugin-ssr / react-snap style static export, (b) migrating to Next.js. Recommend one with the effort for each. Do not migrate without my approval.
```

## 9. Performance + accessibility pass
```
Audit only, then fix the safe items.
- Run Lighthouse (mobile + desktop) on / and report Performance, Accessibility, SEO, Best Practices.
- Fix: missing alt/labels, contrast failures, focus order in the menu, aria-expanded/aria-controls, skip-to-content link, font-display, unused CSS/JS.
- Do NOT touch pinned-section values, motion timing or the design. If a fix would change the look, list it instead of doing it.
- Confirm prefers-reduced-motion shows a complete static page.
Report before/after scores.
```

## 10. Backend: FastAPI starter (separate repo/folder)
```
Create a sibling folder ../gentrixs-api (FastAPI + Pydantic v2, Python 3.12, uv or pip).
Endpoints:
- GET /api/health
- POST /api/contact  body {name, email, company?, service, budget?, message, honeypot?} -> validate, reject if honeypot filled,
  rate limit 5/hour per IP, store in Postgres (SQLAlchemy 2 + Alembic) table contact_leads, send a notification email via [SMTP | Resend], return 201 {id}.
- CORS allows only http://localhost:5173 and [production domain], from env vars.
- .env.example, README with run steps, pytest tests for validation, honeypot and rate limit.
No auth yet. Then in gentrixs-web set VITE_API_URL and confirm the real form submits end to end (show me the DB row).
```

## 11. Admin-editable content (later)
```
Plan first. I want to edit testimonials, products and page copy without code changes.
Propose a small content model (tables + JSON shapes that match src/types/content.ts), the API endpoints, a minimal admin login,
and how the frontend loads content (fetch with a typed client in lib/api.ts, bundled content/*.ts as fallback if the API is down).
Compare Supabase vs own FastAPI for this (I use FastAPI/Django + React + Supabase + Tailwind/shadcn). Recommend one, with an ordered build plan. No code yet.
```

## 12. Deploy
```
Prepare deployment for the frontend on [Vercel | Netlify | Cloudflare Pages].
Add SPA fallback rewrite to index.html, cache headers for /assets (immutable), environment variable docs,
and a GitHub Actions workflow that runs npm ci, npm run build on every push. Do not deploy; give me the exact steps and what I must click.
```

---

## Small-change prompt template (use for everything else)
```
Task: [one change, e.g. "make the hero headline 10% smaller on desktop and add a 'Scroll' hint at bottom center"].
Where: [file or section name].
Constraints: follow CLAUDE.md; touch only the files needed; no refactors.
Done when: npm run build passes and you have checked 1440px and 390px. Tell me what you changed and anything you did not verify.
```

## Bug-report prompt template
```
Bug: [what you see], on [desktop | mobile | both], at [section / scroll position].
Expected: [what should happen]. Reference (optional): [screen recording or screenshot path].
First reproduce it and find the cause; explain the cause in 2 lines BEFORE changing code. Then fix with the smallest change
and confirm the neighbouring pinned sections still start and end where they did (/?debug, __ST.getAll().filter(t=>t.pin)).
```
