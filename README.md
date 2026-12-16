# Roja Incorp Realty – landing page (Next.js)

## Run
```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start   # production
```

## What is in this build
- `components/Hero.jsx` – full-screen hero, looping background video (`public/video/hero.mp4`, poster `hero-poster.jpg`), pause/play control.
- `components/EnquiryDock.jsx` – the enquiry form. A full card on the right of the hero; after ~40% of the hero scrolls away it shrinks into an **Enquire now** button. Click the button to open the form again. On phones it is a bottom sheet.
- `app/api/enquiry/route.js` – receives the form. Set `ENQUIRY_WEBHOOK_URL` (see `.env.example`) to forward leads to a CRM, Zapier, Make or Google Apps Script. Without it, leads are only logged in the server console.
- `app/globals.css` – brand tokens at the top (`--red: #ac221e` sampled from the logo).

## Add the next sections
Put them in `app/page.jsx` in place of the `placeholder` section. The form button stays visible on every section.

## Placeholders to replace
Headline and sub-text in `Hero.jsx`, phone number in `Header.jsx`, interest options in `EnquiryDock.jsx`.
