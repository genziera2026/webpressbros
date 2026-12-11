# Webpressbros: creative agency site

React + Vite + GSAP (ScrollTrigger, `@gsap/react`) + Lenis smooth scroll + React Router.

## Run

```bash
npm install
npm run dev
npm run build   # production build
```

## Routes

| Route | Page |
| --- | --- |
| `/` | Home (hero, about, services, pinned process, stats, work, CTA) |
| `/services` | All services, filterable |
| `/services/web` | Web design & development |
| `/services/app` | Mobile app development |
| `/services/seo-aeo` | SEO & AEO |
| `/services/ai-automation` | AI & automation |
| `/services/design-marketing` | Brand, UI/UX & ads |
| `/contact` | Multi-step project brief (`?need=` preselects a service) |

## Editing content

- Services, categories, FAQs, process, metrics: `src/data/services.js`
- Home copy (projects, pillars, stats): `src/data/content.js`
- Headline syntax: `*highlight*` = orange word(s), `|` = line break.
- Add a new service page by adding one object to `rawCategories`; the route, nav, sitemap list and SEO schema pick it up automatically (add the URL to `public/sitemap.xml`).

## SEO / AEO

- Per-page `<title>`, description, canonical and Open Graph via `src/components/SEO.jsx`
- JSON-LD: `ProfessionalService`, `Service` + `OfferCatalog`, `FAQPage`, `BreadcrumbList`, `ItemList`
- `public/robots.txt` allows AI crawlers, `public/sitemap.xml` lists all routes
- For best results on search/AI crawlers, pre-render or SSR the routes (e.g. `vite-plugin-ssr`, `react-snap` or move to Next.js)
- Change the domain in `SITE` (`src/data/services.js`), `robots.txt` and `sitemap.xml`

## Deploy

SPA routing needs a fallback to `index.html` (`public/_redirects` is included for Netlify/Cloudflare; on Vercel add a rewrite).

## Contact form

`ContactWizard.jsx` currently logs the lead to the console. Connect it to your API/Formspree/n8n webhook where the `TODO` is.
