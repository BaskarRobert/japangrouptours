# Japangrouptours.in

Shared day tours in Japan for Indian travellers. Built with [Astro](https://astro.build) as a fast static site.

## Run locally

```
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
```

## Pages

| URL | Source |
| --- | --- |
| `/` | `src/pages/index.astro` |
| `/tours/` and `/tours/<tour>/` | `src/pages/tours/`, data in `TOURS` |
| `/destinations/` and `/destinations/<city>/` | `src/pages/destinations/`, data in `CITIES` |
| `/guides/` and `/guides/<guide>/` | `src/pages/guides/*.md` (add a new `.md` file and an entry in `GUIDES`) |
| `/about/`, `/contact/` | `src/pages/about/`, `src/pages/contact/` |

Every page has its own title, description, canonical URL and structured data. `sitemap-index.xml` is generated on build and `robots.txt` points to it.

## Things to change before going live

All in `src/data/site.js`:

- `WHATSAPP_NUMBER`: your WhatsApp number with country code, digits only (for example 9198xxxxxxxx).
- `EMAIL`: your enquiry email.
- `TOURS`: real tour names, durations, prices, itineraries and meeting points. Remove the sample ratings and review counts until you have real ones.
- `INCLUDED` / `NOT_INCLUDED`: what your tour operators actually include.
- `PHOTOS`: sample Unsplash photos. Replace them with your own images (put files in `public/images/` and change the URLs).

The traveller stories in `src/pages/index.astro` are sample text. Replace them with real customer reviews.

## Deploy on Hostinger (Web Apps)

Connect this GitHub repository in hPanel, then use build command `npm run build` and output directory `dist`.
