# KingGen website handoff

## December 7, 2026 design update

The homepage uses the ministry’s original stacked logo on a cream panel. The complete stone mark now fits inside the shared navigation and inner-page headers. The public page backgrounds use the existing green and cream palette. Instagram highlights show the full square artwork in a three-column gallery and a swipeable phone row.

The original stacked PNG is at `assets/brand-source/original-png/root/logo_stack_cropped.png`. The web version preserves its full 698 × 1252 canvas. The [KingGen Social Toolkit](https://www.canva.com/d/7LH6_ivgpkIIg3x) shows the stacked identity on the ministry’s social artwork.

### Verification

Tested site revision `df6f6bf` in a clean worktree.

- PASS. ESLint, TypeScript and all 88 Vitest tests.
- PASS. Production build and route smoke checks for home, about, services and referrers.
- PASS. Production-build Chrome checks on eight public pages at 320, 390, 768, 1024 and 1440 pixels. Checked logo containment, header bounds, page overflow and image loading. Exercised the mobile menu, Escape focus restoration, sticky header and Instagram cards. Reviewed homepage, services, gallery and footer screenshots.

### Release

The release branch is `codex/kinggen-logo-cleanup`, based on production revision `4fd6766`. Merging into `Claude/main` triggers the established Vercel deployment. Check the production domain and redirects after deployment. The previous design can be restored by reverting this release through the same branch workflow.
