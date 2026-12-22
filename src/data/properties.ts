export type Amenity =
  | "wifi"
  | "bar"
  | "pier"
  | "superhost"
  | "cinema"
  | "roomService"
  | "pool"
  | "parking";

export const amenityLabels: Record<Amenity, string> = {
  wifi: "Wi-Fi Cepat",
  bar: "Private Bar",
  pier: "Akses Pantai",
  superhost: "Superhost",
  cinema: "Home Cinema",
  roomService: "Room Service",
  pool: "Kolam Privat",
  parking: "Parkir Gratis",
};

export interface Review {
  id: string;
  user: string;
  rating: number;
  text: string;
  date: string;
}

export interface Property {
  id: string;
  slug: string;
  name: string;
  type: "Villa" | "Condo" | "Suite" | "House";
  location: string;
  pricePerNight: number; // IDR
  rating: number;
  reviewCount: number;
  cover: string;
  images: string[];
  host: { name: string; superhost: boolean };
  about: string;
  amenities: Amenity[];
  reviews: Review[];
}

/**
 * shortcut: hanya 3 foto tersedia, dipakai bergilir untuk semua properti.
 * Ganti dengan foto asli per properti sebelum dipakai sungguhan.
 */
const PHOTOS = [
  "/images/hero/Tanah-Lot-Bali.jpg",
  "/images/hero/kuta.jpg",
  "/images/hero/GWK.jpg",
] as const;

const photo = (i: number) => PHOTOS[i % PHOTOS.length];
const gallery = (i: number) => [photo(i), photo(i + 1), photo(i + 2)];

export const heroSlides = [
  {
    image: PHOTOS[0],
    headline: "EXPLORE BALI",
    title: "Places to go",
    blurb:
      "Jelajahi pura di tepi samudra, sawah terasering, dan senja yang tak pernah sama dua kali.",
  },
  {
    image: PHOTOS[1],
    headline: "FIND PLACE TO STAY",
    title: "Tempat menginap",
    blurb:
      "Dari villa tepi tebing sampai rumah kayu di tengah sawah — semua dikurasi tangan.",
  },
  {
    image: PHOTOS[2],
    headline: "WELCOME TO BALI",
    title: "Selamat datang",
    blurb:
      "BaliNest menautkan kamu dengan tuan rumah lokal yang tahu pulau ini luar dalam.",
  },
] as const;

export const properties: Property[] = [
  {
    id: "1",
    slug: "ubud-teak-rice-villa",
    name: "Teak Rice Villa",
    type: "Villa",
    location: "Ubud, Bali",
    pricePerNight: 3_250_000,
    rating: 4.9,
    reviewCount: 128,
    cover: photo(0),
    images: gallery(0),
    host: { name: "Wayan Sukarta", superhost: true },
    about:
      "Villa kayu jati dua kamar yang menghadap langsung ke sawah terasering Tegallalang. Bangun pagi dengan kabut tipis di atas padi, kopi diseduh di teras, dan kolam privat yang menyatu dengan garis sawah.",
    amenities: ["wifi", "pool", "roomService", "superhost", "parking"],
    reviews: [
      {
        id: "r1",
        user: "Arini Pradipta",
        rating: 5,
        text: "Pemandangan sawahnya tidak dilebih-lebihkan. Tuan rumah menyiapkan sarapan tanpa diminta.",
        date: "Nov 2026",
      },
      {
        id: "r2",
        user: "Daniel Hartono",
        rating: 5,
        text: "Kolamnya bersih, kamarnya sejuk tanpa AC. Akan balik lagi tahun depan.",
        date: "Okt 2026",
      },
    ],
  },
  {
    id: "2",
    slug: "uluwatu-cliff-suite",
    name: "Cliff Edge Suite",
    type: "Suite",
    location: "Uluwatu, Bali",
    pricePerNight: 6_800_000,
    rating: 4.8,
    reviewCount: 94,
    cover: photo(1),
    images: gallery(1),
    host: { name: "Komang Ayu", superhost: true },
    about:
      "Suite di bibir tebing Uluwatu dengan jendela kaca penuh menghadap Samudra Hindia. Jarak sepuluh menit ke Pura Luhur Uluwatu dan pantai Padang Padang.",
    amenities: ["wifi", "bar", "pier", "superhost", "cinema"],
    reviews: [
      {
        id: "r3",
        user: "Siti Rahmawati",
        rating: 5,
        text: "Sunset dari balkon sendiri. Tidak perlu berebut tempat di beach club.",
        date: "Des 2026",
      },
    ],
  },
  {
    id: "3",
    slug: "canggu-surf-house",
    name: "Surf Break House",
    type: "House",
    location: "Canggu, Bali",
    pricePerNight: 2_400_000,
    rating: 4.7,
    reviewCount: 211,
    cover: photo(2),
    images: gallery(2),
    host: { name: "Gede Mahendra", superhost: false },
    about:
      "Rumah tiga kamar lima menit jalan kaki dari Echo Beach. Ada rak papan selancar, dapur terbuka, dan taman belakang untuk menjemur wetsuit.",
    amenities: ["wifi", "pool", "parking", "bar"],
    reviews: [
      {
        id: "r4",
        user: "Bagus Firmansyah",
        rating: 5,
        text: "Lokasi juara buat surfing pagi. Warung dan kafe tinggal menyeberang.",
        date: "Sep 2026",
      },
      {
        id: "r5",
        user: "Laras Wulandari",
        rating: 4,
        text: "Nyaman dan luas. Sedikit berisik di akhir pekan, tapi memang itu Canggu.",
        date: "Agu 2026",
      },
    ],
  },
  {
    id: "4",
    slug: "seminyak-palm-condo",
    name: "Palm Court Condo",
    type: "Condo",
    location: "Seminyak, Bali",
    pricePerNight: 1_950_000,
    rating: 4.6,
    reviewCount: 143,
    cover: photo(3),
    images: gallery(3),
    host: { name: "Ni Luh Sari", superhost: false },
    about:
      "Unit satu kamar di kompleks tenang dengan kolam bersama yang dinaungi pohon kelapa. Sepuluh menit ke Pantai Seminyak dan deretan restoran Jalan Kayu Aya.",
    amenities: ["wifi", "pool", "parking"],
    reviews: [
      {
        id: "r6",
        user: "Rizky Kurniawan",
        rating: 5,
        text: "Harga masuk akal untuk Seminyak. Check-in cepat, tidak ribet.",
        date: "Nov 2026",
      },
    ],
  },
  {
    id: "5",
    slug: "jimbaran-bay-villa",
    name: "Bay Lantern Villa",
    type: "Villa",
    location: "Jimbaran, Bali",
    pricePerNight: 5_100_000,
    rating: 4.9,
    reviewCount: 76,
    cover: photo(4),
    images: gallery(4),
    host: { name: "Putu Ardana", superhost: true },
    about:
      "Villa empat kamar menghadap Teluk Jimbaran, lengkap dengan jalur pribadi menuju pasir. Makan malam seafood di tepi pantai bisa diantar ke paviliun.",
    amenities: ["wifi", "pool", "pier", "roomService", "superhost", "bar"],
    reviews: [
      {
        id: "r7",
        user: "Maya Anggraini",
        rating: 5,
        text: "Pas untuk keluarga besar. Staf membantu atur transportasi tiap hari.",
        date: "Okt 2026",
      },
      {
        id: "r8",
        user: "Fajar Nugroho",
        rating: 5,
        text: "Akses pantai pribadi membuat perbedaan besar. Sepi dan bersih.",
        date: "Sep 2026",
      },
    ],
  },
  {
    id: "6",
    slug: "sanur-garden-house",
    name: "Garden Gate House",
    type: "House",
    location: "Sanur, Bali",
    pricePerNight: 1_600_000,
    rating: 4.5,
    reviewCount: 182,
    cover: photo(5),
    images: gallery(5),
    host: { name: "Ketut Darma", superhost: false },
    about:
      "Rumah dua kamar bergaya Bali lama dengan taman tropis dan kursi rotan di beranda. Dekat jalur sepeda tepi pantai Sanur yang tenang.",
    amenities: ["wifi", "parking", "roomService"],
    reviews: [
      {
        id: "r9",
        user: "Dewi Lestari",
        rating: 4,
        text: "Tenang dan asri. Cocok buat kerja remote karena internetnya stabil.",
        date: "Agu 2026",
      },
    ],
  },
  {
    id: "7",
    slug: "nusa-dua-ocean-suite",
    name: "Ocean Grid Suite",
    type: "Suite",
    location: "Nusa Dua, Bali",
    pricePerNight: 4_300_000,
    rating: 4.8,
    reviewCount: 101,
    cover: photo(6),
    images: gallery(6),
    host: { name: "Ida Bagus Raka", superhost: true },
    about:
      "Suite lantai atas dengan balkon memanjang menghadap laut tenang Nusa Dua. Dilengkapi home cinema dan dapur kecil untuk menginap lama.",
    amenities: ["wifi", "cinema", "pool", "superhost", "roomService"],
    reviews: [
      {
        id: "r10",
        user: "Yoga Prasetyo",
        rating: 5,
        text: "Lautnya tenang, aman untuk anak-anak berenang. Suitenya luas.",
        date: "Des 2026",
      },
    ],
  },
  {
    id: "8",
    slug: "pererenan-rice-condo",
    name: "Rice Line Condo",
    type: "Condo",
    location: "Pererenan, Bali",
    pricePerNight: 2_100_000,
    rating: 4.6,
    reviewCount: 88,
    cover: photo(7),
    images: gallery(7),
    host: { name: "Made Wirawan", superhost: false },
    about:
      "Unit studio modern dengan jendela besar menghadap sawah yang belum tersentuh pembangunan. Sepeda motor termasuk dalam harga sewa mingguan.",
    amenities: ["wifi", "pool", "parking"],
    reviews: [
      {
        id: "r11",
        user: "Intan Permata",
        rating: 5,
        text: "Sunrise dari jendela kamar tiap pagi. Sepeda motornya sangat membantu.",
        date: "Nov 2026",
      },
    ],
  },
  {
    id: "9",
    slug: "amed-dive-villa",
    name: "Black Sand Dive Villa",
    type: "Villa",
    location: "Amed, Bali",
    pricePerNight: 1_250_000,
    rating: 4.7,
    reviewCount: 64,
    cover: photo(8),
    images: gallery(8),
    host: { name: "Nyoman Gita", superhost: true },
    about:
      "Villa sederhana di pesisir pasir hitam Amed, dua menit dari titik snorkeling. Peralatan selam tersedia dan tuan rumah seorang pemandu bersertifikat.",
    amenities: ["wifi", "pier", "superhost", "parking"],
    reviews: [
      {
        id: "r12",
        user: "Hendra Saputra",
        rating: 5,
        text: "Spot snorkeling tepat di depan villa. Tuan rumah mengantar ke titik terbaik.",
        date: "Jul 2026",
      },
      {
        id: "r13",
        user: "Clara Wijaya",
        rating: 4,
        text: "Sederhana tapi bersih. Nilai terbaik di daftar ini.",
        date: "Jun 2026",
      },
    ],
  },
  {
    id: "10",
    slug: "sidemen-valley-house",
    name: "Valley Mist House",
    type: "House",
    location: "Sidemen, Bali",
    pricePerNight: 1_850_000,
    rating: 4.9,
    reviewCount: 57,
    cover: photo(9),
    images: gallery(9),
    host: { name: "Kadek Suryani", superhost: true },
    about:
      "Rumah kayu di lembah Sidemen dengan latar Gunung Agung. Jauh dari keramaian, dekat dengan jalur trekking dan penenun songket setempat.",
    amenities: ["wifi", "superhost", "parking", "roomService"],
    reviews: [
      {
        id: "r14",
        user: "Tari Melati",
        rating: 5,
        text: "Paling tenang dari semua tempat yang pernah saya sewa di Bali.",
        date: "Okt 2026",
      },
    ],
  },
];

export function getProperty(slug: string): Property | undefined {
  return properties.find((p) => p.slug === slug);
}
