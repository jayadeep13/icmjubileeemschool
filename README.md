# ICM Jubilee English Medium School — Website

Built with **Next.js (App Router)** + **Tailwind CSS**, using the school's
official crest as the primary brand reference.

## Getting Started

```bash
npm install
npm run dev
```

Open http://localhost:3000

To build for production:

```bash
npm run build
npm run start
```

## Fonts (important)

This build environment could not reach Google Fonts, so headings/body text
currently fall back to a curated **system font stack** (defined in
`src/app/globals.css`). Once you deploy this project somewhere with internet
access, you can restore the exact Playfair Display + Inter webfonts:

1. In `src/app/layout.js`, re-add:
   ```js
   import { Playfair_Display, Inter } from "next/font/google";

   const playfair = Playfair_Display({
     subsets: ["latin"],
     variable: "--font-playfair",
     display: "swap",
     weight: ["500", "600", "700"],
   });

   const inter = Inter({
     subsets: ["latin"],
     variable: "--font-inter",
     display: "swap",
   });
   ```
2. Add `${playfair.variable} ${inter.variable}` back onto the `<body>`
   `className`.
3. In `src/app/globals.css`, change `--font-display` / `--font-sans` back to
   `var(--font-playfair)` / `var(--font-inter)`.

## Editing School Content (no code changes needed)

All editable content lives in `src/data/`:

| File | What it controls |
|---|---|
| `schoolData.js` | School name, address, phone numbers, email, WhatsApp message, map |
| `navData.js` | Header navigation + footer links |
| `leadershipData.js` | Founders, Correspondent, Principal — names/photos |
| `activitiesData.js` | Why-choose-us cards, academics sections, facilities, student life, activities |
| `galleryData.js` | Gallery categories and photo entries |

### Adding real photographs

- **Logo:** `public/logo.png` (the official crest you supplied)
- **Gallery:** drop images into `public/gallery/`, then in
  `src/data/galleryData.js` set `image: "/gallery/your-file.jpg"` on the
  relevant item.
- **Principal / leadership photos:** replace the placeholder blocks in
  `src/components/LeadershipCard.jsx` and the relevant pages once photo
  files are added to `public/`.

### Important — content accuracy

Per the brief, this site never invents facts (no CBSE/ICSE-style
affiliations, no fabricated statistics, no fake facilities). Anywhere
information wasn't supplied, you'll find a clearly editable placeholder such
as "Information coming soon" or "Add school-approved content here."
Replace these only with information the school has approved.

One item needs confirmation before publishing: the Correspondent's name
appears as both "K. Ravi" and "Ravi Kukati" in the supplied materials.
`src/data/leadershipData.js` currently uses "K. Ravi" and flags this for
confirmation — update once verified.

## Removed sections (per request)

"Parent Corner" and "News & Events / School Updates" were intentionally
left out of navigation and routing.

## Tech stack

- Next.js 16 (App Router), React 19
- Tailwind CSS v4
- lucide-react icons
- Centralized data layer for CMS-like editing
- SEO: metadata, sitemap.xml, robots.txt, structured data (School schema)
- Forms use a stubbed service layer (`src/utils/enquiryService.js`) — wire
  up a real backend/email API there when ready.
