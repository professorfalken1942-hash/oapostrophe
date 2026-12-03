# Claude Context for oapostrophe.com

Commercial site for Oapostrophe, an independent digital studio in Syracuse, NY, run by Joe O'Leary.
Goal: qualified, profitable client inquiries. Message: "Enterprise-quality design. Personal attention."

- **Stack:** Next.js 16 (app router), React 19, Tailwind v4 (preflight + a few utilities), plain CSS design system, Resend
- **Deploy:** Vercel project `oapostrophe`, CLI only: `vercel --prod --yes`. Commit, push and deploy after every change without asking (founder's standing instruction, 2026-12-03).
- **Dev:** `npm run dev` (launch.json name `oapostrophe`, port 3061). Run `npm run lint && npm run build` before committing.

## Where things live
- `lib/site.ts`: business facts (email info@oapostrophe.com, city, founder, LinkedIn) and nav
- `lib/services.ts`: service pages, homepage categories, packages, care plans (prices)
- `lib/industries.ts`, `lib/work.ts`: industry pages and portfolio entries
- `lib/inquiry.ts`: form options and validation, shared by the form and `app/api/contact/route.ts`
- `lib/seo.ts`: `pageMeta()` gives each page a unique title, description and canonical URL
- `lib/analytics.ts`: `track()` for GA4 events (only runs if `NEXT_PUBLIC_GA_ID` is set). Never send form contents.
- `components/Sections.tsx`: shared sections (PageHead, SectionHead, CtaBand, Packages, CarePlans, Process, WorkItem…)
- `app/globals.css`: tokens (color, type, spacing, motion) and all component styles. Sharp corners, 8pt spacing, 48px targets.

## Rules
- No invented clients, testimonials, stats or results. Label every project for what it is.
- Work section: only Pastel, Trootone and Home Dashboard (founder's choice). Equitable and Altamere are excluded.
- The form shows success only when Resend accepts the email. Env: `RESEND_API_KEY` (required), `INQUIRY_TO`, `INQUIRY_FROM` (optional).
- Target WCAG 2.2 AA: test with axe and the keyboard after UI changes.
- Insights articles will be files in the repo (Sanity was removed). Don't link Insights until real articles exist.
