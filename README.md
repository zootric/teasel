# Teasel

A made-to-order furniture studio site for Teasel and its first collection, Common Ground:
nine pieces in white oak, ash, walnut and limestone. Built with Next.js (App Router),
React, TypeScript and Tailwind CSS v4.

## Running locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
npm run lint
npm run typecheck
```

Optional environment variables (see `.env.example`):

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Absolute site URL for Open Graph and canonical URLs. On Vercel it falls back to the production domain. |
| `NEWSLETTER_WEBHOOK_URL` | Receives newsletter sign-ups as a JSON POST. Without it the form validates the address and says sign-ups are not connected yet. Nothing is stored. |
| `ENQUIRY_WEBHOOK_URL` | Receives product enquiries as a JSON POST. Without it the enquiry form opens the visitor's email app with the enquiry filled in. Read at build time, so redeploy after changing it. |

## Routes

| Route | Page |
| --- | --- |
| `/` | Home: hero, Common Ground, statement, materials, rooms |
| `/shop` | All nine pieces |
| `/shop/[slug]` | A piece, with gallery, specifications and the enquiry form |
| `/about` | The studio |
| `/lookbook` | The rooms, with room filters and a lightbox |
| `/blog` | Workshop notes |
| `/blog/[slug]` | Eight notes |
| `/contact` | Contact and workshop details |
| `/materials` | Redirects to the materials section on the home page |
| anything else | Branded 404 |

## Structure

```
app/                 routes; (site)/ wraps pages in the shared header and footer
app/api              newsletter and enquiry endpoints
components/layout    header, wordmark, enquiry panel, footer, newsletter
components/ui        mat card, button, text link, reveals, hero, lightbox, image fallback
components/home      home sections
components/shop      grid, feature card, product information, gallery strip, enquiry form
components/blog      note rows and cards, article body, author cards
components/lookbook  gallery and tiles
components/seo       JSON-LD
data/                pieces, notes, lookbook, navigation and studio details
public/brand         wordmark and favicon set
public/images        photography, grouped by page or piece
```

Design tokens (colours, type, motion, breakpoints) live in `app/globals.css`. Phone is
below 810 px, tablet 810 to 1199 px, desktop from 1200 px. Content sits in a centred
1440 px frame (`.frame`).
