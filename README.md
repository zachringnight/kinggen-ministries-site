# KingGen Ministries Website

A professional nonprofit website for KingGen Ministries, a 501(c)(3) organization providing free gospel-centered clinical pastoral counseling services for women in need.

## Tech Stack

- **Framework**: Next.js 16.5 with App Router
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 4
- **Animations**: Framer Motion
- **Testing**: Vitest + React Testing Library
- **Deployment**: Vercel only

## Getting Started

### Prerequisites

- Node.js 24.x (use `nvm use` to follow `.nvmrc` and the latest supported 24.x patch)
- npm 10.0.0 or higher

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Run linter
npm run lint

# Fix linting issues automatically
npm run lint:fix

# Run TypeScript type checking
npm run type-check

# Run tests
npm run test

# Run tests once (CI-safe, passes if no tests exist yet)
npm run test:run

# Run tests with UI
npm run test:ui

# Rebuild optimized legacy background assets
npm run optimize-images

# Rebuild optimized brand WebP assets
npm run optimize-brand-images

# Verify critical routes after build
npm run verify:routes

# (Optional) Verify canonical Vercel check context on latest commit
npm run verify:deploy-context
```

## Project Structure

```
app/
├── components/     # Reusable UI components
├── config/         # Site configuration (site.ts)
├── about/          # About page
├── donate/         # Donation page
├── for-referrers/  # Information for referrers
├── for-grant-writers/ # Grant writer resources
├── get-support/    # Support request page
├── forms/          # Downloadable forms page
├── testimonials/   # Testimonials page
├── privacy/        # Privacy policy
├── disclaimer/     # Disclaimer
├── layout.tsx      # Root layout with metadata
├── page.tsx        # Homepage
└── globals.css     # Global styles and CSS variables
```

## Configuration

Update `app/config/site.ts` with your organization's information:

- Mailing address
- EIN number
- PayPal donation URL
- Social media links

## Asset Notes

- Runtime web assets live under `/public`.
- Canonical runtime brand assets live under `/public/brand`.
- Runtime downloadable documents live under `/public/resources`.
- Large source artwork files used for editing are stored under `/assets/brand-source` and are not served at runtime.
- If source PNGs are updated, regenerate public WebP assets with `npm run optimize-brand-images`.

## Checks

Run these before opening a pull request:

```bash
npm run check          # ESLint and the test suite
npm run verify:routes  # Production build with type checking, then a local route check
```

Merging to `Claude/main` starts the Vercel production build. That build runs `npm run check` first, then type checking as part of `next build`. A failure stops the release and the current version stays live. Run these checks before opening a pull request.

### Add Favicon

Replace `/public/favicon.ico` with your organization's favicon.

## Deployment

This repository is configured for Vercel deployment only.

### Vercel

1. Project: `kinggen-ministries-site`
2. Production domain: `https://kinggenministries.org`
3. Production branch: `Claude/main`
4. Both `kinggenministries.org` and `www.kinggenministries.org` must be attached to this project
5. Add required environment variables in Vercel Project Settings
6. `vercel.json` + `proxy.ts` redirect the bare project URL and `www` to the production domain

Do not set up parallel deployments on other hosting platforms for this repo.

For redirect strategy, rollback flow, and verification checklist, see `/DEPLOYMENT.md`.

## Color Palette

- **Primary**: `#3D5A3D` (Forest Green)
- **Secondary**: `#4a6b4a` (Lighter Forest Green)
- **Accent**: `#7BA390` (Sage Green)
- **Background**: `#faf8f2` (Cream)

## License

All rights reserved. KingGen Ministries.
