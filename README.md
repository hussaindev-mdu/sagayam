# Hotel Sagayam Inn — demo website

React 19 + Vite + TypeScript + Tailwind CSS v4. Static frontend, no backend, deployable to Cloudflare Pages.
Enquiries go to WhatsApp (`wa.me`) or phone only. No availability or prices are simulated.

## Run
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build into dist/
npm run preview
```

## Deploy (Cloudflare Pages)
Build command `npm run build`, output directory `dist`. Because the site uses client-side routes
(`/rooms`, `/gallery`, `/contact`), a `public/_redirects` SPA fallback is already included
(or enable Pages' default SPA fallback). Not deployed yet, as requested.

## Where to edit things
| What | File |
|---|---|
| Name, address, phones, WhatsApp number/on-off, map, reviews, amenities, "illustrative" flag | `src/data/hotel.ts` |
| Rooms/cottages and their photos | `src/data/rooms.ts` |
| Gallery photos and categories | `src/data/gallery.ts` |
| Destinations | `src/data/destinations.ts` |
| Photo registry (replace files in `src/assets/images/` keeping the filenames) | `src/data/images.ts` |
| All site copy (English) | `src/i18n/en.ts` |
| WhatsApp message template | `src/utils/whatsapp.ts` |
| Colours, fonts, buttons | `src/styles/index.css` |

Image sources and licences: see `CREDITS.md`.

## Still needed from the client
- Confirm whether WhatsApp is active on 93454 76717 (else set `whatsapp.enabled=false`).
- Official logo file (a temporary vector crown is used: `src/components/common/Crown.tsx`, `Logo.tsx`) and the business card.
- Which photos are Luxury Rooms vs Cottages; more photos of each (cottages have only 2–3).
- Confirmed amenities, room sizes, capacity, bed types, rates (all hidden / "contact us" for now).
- Exact Google Maps pin to enable an embed (`hotel.map.embedUrl`).
- Church-related places and photos were removed at the client's request; the Explore section now shows only Vailankanni Beach.
- Approved guest reviews; confirmed social links.

## Images that need replacing
- Vailankanni photos (Wikimedia Commons, attribution required): `beach-dusk`, `beach-day`.
- Client photos are real but phone-quality; professional photography would lift the hero considerably.
