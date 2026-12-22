# BaliNest

A travel booking site for stays in Bali — a practice project. Built with Next.js 16 and Tailwind CSS v4.

[Bahasa Indonesia](README.md) · **English**

![BaliNest hero](docs/screenshots/01-hero.jpg)

> Every property, price, host name and review is fictional. There is no backend and no payment.

---

## Running locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

```bash
npm run build   # production build
npm start       # serve the build
```

Requires Node.js 20 or newer. No environment variables to set.

---

## Deploying to Netlify

The site is exported as static HTML (`output: "export"` in `next.config.ts`), so it runs on any static host with no Node server.

**Manual upload.** Run `npm run build`, then drag the `out/` folder onto Netlify's deploy page. Nothing to configure.

**Connect the repo.** Netlify reads `netlify.toml`: build command `npm run build`, publish directory `out`.

---

## Features

### Cinematic hero

A three-slide carousel that advances every 4.5 seconds and pauses while the cursor is over it. The photo is tinted sky blue with a single `mix-blend-color` layer at 40% opacity, so the original colours still come through. The clouds along the bottom edge are generated from an SVG `feTurbulence` filter — no image file at all.

The oversized headline uses a frosted-glass treatment: translucent white fill with a thin outline. The three circular thumbnails on the right jump between slides.

### Check-in and check-out calendars

![Calendar](docs/screenshots/02-kalender.jpg)

Past dates are disabled. Check-out is forced to at least one night after check-in, and clears itself if check-in is moved to a later date.

### Guest stepper

![Guest stepper](docs/screenshots/03-tamu.jpg)

Minimum one adult, children optional. Buttons disable themselves once a bound is reached.

### Property grid and favourites

![Property grid](docs/screenshots/04-grid.jpg)

Each card carries a Rupiah price badge, rating, location and a heart icon. Saving a favourite updates the counter in the navbar immediately. Cards lift gently on hover.

### Listing page with filters

![Listing page](docs/screenshots/05-listing.jpg)

Type filters are plain links rather than client state, so they keep working without JavaScript and can be shared as URLs. The search bar sticks to the top as the page scrolls.

### Detail page

![Detail page](docs/screenshots/06-detail.jpg)

Breadcrumb, gallery with a thumbnail strip, host profile and description.

![Amenities and reviews](docs/screenshots/08-fasilitas-ulasan.jpg)

Below that sit the amenity icon grid, the review list and a similar-stays section.

### Booking card

<img src="docs/screenshots/07-pemesanan.jpg" alt="Booking card" width="420">

Sticks while the page scrolls. Once both dates are set, it works out the number of nights and the total price.

### Area guide

![Areas in Bali](docs/screenshots/09-daerah.jpg)

Ten areas across Bali, each linking through to pre-filtered search results.

---

## Pages

| Route | Contents |
|---|---|
| `/` | Hero carousel, search bar, grid of 8 recommended stays |
| `/stays` | All stays, type filters, sticky search bar |
| `/stays/[slug]` | Gallery, host, amenities, reviews, booking card, similar stays |
| `/favorites` | Saved stays |
| `/where-to-go` | Areas across Bali |
| `/become-a-host` · `/contact` | Static pages |

---

## Tech stack

| Layer | Choice |
|---|---|
| Framework | Next.js 16 (App Router) + React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS v4 — colour tokens live in `@theme`, no `tailwind.config.ts` |
| Animation | Motion (`motion/react`) |
| Smooth scroll | Lenis |
| Calendar | react-day-picker 10 |
| Icons | lucide-react |
| Fonts | Anton (hero headline), Playfair Display (headings), Inter (UI) |

The carousel and scroll reveals are written with plain React state and `whileInView`, so neither Embla nor GSAP is installed.

All motion stops when the system asks for `prefers-reduced-motion`.

---

## Structure

```
src/
├─ app/                   Pages (App Router)
├─ components/
│  ├─ Hero.tsx            Carousel, blue tint, SVG clouds
│  ├─ SearchBar.tsx       Destination, dates, guests
│  ├─ BookingCard.tsx     Calendar, guests, total price
│  ├─ PropertyCard.tsx    Card with price badge and favourite
│  ├─ ui.tsx              Popover, Stepper, Rating, Avatar, Reveal
│  └─ favorites.tsx       Favourites context
├─ data/properties.ts     10 dummy properties + hero slides
└─ lib/format.ts          Rupiah and date formatting
```

Design documents live in [`analisis-desain.md`](analisis-desain.md) (visual analysis) and [`SPEC.md`](SPEC.md) (build reference). Both are written in Indonesian.

---

## Implementation notes

- **Avatars are drawn from name initials**, because there are no photos of people in the assets.
- **Only three photos exist**, cycled across all ten properties. See the `PHOTOS` constant in `src/data/properties.ts`.
- **Favourites are kept in memory only** and are lost on reload.
- **`/stays` reads its filters on the client** through `useSearchParams` rather than server `searchParams`, so the page can be statically exported. The component sits inside a `<Suspense>` boundary.
- **Image optimisation is off** (`images.unoptimized`), since it needs a Next server.

## Licence

The code is free to use. The photos in `public/images/hero/` are **not** covered — make sure you hold the rights before reusing them.
