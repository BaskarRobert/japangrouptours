# Japangrouptours.in

Shared day tours in Japan for Indian travellers. Built with [Astro](https://astro.build) as a fast static site.

## Run locally

```
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/ (needs Node 20.3 or newer)
```

## Pages

| URL | Source |
| --- | --- |
| `/` | `src/pages/index.astro` |
| `/tours/` and `/tours/<tour>/` | `src/pages/tours/`, data in `TOURS` |
| `/destinations/` and `/destinations/<city>/` | `src/pages/destinations/`, data in `CITIES` |
| `/guides/` and `/guides/<guide>/` | `src/pages/guides/*.md` (add a new `.md` file and an entry in `GUIDES`) |
| `/about/`, `/contact/` | `src/pages/about/`, `src/pages/contact/` |
| `/terms/`, `/privacy/` | `src/pages/terms/`, `src/pages/privacy/` |

Every page has its own title, description, canonical URL and structured data. `sitemap-index.xml` is generated on build and `robots.txt` points to it.

## Before going live

1. `WHATSAPP_NUMBER` in `src/data/site.js`: your number with country code, digits only (for example `9198xxxxxxxx`). The build prints a warning while it is still the placeholder.
2. `EMAIL` in `src/data/site.js`: a mailbox that exists. Create it in Hostinger under Emails.
3. Prices: `src/data/site.js`, `src/data/tours-extra.js` and `src/data/tour-details.js` hold guide prices, not operator quotes. Check them with the operators you book with.
4. Cancellation terms: `CANCELLATION` in `src/data/tour-details.js` appears on every tour page and on `/terms/`.
5. Add ratings or reviews only when they are real.

## Deploy on Hostinger

**From GitHub (recommended).** In hPanel choose Websites, Add website, Node.js web app, then import this repository.

| Setting | Value |
| --- | --- |
| Framework | Astro |
| Node version | 22 |
| Build command | `npm run build` |
| Output directory | `dist` |
| Entry file | leave empty |

**By upload (any plan).** Run `npm run build`, then upload the contents of `dist/` (not the folder itself, and including the hidden `.htaccess` file) into `public_html`.

`public/.htaccess` handles https, www, the 404 page and caching. After launch, turn on SSL in hPanel, open the site with and without `www`, tap a WhatsApp button, and submit `https://japangrouptours.in/sitemap-index.xml` in Google Search Console.

## Photos

Photos are in `public/images/`. A `-small` copy is used on phones, and `public/og/` holds the 1200 x 630 pictures shown when a page is shared.
