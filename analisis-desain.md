# Analisis Desain — Situs Travel / Booking

> Hasil analisis dari video sebuah template travel (galeri motionsites.ai).
> Tema: situs travel/booking akomodasi (gaya Airbnb) bernuansa biru langit.
> Dokumen ini dipakai sebagai acuan desain untuk membangun situs serupa dengan brand sendiri.

---

## 1. Hero — Isi & Komponen

Hero full-screen (100vh) dengan background gambar yang berganti otomatis (carousel).

| Elemen | Keterangan |
|---|---|
| **Background carousel** | Gambar full-bleed berganti otomatis: pura (Tanah Lot) → sawah terasering → pantai sunset. Crossfade antar slide. |
| **Headline raksasa** | Teks besar semi-transparan/frosted (efek kaca buram). Berganti mengikuti slide: `EXPLORE BANGKOK` → `FIND PLACE TO STAY` → `WELCOME TO BANGKOK`. |
| **Sub-headline** | Teks kecil di sisi kanan-tengah: judul slide + 1–2 baris deskripsi (mis. "Places to go — Explore through the eyes of Bali's best island adventures."). |
| **Thumbnail bulat** | 3 gambar lingkaran bertumpuk vertikal di kanan, ikut berputar/berganti. Dihias **garis lingkaran (arc) tipis** di belakangnya. |
| **Efek asap/awan** | Kabut putih drift di tepi bawah hero, membaur ke section berikutnya. |
| **Search bar mengambang** | Panel glassmorphism menimpa bagian bawah hero (lihat bagian Interaksi). |
| **Navbar transparan** | Menempel di atas hero (lihat bagian Desain → Navbar). |

**Search bar hero** (4 kolom + tombol):
1. **Destination** — "Bali / Choose the destination"
2. **Check in** — "Add date"
3. **Check out** — "Add date"
4. **Visitors** — "Add guests"
5. Tombol **cari** bulat hitam (ikon ▶/panah)

---

## 2. Interaksi

| Pemicu | Hasil |
|---|---|
| **Hero carousel** | Auto-play, ganti gambar + headline + thumbnail tiap beberapa detik (crossfade). |
| Klik **Check in** | Popover **kalender** (contoh: Desember 2026), bisa next/prev bulan. |
| Klik **Check out** | Popover kalender bulan berbeda (contoh: Maret 2027). |
| Klik **Visitors** | Popover **stepper**: Adults (Ages 13+) dan Children (Ages 2–12), tombol `−` / `+`. |
| **Hover kartu properti** | Angkat/scale halus (micro-interaction). |
| Ikon **hati** di kartu | Simpan ke favorit (counter `345 ♡` di navbar). |
| Klik kartu / **Book Now** | Masuk ke halaman detail properti. |
| **Stepper tamu** di detail | `−` / `+` jumlah guests di kartu booking. |
| **Smooth scroll** | Seluruh halaman scroll halus; search bar sempat sticky saat scroll hero. |

---

## 3. Desain (Visual)

**Mood:** Mewah, sejuk, sinematik, airy. Biru langit & laut Bali.

**Palet warna:**
| Peran | Warna (perkiraan) |
|---|---|
| Background halaman | Biru langit pucat `#E9F2FA` → putih |
| Aksen utama (CTA, harga) | Biru langit `#2E9BE0` – `#1B7CBD` |
| Teks utama | Navy gelap `#13293D` |
| Teks sekunder | Biru abu `#5A7489` |
| Tombol/pill ikon | Navy pekat `#0F2233` |
| Kartu & panel | Putih dengan shadow lembut + glassmorphism (blur) |

**Komponen desain kunci:**
- **Navbar transparan**: logo kiri (nama brand), link tengah (Apartments, Where to go, Contact Us), kanan (Become a host, globe, menu ☰, avatar profil, badge favorit `345 ♡`).
- **Search bar glassmorphism**: rounded-full, background blur, pembatas tipis antar kolom, tombol cari bulat hitam.
- **Kartu properti**: rounded ~16px, gambar cover, **badge harga** kiri-atas (`$1.300/night`, pill terang), **ikon hati** kanan-atas, nama (bold), lokasi + pin, **rating bintang** (4.8).
- **Grid**: "Recommended Places to Stay" 4 kolom, rapi dengan gap.
- **Kartu booking (detail)**: panel putih mengambang, harga/malam besar, field Check in/out, stepper guests, tombol **Book Now** biru rounded-full, reviews + avatar, Rate Now.
- **Ikon amenities**: baris ikon garis tipis (Wi-Fi, Personal Bar, Private Pier, Superhost, Own Cinema, Room Service).
- **Dekorasi**: garis lingkaran tipis di hero, efek asap/awan.

---

## 4. Tipografi

| Peran | Jenis | Kandidat font |
|---|---|---|
| **Heading / judul** | Serif elegan (display) | Playfair Display, Cormorant, atau DM Serif Display |
| **Headline hero raksasa** | Sans-serif tebal + efek frosted/transparan | Clash Display / Space Grotesk / Anton (uppercase) |
| **Body & UI** | Sans-serif bersih | Inter, Poppins, atau DM Sans |
| **Label kecil / harga** | Sans-serif reguler | Inter |

Ciri: kontras tinggi antara **serif untuk judul section** ("Recommended Places to Stay", nama properti) dan **sans-serif untuk UI/body**. Headline hero pakai huruf kapital sangat besar dengan treatment transparan.

---

## 5. Animasi

| Animasi | Detail |
|---|---|
| **Hero crossfade** | Gambar + headline + thumbnail berganti dengan fade/slide halus (auto, ±4–5 dtk). |
| **Reveal teks frosted** | Huruf headline muncul dengan blur→jelas / mask reveal. |
| **Drift asap/awan** | Kabut bawah hero bergerak pelan terus-menerus. |
| **Rotasi thumbnail bulat** | Lingkaran gambar di kanan berganti mengikuti slide. |
| **Hover kartu** | Scale/translateY + shadow membesar. |
| **Popover** | Kalender & stepper muncul dengan fade + scale kecil. |
| **Smooth scroll** | Scroll halus (lenis/locomotive-style). |
| **Scroll reveal** | Kartu & section fade-up saat masuk viewport. |

**Rekomendasi tooling:** GSAP + ScrollTrigger (reveal & pin), Swiper/Embla (hero carousel), Lenis (smooth scroll), Framer Motion (popover & micro-interaction) bila React.

---

## 6. Schema Website (Struktur Halaman)

```
/                         Home
  ├─ Hero (carousel + search)
  ├─ Recommended Places to Stay (grid kartu)
  └─ Footer

/search  (atau /stays)    Hasil pencarian / listing
  ├─ Search bar (sticky)
  ├─ Filter (tipe, harga, tanggal, tamu)
  └─ Grid properti (paginated)

/stays/[slug]             Detail properti
  ├─ Breadcrumb (Home › Type › Villas › Nama)
  ├─ Galeri gambar (utama + thumbnail strip)
  ├─ Judul + Hosted by (avatar)
  ├─ About / deskripsi
  ├─ Amenities (grid ikon)
  ├─ Kartu booking (harga, tanggal, guests, Book Now)
  ├─ Reviews (rating + avatar)
  └─ Similar Places to Stay (grid)

/become-a-host            Landing jadi host
/apartments               Kategori
/where-to-go              Destinasi / panduan
/contact                  Kontak
/favorites                Wishlist (counter ♡ di navbar)
```

**Model data (ringkas):**
```
Property {
  id, slug, name, location, type,          // Villa / Condo / Suite / House
  pricePerNight, currency, rating, reviewCount,
  images[], thumbnails[],
  host { name, avatar, superhost },
  about, amenities[],                        // Wi-Fi, Personal Bar, Private Pier, ...
  coords { lat, lng }
}
Review { id, user, avatar, rating, text, date }
Booking { propertyId, checkIn, checkOut, adults, children }
```

---

## 7. Aset yang Diperlukan

**Gambar:**
- 3–5 **foto hero** Bali resolusi tinggi (pura, pantai, sawah terasering — langit cerah) — idealnya 1920×1080+.
- 8–12+ **foto properti** (villa, condo, suite) untuk grid + detail.
- **Thumbnail strip** per properti (3–6 foto interior/eksterior).
- **Avatar host & reviewer** (foto orang, bulat).
- Semua sebaiknya dikonversi ke **WebP** agar ringan.

**Ikon (SVG):**
- Amenities: Wi-Fi, bar, pier/jangkar, superhost, cinema, room service, dsb.
- UI: pin lokasi, bintang, hati, kalender, globe, panah, menu, user, +/−.
- Sumber: Lucide / Heroicons / Phosphor.

**Font:**
- 1 serif display (judul) + 1 sans-serif (UI/body) — dari Google Fonts / Fontshare.

**Efek/tekstur:**
- PNG/overlay **asap/awan** transparan untuk tepi hero (atau shader/CSS gradient).
- Opsional: tekstur grain halus.

**Data:**
- JSON daftar properti (dummy/CMS) sesuai model di atas.

**Peta (opsional):**
- Mapbox/Leaflet bila ingin tampilkan lokasi.

---

### Catatan
Dokumen ini murni **analisis visual dari video** — nama, harga, dan properti di template adalah contoh (dummy). Untuk implementasi nyata, ganti dengan nama brand, data & foto milik sendiri agar tidak meniru brand mana pun secara langsung.
