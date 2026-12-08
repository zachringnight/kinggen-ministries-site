# KingGen Ministries: premium visual redesign ("Layered sanctuary")

Date: December 7, 2026
Branch: `claude/premium-redesign` (from `Claude/main` at e8f4de5)

## Intent and why

Zach is presenting the KingGen site to his clients, LeeAnn and her husband Jason, and it needs to look dressed up, premium and impressive. Today every section uses the same pattern (centered heading, centered subtitle, grid of white cards), backgrounds alternate green and cream, and everything fades up the same way. The site reads as a template. The goal is a visibly more crafted, layered, high-end look while keeping KingGen's brand identity exactly as it is.

## Goals

- A clear "wow" on first load of the Home page on desktop and on phone.
- One consistent, more premium visual system across every public page: Home, Client Information, About, Services, For Grant Writers, Donate, Privacy, Disclaimer and the 404 page.
- Depth and layering: overlapping sections, glass panels on green, paper cards with gold hairlines on cream, soft gold light.
- Purposeful motion: a small, consistent motion vocabulary that adds polish, not noise.
- Equal care on phone (375px) and desktop (1280px+), and tablet (768px) must not break.

## Non-goals

- Changing the site map, navigation order, page set or user flow. Zach: "I'm mainly looking to improve the design, not flow."
- Rewriting copy. Content files stay as they are, except for layout-driven microcopy (for example a section label) where needed.
- Adding new pages, contact forms, email or phone. PR #84 removed the contact page and direct phone and email on purpose.
- Admin pages (`/admin`) and hidden pages (`/for-referrers`, `/testimonials`, `/forms`) beyond keeping them building and not visibly broken.

## Anti-goals (failure even if it "works")

- Brand drift: new colors, new fonts, a changed or redrawn logo, or a different visual mood (no neon, no dark-mode-black, no generic SaaS gradients).
- Changing LeeAnn's verbatim Services & Referrals text, or making it harder to find.
- Making crisis information (988, 911) less prominent on Client Information, Privacy or Disclaimer.
- Motion that distracts anxious visitors, loops endlessly, or ignores `prefers-reduced-motion`.
- A slower site: no new heavy dependencies, no large new images, and no layout shift from animations.
- Losing accessibility already won in PR #87: 44px tap targets, one h1 per page, AA contrast, screen reader labels.

## Constraints

- Brand identity is fixed:
  - Palette from `app/globals.css` (`--brand-primary` #3b5e3a, `--brand-primary-dark` #2d4a2c, `--brand-secondary` #4a6b4a, `--brand-accent` #7ba390, `--brand-gold` #c4973b, `--brand-gold-light` #f0d38a, cream #f0ede8). Tints and transparencies of these are allowed; new hues are not.
  - Fonts: Cormorant Garamond for headings, Nunito Sans for body (self-hosted, already loaded).
  - Logo mark, wordmark and lockups in `public/brand/logo` and `public/brand/curated/logo`, unchanged.
  - Motifs: stacked stones, the cross, grainy paper texture, soft gold glows (as in `public/brand/curated/bg/green-watermark-*.png`).
- Stack: Next.js 16 App Router, Tailwind 4, framer-motion 12 (already installed). Deployed on Vercel only.
- Pages read static content from `app/content/*.ts` and `app/config/site.ts`; keep that.
- Existing tests (46) must pass; update tests that pin markup, and add tests for new shared components.

## Approaches considered

- **A. Calm editorial.** Left-aligned, magazine-like layouts, very large serif type, thin rules, services as a numbered list, quiet motion. Premium and calm, but less visual punch.
- **B. Layered sanctuary (picked by Zach).** Keeps cards but adds depth: overlapping sections, a bento-style services grid of mixed sizes, more gold, glass panels on green, and a signature hero animation. Richer and more impressive; costs more animation work and more care for accessibility and reduced motion.
- **C. Refine the current look.** Tighter type and spacing, fewer background switches. Safest, but not the bigger change Zach asked for.

Zach picked B: "I need it to impress my client... Needs to be dressed up, premium, impressive."

## The design

### 1. Visual system (shared, used everywhere)

- **Surfaces**
  - *Sanctuary (dark):* deep green (`brand-primary-dark` to `brand-primary`) with the existing grain texture, the stone watermark and one or two soft gold radial glows. Used for the hero, one feature band per page and the footer.
  - *Paper (light):* warm cream with very faint watermark stones. Used for most reading content.
  - Fewer switches: on Home the order is hero (dark), paper, one dark band (impact), paper, closing dark panel overlapping into the footer.
- **Cards**
  - *Glass card* on dark: translucent white (about 6 to 10%), backdrop blur, 1px border tinted gold-light, faint inner highlight on the top edge.
  - *Paper card* on light: near-white, soft deep shadow (`--shadow-premium`), and a 2px gold hairline on top or a gold corner accent.
  - *Hover (pointer devices only):* lift 4px, deeper shadow, border warms to gold, and the icon ring glows.
- **Type**
  - Display headings get larger with more contrast: hero up to about 96px desktop and 44px phone, section headings about 48 to 56px desktop.
  - One gold italic accent phrase per hero (for example "*for women.*" in `brand-gold-light`, Cormorant italic). This is a style treatment, not a copy change.
  - Eyebrows: uppercase Nunito, letter-spaced, with a short gold rule before them, left-aligned in split layouts.
- **Gold** as the accent system: hairlines, icon rings, numerals and the primary button. The gold button gets a slow light sweep on hover.
- **Section edges:** some sections overlap the one before (cards pulled up 64 to 96px across the boundary), and the hero ends in a gentle curve instead of a straight line.
- **Header:** transparent over the dark hero, turning into the current frosted white bar after scrolling. The active link gets a gold underline that slides in.

### 2. Motion vocabulary (shared)

- **Reveal:** fade in, rise 16px and clear a slight blur, once per element when scrolled into view.
- **Stagger:** 60 to 80ms between siblings, capped at about 400ms total.
- **Headline reveal:** hero headlines reveal line by line (masked rise).
- **Signature hero moment (Home):** the stone mark builds from the bottom up as a masked reveal, then rests with a very slow float (about 6px, 8s), and the gold glow breathes softly behind it. It stops entirely under reduced motion.
- **Parallax:** watermark stones and glows move slower than the page (at most 40px of travel).
- **Counters:** the impact numbers keep counting up once.
- **Page transitions:** a short fade between routes, about 200ms.
- **Reduced motion:** everything becomes plain opacity or no motion. Content is never hidden waiting for an animation (no invisible text if JavaScript fails).

### 3. Page layouts

- **Home**
  - *Hero:* split layout on desktop, at least 88% of the screen height. Left: eyebrow, large headline with the gold italic accent, subtitle, buttons. Right: large stone mark with gold glow (the signature moment). On phone, a smaller mark sits above the headline.
  - *Trust strip:* glass chips in a band that overlaps the bottom edge of the hero.
  - *About our ministry:* two columns, with the heading and gold rule on the left and the mission paragraph set larger like a pull quote on the right, plus the "Read our story" link.
  - *Our services:* bento grid with Individual Pastoral Counseling as a large feature card and the other two stacked beside it, plus "View all services".
  - *Our impact:* dark band with large gold numerals separated by thin vertical rules.
  - *Instagram:* the existing cards with a layered, slightly fanned stack and a hover tilt on desktop; the swipe row stays on phone.
  - *Invite LeeAnn to speak:* split card with a gold frame.
  - *Help sustain care:* a dark glass panel with a gold glow that overlaps into the footer.
- **Inner page hero (all inner pages)**
  - Taller and more dramatic: a left-aligned large title with an eyebrow and rule on desktop (centered on phone), stone watermark on the right with parallax, curved bottom edge.
- **Services**
  - Six services as a bento grid: Individual Pastoral Counseling and Trauma & Crisis Support as large cards, the other four as small cards.
  - The Services & Referrals block becomes an elevated "certificate" panel: paper card, gold frame, a small cross seal at the top, LeeAnn's text verbatim, then the Client Information button.
- **Client Information**
  - Keep the crisis strip directly under the hero, restyled as a premium band, and keep the Call 988 and Text 988 buttons.
  - The policy panel uses the same certificate panel as Services.
  - *What to expect* becomes a split section; the reasons become a grid of glass or paper chips.
  - Privacy and In crisis? cards sit side by side on desktop and stack on phone.
- **About:** mission as a large pull quote; "Our heart and approach" as a split section with the expectations list in glass cards; the speaker section as a three-up row of gold-framed cards.
- **Donate:** the hero keeps the PayPal button with the gold glow; impact points in a bento grid; Ways to give as two glass cards on dark; tax info as a paper card with the EIN set in gold numerals.
- **For Grant Writers:** facts as stat tiles; the mission statement as a large quote with gold quote marks; funding areas as a bento grid; tax status as a certificate panel.
- **Privacy, Disclaimer and 404:** the new inner hero and paper-card system. Emergency text keeps its current emphasis.

### 4. Implementation shape (for the plan)

- New or reworked shared pieces, exported from `app/components/index.ts`:
  - `Section` with surface variants (sanctuary and paper, with options for watermark, glow and an overlap pull-up).
  - `GlassCard`, `PaperCard`, `BentoGrid`, `Eyebrow`, `CertificatePanel`, `GoldRule`.
  - A reworked `InnerPageHero`.
  - A new Home hero.
- Motion helpers in `app/components/motion/`: a reveal primitive with reduced-motion handling, a headline line reveal, the stone-build animation and parallax. Reuse existing wrappers where they fit, and remove dead ones.
- `app/template.tsx` for the route fade.
- Global tokens in `app/globals.css` for the new shadows, glass, gold hairline and glow, built only from brand colors.
- Do it in stages: shared system first, then Home, then inner pages, so each stage can be checked in the browser at 375px, 768px and 1280px.

## Decided with Zach

- Direction B (layered sanctuary), premium and impressive, for presenting to LeeAnn and Jason.
- Same flow and site map; the redesign is visual.
- Brand identity unchanged.
- Bigger layout and motion changes are welcome ("don't be afraid to make more drastic changes").
- The mission wording stays as written.

## My calls (flagged for Zach to check)

- No new photography or stock imagery. Premium comes from type, depth, texture and gold light using the existing brand art. Stock photos of people would change the brand's feel and need licensing.
- The gold italic accent in hero headlines is a typographic treatment of existing words, not new copy.
- A short route fade is added. It is easy to remove if it feels slow.
- The 3D or hover tilt effects apply only to pointer devices; phones get simple press feedback.
- The work ships as one pull request with a Vercel preview link that Zach can show before merging.
- **Stone mark art (from the builder check).** The mark PNGs are opaque squares, so the hero needs a transparent cut-out of the existing stone mark. Source found: the designer's icon SVGs in `assets/brand-source/kinggen-logo and background files/logo/` embed the original full-color art (2084px) and a matching silhouette mask. Combining them gives the exact original stones, with their ground shadow, as a transparent 795 x 1307 image (no redraw, no AI background removal). Ship it as WebP at about 150 KB or less, sized for retina. Fallback: `assets/brand-source/original-png/root/logo_stack_cropped.png` (transparent, 698 x 1252, includes the wordmark, so crop it to the stones). Canva had no KingGen originals.
- **Gold buttons (from the builder check).** Gold applies only to the single main action in each hero (for example "Client Information" on Home) and the Donate actions. All other primary buttons stay green. The crisis buttons (Call 988, Text 988) keep their current style and prominence.
- **Review checkpoint (from the builder check).** Build order is shared system, then Home, then inner pages. After Home, a Vercel preview goes to Zach so he can see it, or show it, before the inner pages are done.
- **Hidden referral branches (from the builder check).** Sections that only show when `acceptingExternalReferrals` is true are restyled with the same shared components so they won't look old if turned back on, but get no extra design work. The gold accent phrase is applied only when its words are found in the headline, otherwise the headline renders plain.
- **Mock.** Figma, "Home · Redesign B (Layered sanctuary) · desktop 1440" (node 12:2). Real copy, brand colors and fonts throughout; the mock shows layout and treatment, and the build may adjust spacing.

## Left to the builder

- Exact spacing, radii and shadow values within the system above.
- Exact animation timings within the stated ranges.
- How to split the stone mark for the "build" animation: a masked bottom-to-top reveal of the existing mark image is acceptable if separate stone layers aren't available.
- Component file boundaries and test granularity.
