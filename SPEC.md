# SPEC — Situs Travel / Booking

Spesifikasi teknis untuk membangun situs travel booking (gaya Airbnb, nuansa biru langit).
Dokumen ini adalah **acuan build** — ikuti bagian per bagian.

> Referensi desain lengkap: lihat `analisis-desain.md` (analisis visual).
> Catatan: harga & properti dalam dokumen hanyalah contoh (dummy).
> Pakai **nama brand, foto, dan data milik sendiri** — jangan tiru brand mana pun.

---

## 0. Ringkasan

| Hal | Nilai |
|---|---|
| Tipe | Situs travel booking multi-halaman |
| Halaman | Home, Listing/Search, Detail properti, + halaman statis |
| Fokus | Hero sinematik, search bar interaktif, grid properti, halaman detail + booking |
| Data | JSON lokal dulu (dummy), siap diganti CMS/DB nanti |

---

## 1. Tech Stack (rekomendasi)

| Lapisan | Pilihan | Alasan |
|---|---|---|
| Framework | **Next.js 15 (App Router)** | Multi-halaman + routing dinamis `/stays/[slug]`, SEO, image optimization. |
| Bahasa | TypeScript | Aman untuk data model. |
| Styling | **Tailwind CSS** | Cepat untuk layout & token warna. |
| Animasi | **Framer Motion** (micro + popover) + **GSAP/ScrollTrigger** (scroll reveal) | — |
| Carousel | **Embla** atau **Swiper** | Hero slider. |
| Smooth scroll | **Lenis** | Scroll halus. |
| Ikon | **lucide-react** | Amenities & UI. |
| Tanggal | **react-day-picker** atau **date-fns** | Kalender check-in/out. |
| Gambar | Next/Image + file **WebP** | Ringan. |
| Font | next/font (Google Fonts) | Serif display + sans UI. |

> Alternatif ringan tanpa SSR: **Vite + React Router**. Tapi Next.js lebih pas untuk routing + SEO situs ini.

---

## 2. Struktur Folder

```
travel-booking/
├─ public/
│  ├─ images/
│  │  ├─ hero/            hero-1.webp ... hero-5.webp
│  │  ├─ stays/           slug/cover.webp, slug/1.webp ...
│  │  └─ avatars/         host-*.webp, user-*.webp
│  └─ textures/           smoke.png (opsional)
├─ src/
│  ├─ app/
│  │  ├─ layout.tsx               Root layout (font, Navbar, Footer, Lenis)
│  │  ├─ page.tsx                 Home
│  │  ├─ stays/
│  │  │  ├─ page.tsx              Listing / search results
│  │  │  └─ [slug]/page.tsx       Detail properti
│  │  ├─ become-a-host/page.tsx
│  │  ├─ where-to-go/page.tsx
│  │  └─ contact/page.tsx
│  ├─ components/
│  │  ├─ Navbar.tsx
│  │  ├─ Footer.tsx
│  │  ├─ hero/
│  │  │  ├─ Hero.tsx              Carousel + overlay
│  │  │  ├─ HeroSlides.tsx
│  │  │  └─ CircleThumbs.tsx
│  │  ├─ search/
│  │  │  ├─ SearchBar.tsx
│  │  │  ├─ DatePopover.tsx
│  │  │  └─ GuestsPopover.tsx
│  │  ├─ cards/
│  │  │  ├─ PropertyCard.tsx
│  │  │  └─ PropertyGrid.tsx
│  │  ├─ detail/
│  │  │  ├─ Gallery.tsx
│  │  │  ├─ BookingCard.tsx
│  │  │  ├─ Amenities.tsx
│  │  │  └─ Reviews.tsx
│  │  └─ ui/                      Button, Badge, Rating, Stepper, Popover
│  ├─ data/
│  │  └─ properties.ts            Dummy data (lihat §5)
│  ├─ lib/
│  │  └─ format.ts                formatPrice, dsb.
│  └─ styles/
│     └─ globals.css              Tailwind + token
├─ tailwind.config.ts
├─ next.config.mjs
└─ package.json
```

---

## 3. Design Tokens

```css
/* globals.css / tailwind theme */
--bg:        #E9F2FA;   /* biru langit pucat */
--bg-soft:   #F6FBFE;
--text:      #13293D;   /* navy gelap */
--text-soft: #5A7489;
--accent:    #2E9BE0;   /* biru langit CTA/harga */
--accent-dk: #1B7CBD;
--ink:       #0F2233;   /* pill/tombol navy pekat */
--card:      #FFFFFF;
--line:      rgba(19,41,61,0.12);
--shadow:    0 20px 50px rgba(19,41,61,0.12);
--radius:    16px;      /* kartu */
--radius-pill: 999px;   /* search bar, tombol */
```

Glassmorphism panel: `background: rgba(255,255,255,0.65); backdrop-filter: blur(16px);`

---

## 4. Tipografi

```
Heading / section (serif display) : Playfair Display  (600/700)
Headline hero (sans tebal)        : Clash Display / Anton (uppercase, besar)
Body & UI (sans)                  : Inter (400/500/600)
```
- H1 hero: `clamp(3rem, 9vw, 8rem)`, uppercase, tracking rapat, treatment transparan/frosted.
- Judul section: serif, `clamp(1.8rem, 4vw, 2.6rem)`.
- Body: Inter 15–16px.

---

## 5. Data Model

```ts
// src/data/properties.ts
export type Amenity =
  | 'wifi' | 'bar' | 'pier' | 'superhost' | 'cinema' | 'roomService' | 'pool' | 'parking';

export interface Review {
  id: string; user: string; avatar: string; rating: number; text: string; date: string;
}

export interface Property {
  id: string;
  slug: string;
  name: string;
  type: 'Villa' | 'Condo' | 'Suite' | 'House';
  location: string;              // "Ubud, Bali"
  pricePerNight: number;         // 1300
  currency: string;              // "USD"
  rating: number;                // 4.8
  reviewCount: number;           // 128
  cover: string;                 // "/images/stays/riverside-teak-villa/cover.webp"
  images: string[];
  host: { name: string; avatar: string; superhost: boolean };
  about: string;
  amenities: Amenity[];
  reviews: Review[];
}

export const properties: Property[] = [ /* 8–12 item dummy */ ];
```

---

## 6. Halaman & Komponen (requirement)

### 6.1 Home (`/`)
- **Hero** full-screen:
  - Carousel 3–5 slide (auto-play ±4.5s, crossfade). Tiap slide: gambar + headline + sub-judul + set thumbnail bulat.
  - Overlay: Navbar transparan, headline frosted, **SearchBar** mengambang di bawah, efek asap di tepi bawah.
  - `CircleThumbs`: 3 gambar bulat bertumpuk di kanan + garis lingkaran dekoratif.
- **SearchBar**: Destination, Check in, Check out, Visitors + tombol cari. Submit → `/stays?...`.
- **Section "Recommended Places to Stay"**: `PropertyGrid` (4 kolom, responsif → 2 → 1). Tombol "See All" → `/stays`.
- **Footer**.

### 6.2 Listing (`/stays`)
- SearchBar sticky di atas.
- Filter: tipe, rentang harga, tanggal, tamu (opsional untuk v1).
- Grid properti (paginated / load more).

### 6.3 Detail (`/stays/[slug]`)
- Breadcrumb (Home › Type › Nama).
- `Gallery`: gambar utama + strip thumbnail.
- Judul + "Hosted by" (avatar + nama + badge Superhost).
- `About` deskripsi.
- `Amenities` grid ikon.
- `BookingCard` mengambang (sticky): harga/malam, Check in/out, Stepper guests, tombol **Book Now** (biru), rating + avatar reviewer, Rate Now.
- `Reviews`.
- Section "Similar Places to Stay" (grid, exclude properti ini).

### 6.4 Komponen UI reusable
- `Button` (varian: primary biru, ghost, pill-ikon navy).
- `Badge` (harga).
- `Rating` (bintang + angka).
- `Stepper` (`−` / angka / `+`).
- `Popover` (dasar untuk DatePopover & GuestsPopover).
- `PropertyCard` (gambar cover, badge harga kiri-atas, hati kanan-atas, nama, lokasi+pin, rating).

---

## 7. Interaksi (acceptance)

| Interaksi | Perilaku yang diharapkan |
|---|---|
| Hero carousel | Auto-play, pause saat hover, dot/indikator, crossfade. |
| Check in / Check out | Klik → popover kalender; pilih tanggal → tertutup & terisi; check-out ≥ check-in. |
| Visitors | Klik → popover stepper Adults/Children; `−` tidak di bawah 0 (Adults min 1). |
| Favorit (hati) | Toggle; update counter di Navbar (state lokal / context). |
| Kartu | Hover: translateY + shadow; klik → detail. |
| BookingCard | Stepper guests jalan; Book Now → (v1) alert/placeholder atau halaman konfirmasi. |
| Scroll | Smooth (Lenis); section fade-up saat masuk viewport. |

---

## 8. Animasi (plan)

| Target | Teknik |
|---|---|
| Hero crossfade + headline | Embla/Swiper + Framer Motion `AnimatePresence`. |
| Reveal headline frosted | CSS mask / blur→clear via Framer Motion. |
| Asap drift | PNG overlay + keyframe translate, atau CSS gradient animasi. |
| CircleThumbs rotate | Ganti gambar sinkron dengan slide aktif. |
| Hover kartu | Framer Motion `whileHover`. |
| Popover | `AnimatePresence` fade + scale 0.98→1. |
| Scroll reveal | GSAP ScrollTrigger / Framer `whileInView`. |

Hormati `prefers-reduced-motion`: matikan auto-play & parallax.

---

## 9. Responsif

| Breakpoint | Perubahan |
|---|---|
| Desktop (≥1024px) | Grid 4 kolom, search bar horizontal 4 kolom. |
| Tablet (640–1023px) | Grid 2 kolom, search bar wrap. |
| Mobile (<640px) | Grid 1 kolom, search bar jadi stack/modal, headline mengecil, thumbnail bulat disembunyikan. |

---

## 10. Aset yang Disiapkan

- **Hero**: 3–5 foto Bali langit cerah 1920×1080+ → WebP.
- **Properti**: 8–12 cover + 3–6 thumbnail per properti → WebP.
- **Avatar**: host & reviewer (bulat).
- **Ikon**: lucide-react (wifi, bar, anchor, award, film, concierge, star, heart, map-pin, calendar, globe, menu, user, plus, minus, arrow).
- **Font**: Playfair Display + Inter (+ display font untuk hero).
- **Tekstur asap**: `smoke.png` transparan (opsional).
- **Data**: `properties.ts` dummy (8–12 item).

> Tips: kompres gambar ke WebP (`sharp` / squoosh) sebelum commit agar situs ringan.

---

## 11. Milestone Build

1. **Setup**: `create-next-app` (TS, Tailwind, App Router) + install deps (framer-motion, gsap, embla-carousel-react, lenis, lucide-react, react-day-picker).
2. **Tokens & font**: globals.css + tailwind theme + next/font.
3. **Layout**: Navbar + Footer + Lenis provider.
4. **Data**: `properties.ts` dummy + taruh gambar di `public/images`.
5. **Home**: Hero (statis dulu) → SearchBar → PropertyGrid.
6. **Interaksi**: DatePopover, GuestsPopover, Stepper, favorit.
7. **Hero carousel + animasi**: Embla + crossfade + CircleThumbs + asap.
8. **Listing** `/stays` + filter dasar.
9. **Detail** `/stays/[slug]`: Gallery, BookingCard, Amenities, Reviews, Similar.
10. **Polish**: scroll reveal, responsif, reduced-motion, SEO meta, optimasi gambar.
11. **Deploy**: Vercel (Next.js) atau Netlify.

---

## 12. Definition of Done (v1)

- [ ] Home tampil dengan hero carousel + search bar interaktif.
- [ ] Grid properti dari data dummy, kartu lengkap (harga, rating, favorit).
- [ ] `/stays` menampilkan semua properti.
- [ ] `/stays/[slug]` lengkap dengan booking card + reviews + similar.
- [ ] Kalender & stepper tamu berfungsi.
- [ ] Responsif desktop/tablet/mobile.
- [ ] Smooth scroll + scroll reveal + reduced-motion.
- [ ] Semua gambar WebP, Lighthouse perf ≥ 85.
- [ ] Deploy & live URL.
