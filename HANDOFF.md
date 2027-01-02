# KingGen website handoff

## January 1, 2027 build checks

The Vercel build command is now `npm run check && npm run build`, set in `vercel.json`. Lint and tests run first and a failure keeps the current version live. A Vercel build sets `NODE_ENV` to `production` and adds the project settings, so `test:run` sets `NODE_ENV=test` and `vitest.config.ts` blanks the settings. Keep both or the tests behave differently there.

Verified on Node 24 with a clean install of only the files Vercel receives. After the merge, confirm the deployment finished and the live pages respond. To go back, revert the merge through the same branch workflow.

## December 14, 2026 local runtime rehearsal

Branch `codex/stack-dec14-kg` starts at `d13fbad899bd` on the cached `Claude/main`. The app, local version selector and CI target Node 24.x. The route check owns the production build and starts the local Next server on loopback. CI no longer builds twice. A run with no tests fails. Use the existing locked dependencies. Node typings still describe the older API floor.

Verified with Node 24.20.0 on macOS using the matching local dependency tree. Lint, types, 92 tests, the production build and four route checks passed. Chromium also passed at 375 and 1280 pixels on ten public routes with no overflow or page errors. The hidden forms route returned 404. No outside requests or form submissions were needed.

Local only. Hosted Actions runner compatibility, a clean install and the Vercel build runtime still need release verification. No production settings changed. For a rollback keep the last working deployment and revert the branch changes together before a fresh release.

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

### Mobile header, footer and Instagram highlights

Phones now show the stationary three-card fan. Tap an exposed card to bring it forward, then tap it to open Instagram. Horizontal swipes and the previous and next buttons cycle the cards. Vertical gestures scroll the page. At 640 CSS pixels and above, hover and keyboard focus still bring the card forward at its original angle.

Below 640 pixels the header has an opaque cream surface in its own row. The menu starts beneath the header border. The homepage donation panel clears the footer below 768 pixels, and footer navigation uses two columns on small screens. The Services hero links directly to the approved referral policy at `/services#referrals`.

The release branch is `codex/kinggen-phone-polish`, targeting `Claude/main`. Lint, types, 91 unit tests, the production build and route smoke checks passed locally. Phone verification included a WebKit iPhone 13 emulation with standard and reduced motion. Revert the merged change on the production branch to restore the prior layout.

### Alignment and phone fan composition

At phone widths, the shared page introductions and the homepage section introductions use centered headings and labels. Reading copy, navigation and service cards keep their left edge. Centered labels use a matching gold rule on either side. The Instagram introduction, artwork, caption and follow link share an axis in the single-column layout.

The homepage section can be opened at `/#instagram`. The phone fan exposes more of the side artwork and shows one caption below the cards that follows the current selection. All three artworks remain intact. The desktop fan retains its original card positions, captions and focus behavior.

Release branch `codex/kinggen-fan-composition` targets `Claude/main`. Lint, type checking, 91 tests, the production build and route smoke checks passed locally. Chromium browser checks covered 320 to 1440 pixels with both motion preferences. WebKit iPhone 13 emulation verified touch selection and navigation. A revert of this release restores the previous alignment and phone fan.

### Address links and build recovery

PR #97 merged as `8869d55`. Its preview passed, but Vercel’s production build failed in the Google font loader before publishing the Maps links. The follow-up branch `codex/kinggen-address-release` targets `Claude/main`.

The footer link derives its accessible name from the complete displayed address, including Suite 108, Box 102, followed by the Maps destination and new-tab notice. Both Maps links search for the street address. The build uses the original Latin variable WOFF2 files for Cormorant Garamond and Nunito Sans through the local font loader. Their Open Font Licenses are alongside the assets.

Local lint, types, 92 tests, production build, and route checks passed. Browser checks at 390 and 1280 pixels confirmed both Maps links opened the configured destination in a new tab and both families loaded in normal and italic. For rollback, use the last working production deployment before #97.
