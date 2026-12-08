# Premium Redesign ("Layered sanctuary") Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Restyle every public page of the KingGen site into the approved "Layered sanctuary" look (depth, gold accents, glass and paper cards, signature stone-build hero) without changing copy, flow or brand identity.

**Architecture:** A small shared visual system (CSS tokens in `app/globals.css`, primitives in `app/components/premium/`, a CSS-driven motion layer in `app/components/motion/premium/`) is built first, then applied page by page. Motion is IntersectionObserver plus CSS, not framer-motion, so text is visible in server HTML and nothing waits on JavaScript. The header goes transparent only when a hero marked `data-header-overlay` is on the page.

**Tech Stack:** Next.js 16 App Router, React 19, TypeScript 5, Tailwind CSS 4, Vitest + React Testing Library (jsdom), sharp (dev) for the one asset script.

**Spec:** `docs/superpowers/specs/2026-12-07-premium-redesign-design.md` (approved). Visual reference: Figma file `VpcheeHZyIBEpQ89QL9YnU`, node `12:2`.

## Global Constraints

- Palette only from `app/globals.css` brand tokens (#3b5e3a, #2d4a2c, #4a6b4a, #7ba390, #c4973b, #a67f2e, #f0d38a, #0e180f, #f0ede8, #e8e4df, text #294429 / #2f4a2f / #4d694d). Tints and alpha allowed; no new hues.
- Fonts: Cormorant Garamond (`font-heading`) and Nunito Sans (body), already self-hosted. No new font files.
- No copy changes in `app/content/*.ts` or `app/config/site.ts`. LeeAnn's Services & Referrals text renders verbatim.
- No contact form, email or phone anywhere (PR #84).
- No new runtime dependencies. New images: only the stone mark WebP, at most 150 KB.
- Every animation honours `prefers-reduced-motion: reduce` (no motion at all, content shown). No looping motion except the hero float and glow, which stop under reduced motion.
- Text is visible in the server-rendered HTML (no `opacity:0` inline styles on content).
- Keep: one `h1` per page, 44px minimum tap targets, AA contrast, existing aria labels.
- Crisis info (988, 911) keeps its current position and prominence on Client Information, Privacy and Disclaimer.
- Gold buttons only for the single main hero action per page and for Donate actions; all other primary buttons stay green; Call/Text 988 unchanged.
- No em dashes in any user-facing or commit text.
- `npm run test:run`, `npm run lint`, `npm run build` all pass at the end of every task that touches code.
- Do not change `vercel.json` (production is deliberately gated behind manual promotion).

## Review Focus

1. **JavaScript off or slow to hydrate:** every heading and paragraph is readable in server HTML; reveal classes only hide content after `html.motion-ready` is set. Test in Task 3.
2. **Reduced motion:** no reveal transforms, no stone build, no float, no parallax, no route fade. Test in Task 3 and Task 6.
3. **Headline without the accent phrase** (e.g. if `acceptingExternalReferrals` flips and the headline changes): renders as plain text, never drops words. Test in Task 3.
4. **Pages with no dark hero** (`/admin`, `/forms`, 404 on unusual paths): header stays solid white and readable. Test in Task 5.
5. **320px phones:** no horizontal scroll from bento grids, fanned cards or overlapping strips. Browser check in Task 7 and Task 12.

---

## File Structure

- `app/globals.css` (modify): new tokens and utility classes: `.surface-sanctuary`, `.surface-paper`, `.glass-panel`, `.paper-panel`, `.gold-hairline`, `.gold-glow`, `.hero-curve`, `.btn-gold-sweep`, reveal and hero keyframes, header overlay rules, footer overlap rule.
- `app/components/premium/` (create): `Eyebrow.tsx`, `GoldRule.tsx`, `GlassPanel.tsx`, `PaperPanel.tsx`, `BentoGrid.tsx`, `CertificatePanel.tsx`, `AccentHeadline.tsx`, `index.ts`, `premium.test.tsx`.
- `app/components/motion/premium/` (create): `Reveal.tsx`, `ParallaxLayer.tsx`, `StoneMark.tsx`, `MotionReady.tsx`, `index.ts`, `motion.test.tsx`.
- `app/template.tsx` (create): 200ms route fade wrapper.
- `app/components/Section.tsx`, `Button.tsx`, `Header.tsx`, `Footer.tsx`, `InnerPageHero.tsx`, `Hero.tsx`, `ServiceAvailabilityCard.tsx`, `index.ts` (modify).
- `app/components/home/` (create): `HomeHero.tsx`, `TrustStrip.tsx`, `InstagramFan.tsx`.
- Pages (modify): `app/page.tsx`, `services`, `get-support`, `about`, `donate`, `for-grant-writers`, `privacy`, `disclaimer`, `not-found.tsx`; hidden pages only as needed to keep building.
- `scripts/extract-stone-mark.mjs` (create) and `public/brand/curated/logo/stone-mark.webp` (generated, committed).

---

### Task 1: Tokens, primitives and button treatment

**Files:**
- Modify: `app/globals.css`, `app/components/Button.tsx`, `app/components/index.ts`
- Create: `app/components/premium/{Eyebrow,GoldRule,GlassPanel,PaperPanel,BentoGrid,CertificatePanel,index}.tsx|ts`
- Test: `app/components/premium/premium.test.tsx`

**Interfaces:**
- Produces:
  - `Eyebrow({ children, tone?: "gold" | "gold-light", align?: "left" | "center", className? })` renders `<p>` with a 36px x 1.5px gold rule before uppercase letter-spaced text (`tracking-[0.18em]`, `text-xs sm:text-sm`, bold).
  - `GoldRule({ className?, orientation?: "horizontal" | "vertical" })` decorative, `aria-hidden`.
  - `GlassPanel({ children, as?: "div" | "article" | "section", interactive?: boolean, className? })` uses `.glass-panel` (white 6 to 10% fill, `backdrop-blur-md`, 1px `--brand-gold-light` at 35% border, top inner highlight).
  - `PaperPanel({ children, as?, accent?: "top" | "corner" | "none", interactive?: boolean, className? })` uses `.paper-panel` (near-white, `--shadow-premium`, 2px gold hairline on top by default).
  - `BentoGrid({ children, className? })` and `BentoItem({ children, span?: "feature" | "tall" | "wide" | "default", className? })`: 1 column below `md`, 12-column grid from `md`; `feature` = `md:col-span-7 md:row-span-2`, `tall` = `md:col-span-5 md:row-span-2`, `wide` = `md:col-span-6`, `default` = `md:col-span-5`.
  - `CertificatePanel({ title, children, footer?, headingLevel?: 2 | 3, className? })`: paper card, inset 1.5px gold frame (12px inset), small cross seal (existing `CrossIcon` in a gold ring) above the heading.
  - Button: new prop-free behaviour: all variants `rounded-full`; `gold` variant gains class `btn-gold-sweep` (one slow light sweep on hover, pointer devices only via `@media (hover: hover)`).
  - Exported from `app/components/index.ts` as `export * from "./premium"`. Names must not collide with motion's existing `GlassCard`.

- [ ] **Step 1: Write the failing tests** in `premium.test.tsx`:
  - `it("Eyebrow renders a decorative rule and the label")`: rule element has `aria-hidden="true"`; text "OUR IMPACT" present.
  - `it("CertificatePanel renders heading at the requested level with a decorative seal")`: `getByRole("heading", { level: 2, name: "Services & Referrals" })`; seal container has `aria-hidden="true"`.
  - `it("BentoItem feature span applies the 7-column row-span-2 classes")`: className contains `md:col-span-7` and `md:row-span-2`.
  - `it("PaperPanel defaults to a top gold hairline")`: className contains `gold-hairline`.
  - `it("gold Button carries the sweep class and other variants do not")`.
- [ ] **Step 2: Run** `npx vitest run app/components/premium` and expect FAIL (modules not found).
- [ ] **Step 3: Add tokens and utilities to `app/globals.css`**: `--glass-fill: rgba(255,255,255,0.07)`, `--glass-border: rgba(240,211,138,0.35)`, `--gold-hairline: linear-gradient(90deg, transparent, var(--brand-gold), transparent)`, `--glow-gold: radial-gradient(closest-side, rgba(240,211,138,0.32), rgba(196,151,59,0))`, `--sanctuary: linear-gradient(160deg, #1e331e 0%, var(--brand-primary-dark) 45%, var(--brand-primary) 100%)` (#1e331e is a shade of brand-primary-dark, allowed as a tint), plus the classes listed in File Structure. `.btn-gold-sweep` uses a `::after` gradient moved with `transform` over 900ms on hover.
- [ ] **Step 4: Implement the primitives and Button change** with the signatures above.
- [ ] **Step 5: Run** `npx vitest run` and expect all tests PASS (existing 46 plus new).
- [ ] **Step 6: Commit** `feat(ui): premium tokens and primitives`.

### Task 2: Section surfaces

**Files:**
- Modify: `app/components/Section.tsx`
- Test: `app/components/premium/premium.test.tsx` (add)

**Interfaces:**
- Consumes: `.surface-sanctuary`, `.surface-paper`, `.gold-glow` from Task 1.
- Produces: `Section` gains variants `"sanctuary"` (dark) and `"paper"` (light) and props `glow?: "left" | "right" | "none"` (default `"none"`), `watermark?: boolean` (default `true`), `overlapTop?: boolean` (adds `-mt-16 md:-mt-24 pt-0` and `z-20`, used for strips pulled over the previous section). Existing variants keep working unchanged.

- [ ] **Step 1: Failing tests:** `it("sanctuary section is dark and renders a glow when asked")` (section has `section-dark`, a child with `gold-glow`); `it("paper section is light without a dark overlay")`; `it("overlapTop pulls the section up")` (className contains `-mt-16`).
- [ ] **Step 2: Run** `npx vitest run app/components/premium` and expect FAIL.
- [ ] **Step 3: Implement** in `Section.tsx`; sanctuary texture opacity 0.35, paper texture opacity 0.05.
- [ ] **Step 4: Run** `npx vitest run` and expect PASS.
- [ ] **Step 5: Commit** `feat(ui): sanctuary and paper section surfaces`.

### Task 3: Motion layer (reveal, headline, parallax, route fade)

**Files:**
- Create: `app/components/motion/premium/{Reveal,ParallaxLayer,MotionReady,index}.tsx|ts`, `app/components/premium/AccentHeadline.tsx`, `app/template.tsx`
- Modify: `app/layout.tsx` (mount `<MotionReady />`), `app/globals.css`, `app/components/index.ts`
- Test: `app/components/motion/premium/motion.test.tsx`

**Interfaces:**
- Produces:
  - `MotionReady()` client component: on mount, unless `matchMedia("(prefers-reduced-motion: reduce)").matches`, adds class `motion-ready` to `document.documentElement`. Renders `null`.
  - `Reveal({ children, as?: "div" | "li" | "section", delay?: number /* ms */, className? })` client component: renders with `data-reveal` and `style={{ "--reveal-delay": `${delay}ms` }}`; an IntersectionObserver (threshold 0.12, once) adds `is-revealed`. CSS: `.motion-ready [data-reveal]:not(.is-revealed) { opacity:0; transform: translateY(16px); filter: blur(4px) }`, transition 600ms with `transition-delay: var(--reveal-delay)`. Without `motion-ready` nothing is hidden.
  - `stagger(index: number, step = 70, cap = 400): number` exported from `Reveal.tsx`, returns `Math.min(index * step, cap)`.
  - `AccentHeadline({ text: string, accent: string, as?: "h1" | "h2", className?, lines?: boolean })`: if `text` contains `accent`, renders the words before it, then `<em className="accent-italic">` with the accent text (Cormorant italic, `--brand-gold-light` on dark, `--brand-gold-dark` on light via `data-tone`), then the rest; otherwise renders `text` unchanged. When `lines` is true each part is wrapped in `.headline-line` spans that get the masked-rise keyframe (`hero-line-rise`, 700ms, 90ms apart) only under `.motion-ready`.
  - `ParallaxLayer({ children, max?: number /* px, default 32, clamp to 40 */, className? })` client: translates on scroll with requestAnimationFrame, `aria-hidden`, does nothing when reduced motion is set.
  - `app/template.tsx`: wraps children in `<div className="route-fade">`; CSS keyframe 200ms opacity only, disabled by the existing reduced-motion block.

- [ ] **Step 1: Failing tests** (stub IntersectionObserver and matchMedia with `vi.stubGlobal` like `Counters.test.tsx`):
  - `it("Reveal content has no inline opacity and is in the DOM before observing")`: `container.innerHTML` does not contain `opacity`.
  - `it("Reveal adds is-revealed when intersecting")`: trigger the stubbed observer callback with `isIntersecting: true`; element has class `is-revealed`.
  - `it("stagger caps at 400ms")`: `stagger(3) === 210`, `stagger(10) === 400`.
  - `it("MotionReady does not mark the document under reduced motion")`: matchMedia returns `matches: true`; `document.documentElement.classList.contains("motion-ready") === false`.
  - `it("AccentHeadline wraps the accent phrase in em")`: text "Free Gospel-centered counseling for women.", accent "for women." gives `em` text "for women." and full `textContent` equal to the input.
  - `it("AccentHeadline renders plain text when the accent is missing")`: accent "for men." gives no `em`, `textContent` equals the input.
- [ ] **Step 2: Run** `npx vitest run app/components/motion/premium` and expect FAIL.
- [ ] **Step 3: Implement** the components, CSS and `template.tsx`; mount `<MotionReady />` in `app/layout.tsx` body.
- [ ] **Step 4: Run** `npx vitest run` and expect PASS.
- [ ] **Step 5: Commit** `feat(motion): css reveal, accent headline, parallax, route fade`.

### Task 4: Stone mark asset and StoneMark component

**Files:**
- Create: `scripts/extract-stone-mark.mjs`, `public/brand/curated/logo/stone-mark.webp`, `app/components/motion/premium/StoneMark.tsx`
- Test: `app/components/motion/premium/motion.test.tsx` (add)

**Interfaces:**
- Produces:
  - `scripts/extract-stone-mark.mjs`: reads `assets/brand-source/kinggen-logo and background files/logo/USE-FOR_navbar-favicon-footer_icon-only_white-bg_960x960.svg`, decodes its embedded base64 PNGs, uses the 2084px full-color art (the one whose stones are colored, index 3 in document order) and the 2084px white silhouette mask (index 0) as alpha, crops to the stones' bounding box above the wordmark (first fully empty mask row below y=300), writes WebP (`quality: 86, alphaQuality: 90`). Expected output about 795 x 1307. Fail loudly if the image count or sizes differ.
  - `StoneMark({ size?: "hero" | "compact", animate?: boolean, className? })` server component: `next/image` of `/brand/curated/logo/stone-mark.webp`, `alt=""` with `aria-hidden` wrapper (the hero has its own `h1`), `priority` when `size === "hero"`; renders `.stone-glow` behind and a soft ground shadow. When `animate`, adds class `stone-build`: CSS `clip-path: inset(100% 0 0 0)` to `inset(0)` over 1.4s ease-out, then `stone-float` (translateY 0 to -6px, 8s, infinite alternate) and `.stone-glow` `glow-breathe` (opacity 0.7 to 1, 6s). All three only under `.motion-ready`; the static image is fully visible otherwise.

- [ ] **Step 1: Run** `node scripts/extract-stone-mark.mjs` after writing it; expected stdout includes `stone-mark.webp 795x1307` (plus or minus 2px) and size at most 150 KB (`ls -la public/brand/curated/logo/stone-mark.webp`).
- [ ] **Step 2: Failing test** `it("StoneMark hides the decorative image from screen readers and only animates when asked")`: wrapper `aria-hidden="true"`; with `animate` the wrapper class contains `stone-build`, without it does not.
- [ ] **Step 3: Implement** `StoneMark.tsx` and its CSS.
- [ ] **Step 4: Run** `npx vitest run` and expect PASS.
- [ ] **Step 5: Commit** `feat(brand): transparent stone mark from original art`.

### Task 5: Header overlay and footer overlap

**Files:**
- Modify: `app/components/Header.tsx`, `app/components/Footer.tsx`, `app/globals.css`
- Test: `app/components/public-ui.test.tsx` (add)

**Interfaces:**
- Consumes: heroes in later tasks render a root element with `data-header-overlay`.
- Produces:
  - Header computes `overlay = !scrolled && !mobileMenuOpen && heroPresent`, where `heroPresent` is re-checked on mount and on `pathname` change via `document.querySelector("[data-header-overlay]") !== null`. Header gets `data-overlay={overlay ? "true" : "false"}`. Overlay styles: transparent background, white wordmark and links, `BrandMark theme="dark"`. Otherwise the current frosted white bar.
  - Active nav link: gold underline (`after:` pseudo, 2px `--brand-gold`, scales in with `transform: scaleX` 250ms) instead of the boxed pill; `aria-current` unchanged.
  - Heroes pull under the sticky header with class `hero-under-header` (`margin-top: calc(-1 * var(--header-h))`, `padding-top: var(--header-h)`), with `--header-h: 3rem` and `3.5rem` from `md`.
  - Footer: when the page has `[data-overlap-footer]`, CSS `body:has([data-overlap-footer]) .footer-inner { padding-top: 9rem }` (`7rem` below `md`). Footer adds the `footer-inner` class to its existing inner container.

- [ ] **Step 1: Failing tests:**
  - `it("header overlays a marked hero at the top of the page")`: render `<Header/>` and `<section data-header-overlay />`, `window.scrollY = 0`; `header.dataset.overlay === "true"`.
  - `it("header stays solid when no hero is marked")`: no marker gives `"false"`.
  - `it("header turns solid after scrolling")`: marker present, set `scrollY` 40 and fire `scroll`; `"false"`.
  - Existing three header and back-to-top tests still pass.
- [ ] **Step 2: Run** `npx vitest run app/components/public-ui.test.tsx` and expect FAIL.
- [ ] **Step 3: Implement.**
- [ ] **Step 4: Run** `npx vitest run` and expect PASS.
- [ ] **Step 5: Commit** `feat(ui): transparent header over heroes, gold nav underline`.

### Task 6: Home hero and trust strip

**Files:**
- Create: `app/components/home/HomeHero.tsx`, `app/components/home/TrustStrip.tsx`
- Modify: `app/page.tsx` (hero and trust section only)
- Test: `app/components/home/home.test.tsx`

**Interfaces:**
- Consumes: `Eyebrow`, `AccentHeadline`, `StoneMark`, `Button`, `siteConfig`, `homeContent`.
- Produces:
  - `HomeHero({ referralsOpen: boolean })`: `section.surface-sanctuary.hero-curve.hero-under-header[data-header-overlay]`, `min-h-[88svh]` from `lg`. Desktop: two columns (copy left, `StoneMark size="hero" animate` right). Phone: compact mark (about 120px tall) above the eyebrow, copy centered. Headline uses the same text as today (`referralsOpen ? homeContent.hero.headline : "Free Gospel-centered counseling for women."`) with accent `"for women"` and `lines`. Subtitle as today. Buttons: gold "Client Information" (or `ctaPrimary` when open) and `outline-white` `ctaSecondary`. Headline sizes: `text-[2.75rem]` phone to `lg:text-[5.25rem]`, `leading-[1.02]`.
  - `TrustStrip({ items })` with items from `homeContent.hero.trust` (or the current trust source in `page.tsx`): a `PaperPanel` row overlapping the hero curve (`-mt-14 md:-mt-20 relative z-20`), three items with check-in-ring icons and the existing sublines, stacking to a column below `sm`.

- [ ] **Step 1: Failing tests:** `it("home hero has one h1 with the gold accent and marks itself for the header overlay")`: one `h1`, `em` text "for women", root has `data-header-overlay`; `it("Client Information is the gold action")`: link named "Client Information" has `btn-gold-sweep`.
- [ ] **Step 2: Run** `npx vitest run app/components/home` and expect FAIL.
- [ ] **Step 3: Implement** and swap into `app/page.tsx`.
- [ ] **Step 4: Run** `npx vitest run` and expect PASS.
- [ ] **Step 5: Commit** `feat(home): sanctuary hero with stone build and trust strip`.

### Task 7: Home body sections, then preview checkpoint

**Files:**
- Create: `app/components/home/InstagramFan.tsx`
- Modify: `app/page.tsx`, `app/components/motion/Counters.tsx` (styling hooks only)
- Test: `app/components/home/home.test.tsx` (add)

**Interfaces:**
- Consumes: Tasks 1 to 6.
- Produces (layout follows Figma node `12:2`):
  - About: `Section variant="paper"`, two columns from `lg` (left: `Eyebrow` "About our ministry", h2, "Read our story" link with gold arrow; right: mission text from `homeContent` set as a Cormorant italic pull quote, `text-2xl lg:text-[2.1rem]`, large gold opening quote mark `aria-hidden`).
  - Services: `BentoGrid` with Individual Pastoral Counseling as `feature` dark card (sanctuary fill, watermark, gold glow, `01` numeral) and the other two as `PaperPanel` `default` items with `02`/`03` numerals; "View all services" outline pill top right on desktop, below on phone.
  - Impact: `Section variant="sanctuary" glow="left"`, centered eyebrow and h2, `ImpactCounterSection` restyled: numerals `font-heading text-6xl text-brand-gold-light`, `GoldRule orientation="vertical"` between items from `md`.
  - Instagram: split, copy left, `InstagramFan` right: three cards absolutely positioned and rotated -8, 0, 8 degrees from `lg` (middle on top), hover straightens and lifts the hovered card (pointer only); below `lg` the existing swipe row is kept unchanged.
  - Speaker: `PaperPanel` split card with an inset gold frame, left sanctuary panel with the white `BrandLockup`, right copy and "See speaking topics" link.
  - Donate: `GlassPanel` on a sanctuary fill with gold glow, `data-overlap-footer`, `-mb-28 relative z-20`, gold "Donate now" and glass "Grant information" buttons, EIN line kept.

- [ ] **Step 1: Failing tests:** `it("home has exactly one h1 and the section h2s in order")`: h2 names in order "About our ministry", "Our services", impact heading, "Encouragement on Instagram", "Invite LeeAnn to speak", "Help sustain care for women in need"; `it("donate panel marks the footer overlap and keeps the EIN")`: element with `data-overlap-footer` contains "33-3032264".
- [ ] **Step 2: Run** `npx vitest run app/components/home` and expect FAIL.
- [ ] **Step 3: Implement.**
- [ ] **Step 4: Run** `npx vitest run && npm run lint && npm run build` and expect all PASS.
- [ ] **Step 5: Browser check** with `npm run dev` at 320, 375, 768, 1280 and 1440 widths: screenshot each; at every width `document.documentElement.scrollWidth <= window.innerWidth` is true (Review Focus 5); with reduced motion emulated, the stone mark is static and all text is visible.
- [ ] **Step 6: Commit** `feat(home): layered sanctuary sections`, then `git push -u origin claude/premium-redesign` and send Zach the Vercel Preview URL for Home (spec review checkpoint). Continue to Task 8 without waiting unless he asks to pause.

### Task 8: Inner page hero

**Files:**
- Modify: `app/components/InnerPageHero.tsx`, `app/components/Hero.tsx` (`PageHero` delegates to `InnerPageHero`)
- Test: `app/components/premium/premium.test.tsx` (add)

**Interfaces:**
- Produces: `InnerPageHero` keeps its current props (`title`, `subtitle`, `background`, `ariaLabel`, `children`, `minHeightClassName`, `eyebrow`) so callers do not change. New rendering: sanctuary surface, `hero-curve`, `hero-under-header`, `data-header-overlay`; desktop left-aligned with `Eyebrow` (when given) and `text-[clamp(2.5rem,6vw,4.5rem)]` title; phone centered; stone mark watermark right inside `ParallaxLayer max={32}` at 12% opacity; default `minHeightClassName` `min-h-[40vh] md:min-h-[48vh]`. `PageHero` (used by Privacy) maps to `InnerPageHero` with the same title.

- [ ] **Step 1: Failing test** `it("InnerPageHero keeps one h1, the eyebrow and marks the header overlay")`.
- [ ] **Step 2: Run** and expect FAIL. **Step 3: Implement.** **Step 4: Run** `npx vitest run` and expect PASS.
- [ ] **Step 5: Commit** `feat(ui): dramatic inner page hero`.

### Task 9: Services and the certificate policy panel

**Files:**
- Modify: `app/services/page.tsx`, `app/components/ServiceAvailabilityCard.tsx`
- Test: `app/components/public-ui.test.tsx` (existing "closed service availability" test must still pass unchanged)

**Interfaces:**
- Consumes: `CertificatePanel`, `BentoGrid`, `BentoItem`, `PaperPanel`, `GlassPanel`.
- Produces: `ServiceAvailabilityCard` renders inside `CertificatePanel` (title = policy title, paragraphs, "Please Note:" note, optional Client Information button), same props, text verbatim. Services page: six services as bento, Individual Pastoral Counseling and Trauma & Crisis Support `feature`/`tall`, the other four `default` paper cards; existing phone horizontal-card layout for small cards is kept.

- [ ] **Step 1: Add test** `it("services policy panel is a certificate with the verbatim note")`: rendered `ServiceAvailabilityCard` has the seal (`aria-hidden`) and the exact note text from `siteConfig.serviceAvailability.referralPolicy.note`.
- [ ] **Step 2: Run** and expect FAIL. **Step 3: Implement.** **Step 4: Run** `npx vitest run` and expect PASS (including the existing policy test).
- [ ] **Step 5: Commit** `feat(services): bento services and certificate policy panel`.

### Task 10: Client Information

**Files:**
- Modify: `app/get-support/page.tsx`
- Test: `app/content/get-support.test.ts` (extend) or new `app/get-support/page.test.tsx`

**Interfaces:**
- Produces: crisis strip stays directly under the hero, restyled as a sanctuary band with gold-light label, Call 988 and Text 988 buttons unchanged in variant, order and href; policy as `ServiceAvailabilityCard`; "What to expect" split (heading left, reasons as `PaperPanel` chips grid right); Privacy and "In crisis?" cards side by side from `md`.

- [ ] **Step 1: Failing test** `it("crisis strip is the first section after the hero and keeps both 988 links")`: render the page; first `section` after the hero contains links with `href="tel:988"` and `href="sms:988"`.
- [ ] **Step 2: Run** and expect FAIL until the restyle keeps order (it may pass immediately; then keep it as a guard). **Step 3: Implement.** **Step 4: Run** `npx vitest run` and expect PASS.
- [ ] **Step 5: Commit** `feat(get-support): premium layout, crisis band first`.

### Task 11: About, Donate, For Grant Writers

**Files:**
- Modify: `app/about/page.tsx`, `app/donate/page.tsx`, `app/for-grant-writers/page.tsx`

**Interfaces:**
- About: mission as large pull quote (same treatment as Home About); "Our heart and approach" split with expectations in `GlassPanel` cards on sanctuary; speaker topics as three gold-framed `PaperPanel` cards.
- Donate: hero keeps the PayPal button, add `glow`; impact points in `BentoGrid`; Ways to give as two `GlassPanel` on sanctuary; tax info `PaperPanel` with EIN in `font-heading text-brand-gold-dark`.
- Grant Writers: facts as stat tiles (`PaperPanel`, keep the existing `wide` flag behaviour on phone); mission statement as quote with gold quote marks; funding areas `BentoGrid`; tax status `CertificatePanel`.

- [ ] **Step 1: Implement** About, then run `npx vitest run && npm run build`, expect PASS, commit `feat(about): premium layout`.
- [ ] **Step 2: Implement** Donate, run the same, expect PASS, commit `feat(donate): premium layout`.
- [ ] **Step 3: Implement** Grant Writers, run the same, expect PASS, commit `feat(grants): premium layout`.

### Task 12: Privacy, Disclaimer, 404, cleanup and verification

**Files:**
- Modify: `app/privacy/page.tsx`, `app/disclaimer/page.tsx`, `app/not-found.tsx`, `app/components/motion/index.ts` and unused motion files
- Test: existing suite

**Interfaces:**
- Privacy and Disclaimer: new inner hero, body in one `PaperPanel` on paper surface; the emergency bullet keeps `<strong>911</strong>` and `<strong>988</strong>` and its last position.
- 404: new inner hero, paper card with the existing links.
- Cleanup: delete motion components with no remaining imports (check each with `grep -rn "<Name" app --include=*.tsx` excluding `components/motion`; `TestimonialCarousel` is used by the hidden testimonials page and stays). Remove their exports.

- [ ] **Step 1: Implement** the three pages; run `npx vitest run` and expect PASS; commit `feat(ui): premium legal pages and 404`.
- [ ] **Step 2: Remove dead motion code;** run `npm run lint && npx tsc --noEmit && npx vitest run && npm run build`, all PASS; commit `chore(motion): remove unused effects`.
- [ ] **Step 3: Browser pass** on every public page at 320, 375, 768, 1280: no horizontal scroll, one h1, header overlay readable at top and solid after scroll, reduced-motion emulation shows everything static and visible, `/forms` and `/admin` header solid (Review Focus 4). Hidden pages (`/for-referrers`, `/testimonials`, `/forms`) render without broken layout.
- [ ] **Step 4: Open the PR** to `Claude/main` with screenshots and the Preview URL. Do not merge or promote; production promotion stays a manual step for Zach.

---

## Self-review notes

- Spec coverage: visual system (Tasks 1, 2), motion vocabulary (3, 4), header (5), Home (6, 7), inner hero (8), Services (9), Client Information (10), About/Donate/Grants (11), Privacy/Disclaimer/404 (12), staged checks and preview checkpoint (7, 12), stone mark source (4), gold button rule (1, 6), hidden branches keep building (12 step 3; `AccentHeadline` fallback in 3).
- Names used across tasks: `GlassPanel`, `PaperPanel`, `BentoGrid`/`BentoItem`, `CertificatePanel`, `Eyebrow`, `GoldRule`, `AccentHeadline`, `Reveal`/`stagger`, `ParallaxLayer`, `StoneMark`, `MotionReady`, `data-header-overlay`, `data-overlap-footer`, `hero-under-header`, `hero-curve`.
