# SOSICO INDIA PVT. LTD. — Corporate Website

Next.js 16 (App Router) · TypeScript · Tailwind CSS 4 · Framer Motion · lucide-react

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start   # production
```

## Pages

| Route | What it contains |
| --- | --- |
| `/` | Animated court-geometry hero, standards bar, 8-Layer Court Explorer, Division A/B/C showcase, scroll counters, Court Material & Coverage Estimator |
| `/systems` | Interactive isometric Layer Explorer (4 systems, 13 live canvas animations), Live Court Colour Visualiser, system comparison |
| `/products/acrylic-systems` | Division A — 8 acrylic products |
| `/products/polyurethane-systems` | Division B — 7 PU products |
| `/products/rubber-granules-rolls` | Division C — SBR, EPDM, ShockPad |
| `/engineering` | Tender BOQ & Specification Builder (.txt / .csv), substrate checklist, TDS + AutoCAD DXF downloads |
| `/about` | Manufacturing process, QC lab instruments, OEM / export, 4-step B2B inquiry form |

## Where to edit content

- `lib/company.ts` — company name, email, export regions, standards badges. **Verify contact details and certifications before going live.**
- `lib/products.ts` — all 18 products: specs, packaging, mix ratios, coverage.
- `lib/systems.ts` — the 4 layer systems, thicknesses, consumption, performance targets, colour palettes.
- `lib/estimator.ts` — consumption rates and pack sizes used by the calculator.
- `lib/tender.ts` — tender specification clauses.

## Inquiry form

Submissions POST to `app/api/inquiry/route.ts`. Set the environment variable `INQUIRY_WEBHOOK_URL`
(Zapier, Make, Formspree, Google Apps Script, CRM webhook…) to receive them by email/CRM.
Without it, inquiries are only written to the server log.

## Deploy

Push to GitHub and import the repo in Vercel. Add `INQUIRY_WEBHOOK_URL` in Vercel → Project → Settings → Environment Variables,
then connect your domain (e.g. sosicoindia.com — also set in `lib/company.ts` for the sitemap).

## SEO

- Page titles, descriptions, canonical URLs and keywords live next to each page (`metadata` / `generateMetadata`).
- Structured data (schema.org JSON-LD): Organization, LocalBusiness (factory), WebSite on every page; Service, BreadcrumbList and FAQPage on sport and market pages; Product lists on catalogue pages (`lib/seo.ts`, `components/seo`).
- Market pages: `/sports-flooring-india`, `/sports-flooring-dubai` (`lib/markets.ts`). Sport FAQs: `lib/sports.ts`.
- Search Console / Bing verification: set `GOOGLE_SITE_VERIFICATION` and `BING_SITE_VERIFICATION` environment variables on the host.
- After deploy: submit `https://sosicoindia.com/sitemap.xml` in Google Search Console and Bing Webmaster Tools.
