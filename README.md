# Japangrouptours.in

Shared day tours in Japan for Indian travellers. Built with [Astro](https://astro.build) as a fast static site.

## Run locally

```
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
```

## Things to change before going live

All in `src/data/site.js`:

- `WHATSAPP_NUMBER`: your WhatsApp number with country code, digits only (for example 9198xxxxxxxx).
- `EMAIL`: your enquiry email.
- `TOURS`: real tour names, durations, prices. Remove the sample ratings and review counts until you have real ones.
- `PHOTOS`: sample Unsplash photos. Replace them with your own images (put files in `public/images/` and change the URLs).

The traveller stories in `src/pages/index.astro` are sample text. Replace them with real customer reviews.

## Deploy on Hostinger (Web Apps)

Connect this GitHub repository in hPanel, then use build command `npm run build` and output directory `dist`.
