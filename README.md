# BaliNest

Situs travel booking penginapan di Bali — proyek latihan. Dibangun dengan Next.js 16 dan Tailwind CSS v4.

**Bahasa Indonesia** · [English](README.en.md)

![Hero BaliNest](docs/screenshots/01-hero.jpg)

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

## Deploy ke Netlify

Situs ini diekspor sebagai HTML statis (`output: "export"` di `next.config.ts`), jadi bisa ditaruh di hosting statis mana pun tanpa server Node.

**Unggah manual.** Jalankan `npm run build`, lalu seret folder `out/` ke halaman deploy Netlify. Tidak ada pengaturan yang perlu diisi.

**Hubungkan repo.** Netlify membaca `netlify.toml`: perintah build `npm run build`, folder publikasi `out`.

---

## Fitur

### Hero sinematik

Carousel tiga slide yang berganti otomatis tiap 4,5 detik dan berhenti saat kursor berada di atasnya. Foto diberi filter biru langit lewat satu lapis `mix-blend-color` pada opasitas 40%, sehingga warna asli masih tembus. Gumpalan awan di tepi bawah dibangkitkan dari SVG `feTurbulence` — tanpa file gambar sama sekali.

Headline raksasa memakai treatment kaca beku: isi putih transparan dengan garis tepi tipis. Tiga thumbnail bulat di kanan bisa diklik untuk melompat antar slide.

### Kalender check-in dan check-out

![Kalender](docs/screenshots/02-kalender.jpg)

Tanggal yang sudah lewat dinonaktifkan. Check-out dipaksa minimal satu malam setelah check-in, dan akan dikosongkan otomatis bila check-in digeser ke tanggal yang lebih akhir.

### Penghitung tamu

![Penghitung tamu](docs/screenshots/03-tamu.jpg)

Dewasa minimal satu orang, anak boleh nol. Tombol yang sudah mentok otomatis nonaktif.

### Grid properti dan favorit

![Grid properti](docs/screenshots/04-grid.jpg)

Setiap kartu menampilkan badge harga dalam Rupiah, rating, lokasi, dan ikon hati. Menandai favorit langsung menambah penghitung di navbar. Kartu terangkat halus saat disentuh kursor.

### Halaman daftar dengan filter

![Daftar penginapan](docs/screenshots/05-listing.jpg)

Filter tipe berupa chip yang diimplementasikan sebagai tautan biasa, jadi tetap berfungsi tanpa JavaScript dan bisa dibagikan sebagai URL. Search bar menempel di atas saat halaman digulir.

### Halaman detail

![Halaman detail](docs/screenshots/06-detail.jpg)

Breadcrumb, galeri dengan strip thumbnail, profil tuan rumah, dan deskripsi.

![Fasilitas dan ulasan](docs/screenshots/08-fasilitas-ulasan.jpg)

Di bawahnya ada grid ikon fasilitas, daftar ulasan, dan bagian penginapan serupa.

### Kartu pemesanan

<img src="docs/screenshots/07-pemesanan.jpg" alt="Kartu pemesanan" width="420">

Menempel saat halaman digulir. Begitu kedua tanggal terisi, jumlah malam dan total harga dihitung dan ditampilkan.

### Panduan daerah

![Daerah di Bali](docs/screenshots/09-daerah.jpg)

Sepuluh daerah di Bali, masing-masing menautkan ke hasil pencarian yang sudah terfilter.

---

## Halaman

| Rute | Isi |
|---|---|
| `/` | Hero carousel, search bar, grid 8 penginapan rekomendasi |
| `/stays` | Semua penginapan, filter tipe, search bar sticky |
| `/stays/[slug]` | Galeri, tuan rumah, fasilitas, ulasan, kartu pemesanan, penginapan serupa |
| `/favorites` | Daftar yang ditandai hati |
| `/where-to-go` | Daerah di Bali |
| `/become-a-host` · `/contact` | Halaman statis |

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

Seluruh gerak dimatikan bila sistem meminta `prefers-reduced-motion`.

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

- **Avatar dibuat dari inisial nama**, karena tidak ada aset foto orang.
- **Hanya tersedia 3 foto**, dipakai bergilir untuk 10 properti. Lihat konstanta `PHOTOS` di `src/data/properties.ts`.
- **Favorit hanya disimpan di memori** dan hilang saat halaman dimuat ulang.
- **Filter `/stays` dibaca di sisi klien** lewat `useSearchParams`, bukan dari `searchParams` server, supaya halaman itu ikut terekspor statis. Komponennya dibungkus `<Suspense>`.
- **Optimasi gambar dimatikan** (`images.unoptimized`), karena tanpa server Next hal itu tidak tersedia.

## Lisensi

Kode bebas dipakai. Foto di `public/images/hero/` **tidak** termasuk — pastikan kamu punya hak pakainya sebelum memakai ulang.
