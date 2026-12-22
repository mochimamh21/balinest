# BaliNest

Situs travel booking penginapan di Bali — proyek latihan. Dibangun dengan Next.js 16 dan Tailwind CSS v4.

Hero sinematik dengan carousel foto, filter biru langit, dan lapisan awan; search bar kaca dengan kalender dan penghitung tamu; grid properti; serta halaman detail lengkap dengan kartu pemesanan.

> Data properti, harga, nama tuan rumah, dan ulasan semuanya fiktif. Tidak ada backend dan tidak ada pembayaran.

---

## Menjalankan secara lokal

```bash
npm install
npm run dev
```

Buka http://localhost:3000.

```bash
npm run build   # build produksi
npm start       # jalankan hasil build
```

Butuh Node.js 20 atau lebih baru. Tidak ada variabel lingkungan yang perlu diisi.

---

## Halaman

| Rute | Isi |
|---|---|
| `/` | Hero carousel 3 slide, search bar, grid 8 penginapan rekomendasi |
| `/stays` | Semua penginapan, filter tipe lewat chip, search bar sticky |
| `/stays/[slug]` | Galeri, profil tuan rumah, fasilitas, ulasan, kartu pemesanan sticky, penginapan serupa |
| `/favorites` | Daftar yang ditandai hati |
| `/where-to-go` | Daerah di Bali, masing-masing menautkan ke hasil filter |
| `/become-a-host` · `/contact` | Halaman statis |

## Yang berfungsi

- **Hero carousel** — berganti otomatis tiap 4,5 detik, berhenti saat kursor di atasnya, bisa dilompati lewat thumbnail bulat atau indikator.
- **Kalender check-in/check-out** — tanggal lampau dinonaktifkan, check-out dipaksa minimal satu malam setelah check-in.
- **Penghitung tamu** — dewasa minimal 1, anak boleh 0.
- **Favorit** — ikon hati di setiap kartu, jumlahnya tampil di navbar.
- **Kartu pemesanan** — menghitung jumlah malam dan total harga dalam Rupiah.
- **Gerak** — smooth scroll (Lenis), fade-up saat section masuk layar, dan seluruhnya berhenti bila sistem meminta `prefers-reduced-motion`.

---

## Tech stack

| Lapisan | Pilihan |
|---|---|
| Framework | Next.js 16 (App Router) + React 19 |
| Bahasa | TypeScript |
| Styling | Tailwind CSS v4 — token warna di `@theme`, tanpa `tailwind.config.ts` |
| Animasi | Motion (`motion/react`) |
| Smooth scroll | Lenis |
| Kalender | react-day-picker 10 |
| Ikon | lucide-react |
| Font | Anton (headline hero), Playfair Display (judul), Inter (UI) |

Carousel dan scroll-reveal ditulis langsung dengan React state dan `whileInView`, jadi tidak memakai Embla maupun GSAP.

---

## Struktur

```
src/
├─ app/                   Halaman (App Router)
├─ components/
│  ├─ Hero.tsx            Carousel, filter biru, awan SVG
│  ├─ SearchBar.tsx       Destinasi, tanggal, tamu
│  ├─ BookingCard.tsx     Kalender, tamu, total harga
│  ├─ PropertyCard.tsx    Kartu dengan badge harga & favorit
│  ├─ ui.tsx              Popover, Stepper, Rating, Avatar, Reveal
│  └─ favorites.tsx       Context favorit
├─ data/properties.ts     10 properti dummy + slide hero
└─ lib/format.ts          Format Rupiah dan tanggal
```

Dokumen desain ada di [`analisis-desain.md`](analisis-desain.md) (analisis visual) dan [`SPEC.md`](SPEC.md) (acuan build).

---

## Catatan implementasi

- **Awan di hero tidak memakai file gambar.** Dibangkitkan dari SVG `feTurbulence`, lalu kontrasnya dipertegas supaya jadi gumpalan, bukan kabut rata.
- **Filter biru langit** memakai satu lapis `mix-blend-color` pada opasitas 40%, sehingga warna asli foto masih tembus.
- **Avatar dibuat dari inisial nama**, karena tidak ada aset foto orang.
- **Hanya tersedia 3 foto**, dipakai bergilir untuk 10 properti. Lihat konstanta `PHOTOS` di `src/data/properties.ts`.
- **Favorit hanya disimpan di memori** dan hilang saat halaman dimuat ulang.
- `/stays` memakai `export const instant = false` karena isinya sepenuhnya bergantung pada query string. Dengan Cache Components aktif, `dynamicParams` tidak tersedia.

## Lisensi

Kode bebas dipakai. Foto di `public/images/hero/` **tidak** termasuk — pastikan kamu punya hak pakainya sebelum memakai ulang.
