# SPINCULT

Next.js App Router, React, TypeScript and Tailwind CSS. Work on development. See PROJECT_SPEC.md for the product decisions and ROADMAP.md for release checks.

## Local development

Use Node 24 and npm. Run `npm ci`, then `npm run dev`. Open / for the wheel menu. The former /app address redirects to / and individual wheel URLs stay under /app/. The catalog in app/catalog.ts controls categories, wheel labels, descriptions, help and URLs. Keep slugs stable. Search appears at 15 tools.

## Verification

Run `npm test`, `npm run lint` and `npm run build`. Install the test browser once with `npx playwright install chromium`, then run `npm run e2e` against the build. CHROMIUM_PATH can specify an installed Chromium binary. The suite starts its own loopback server on port 3113.

## Optional configuration

Leave all keys unset for a tracker-free preview. CONTACT_EMAIL optionally overrides the default contact address at build time. GOOGLE_SITE_VERIFICATION supplies the Search Console verification tag. NEXT_PUBLIC_VERCEL_ANALYTICS=1 and NEXT_PUBLIC_GA_ID opt into their respective integrations at build time. Measurement also requires a visitor opt-in in the footer. Vercel measures page views. GA4 receives page views and wheel_spin, wheel_created and wheel_shared events with catalog slugs. Disable automatic enhanced measurement including history, form and click tracking in GA before use. Verify consent refusal, withdrawal and sanitized URLs with a synthetic shared wheel before enabling on production. Never put secrets in public variables.

Saved wheels, stars and preferences live in browser storage under spincult keys. Shared snapshots are URL fragments, not encrypted. Never send them to analytics or error logs.

## Release boundaries

Preview only on development. Vercel previews request no indexing. There are no ad scripts or active placements. Future placements must reserve their dimensions on first render using the below-controls and side-placement styles. Check narrow screens and layout stability before activation. Production, monetization and access changes require separate owner approval.
