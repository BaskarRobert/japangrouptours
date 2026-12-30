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
| `/reels/` | `src/pages/reels/`, link-in-bio page with the WhatsApp words used in the reels (not in Google) |
| `/terms/`, `/privacy/` | `src/pages/terms/`, `src/pages/privacy/` |

Every page has its own title, description, canonical URL and structured data. `sitemap-index.xml` is generated on build and `robots.txt` points to it.

## For AI agents

| What | Where |
| --- | --- |
| Summary of the site | `/llms.txt`, from `src/pages/llms.txt.js` |
| Markdown copy of every page | `index.md` beside each `index.html`, written after the build by `integrations/agent-files.mjs`. A page address also answers with it when the request says `Accept: text/markdown` |
| Tools in the visitor's browser (WebMCP) | `src/scripts/webmcp.js` |
| Tools over the web (MCP server) | `/mcp`, answered by `public/mcp.php`. Its card is `/.well-known/mcp/server-card.json` |
| Tool list and tour data behind both | `src/data/agent-tools.js` and `/agent/catalog.json` |
| How the content may be used | `Content-Signal` in `public/robots.txt` |

- The tools only read tour data or write an enquiry for the traveller to send. When you change a tool, change `webmcp.js` and `mcp.php` together.
- `src/data/lastmod.json` holds the date each page's words last changed, for the sitemap. The build updates it: commit it with your change.
- `BUSINESS_ADDRESS` and `PROFILES` in `src/data/site.js` add the address and social links to the structured data. Fill them in only with real details.
- `/mcp`, the Markdown answers and the `Link` headers need PHP and `.htaccess`, so they work with the upload method below, not with a Node.js web app.

## Before going live

1. `WHATSAPP_NUMBER` and `EMAIL` are set in `src/data/site.js`. Create the mailbox in Hostinger under Emails and send it a test message.
2. Prices: `src/data/site.js`, `src/data/tours-extra.js` and `src/data/tour-details.js` hold the guide prices shown on the site.
3. The no-refund rule: `CANCELLATION` in `src/data/tour-details.js` appears on every tour page and on `/terms/`.
4. Add ratings or reviews only when they are real.

## Deploy on Hostinger

**From GitHub.** In hPanel choose Websites, Add website, Node.js web app, then import this repository.

| Setting | Value |
| --- | --- |
| Framework | Astro |
| Node version | 22 |
| Build command | `npm run build` |
| Output directory | `dist` |
| Entry file | leave empty |

**By upload (recommended, needed for the AI agent features).** Run `npm run build`, then upload the contents of `dist/` (not the folder itself, and including the hidden `.htaccess` file) into `public_html`.

`public/.htaccess` handles https, www, the 404 page, caching and the answers for AI agents. After launch, turn on SSL in hPanel, open the site with and without `www`, tap a WhatsApp button, and submit `https://japangrouptours.in/sitemap-index.xml` in Google Search Console.

## Photos

Photos are in `public/images/`. A `-small` copy is used on phones, and `public/og/` holds the 1200 x 630 pictures shown when a page is shared.
