# KingGen website handoff

## December 7, 2026 design update

The homepage uses the ministry’s original stacked logo on a cream panel. The complete stone mark now fits inside the shared navigation and inner-page headers. The public page backgrounds use the existing green and cream palette. The [desktop Figma reference](https://www.figma.com/design/VpcheeHZyIBEpQ89QL9YnU/?node-id=12-2) shows a three-card Instagram fan. The website keeps the center card in front and the two side cards angled. Hover or keyboard focus brings a card forward. Phones keep the swipe row. Page changes, scroll sections, buttons and impact figures now render without decorative entrance or count-up effects.

The original stacked PNG is at `assets/brand-source/original-png/root/logo_stack_cropped.png`. The web version preserves its full 698 × 1252 canvas. The [KingGen Social Toolkit](https://www.canva.com/d/7LH6_ivgpkIIg3x) shows the stacked identity on the ministry’s social artwork.

### Verification

Tested the card-stack and motion update on `codex/restore-kinggen-instagram-stack`, based on production revision `a543124`.

- PASS. ESLint, TypeScript and all 88 Vitest tests.
- PASS. Production build and route smoke checks for home, about, services and referrers.
- PASS. Production-build Chrome checks on eight public pages at 320, 390, 768, 1024 and 1440 pixels. Checked logo containment, header bounds, page overflow and image loading. Exercised the mobile menu, Escape focus restoration, sticky header and Instagram cards. Reviewed homepage, services, Instagram and footer screenshots. Verified the fan geometry, keyboard stacking and phone swipe behavior with both browser motion preferences.

### Release

The original logo cleanup shipped in PR #91. The card-stack and motion update follows on `codex/restore-kinggen-instagram-stack`. Merging into `Claude/main` triggers the established Vercel deployment. Check the production domain and redirects after deployment. The previous design can be restored by reverting this release through the same branch workflow.

### Production readback

PR #92 deployed on production as `fe8ca65`. The canonical homepage and services page returned 200. The www hostname redirected to the canonical site with 308. The bare Vercel hostname returned 404 both before and after the release.

Preserve the intentional Instagram interaction in future design changes. A pointer hover or keyboard focus changes only which card is on top. Each card keeps its original position and rotation. The production browser checks verified both side cards and the phone swipe row, across widths of 320 to 1440 pixels with both motion preferences.

### Tablet layout

The deployed homepage originally hid the hero logo and showed flat Instagram cards between 640 and 1023 CSS pixels. The user's open in-app browser measured 726 pixels. The tablet layout now displays the full stacked artwork beside the introduction and uses the same stationary card fan as desktop. Widths below 640 pixels keep the phone swipe row.

Local verification passed for lint, types, all 89 tests, production build and route checks. Browser verification covered widths of 390, 639, 640, 726, 768, 1023, 1024 and 1440 pixels with both motion preferences.

### Messages link previews

Public pages now include page-specific canonical and Open Graph URLs, titles and descriptions directly in the server-rendered head. The Services preview uses LeeAnn’s “Services & Referrals” title and opening paragraph. The shared 1200 × 630 JPEG uses the complete logo and is 50,136 bytes. Public pages retain the existing Apple touch icon.

Local checks passed for ten rendered page previews, JPEG decoding, lint, types, 91 tests, the production build and route smoke checks. The local production build used the system TLS certificate store to fetch its existing Google Fonts.
