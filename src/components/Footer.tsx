import Link from "next/link";

const COLUMNS = [
  {
    title: "Jelajah",
    links: [
      { href: "/stays", label: "Semua Penginapan" },
      { href: "/where-to-go", label: "Ke Mana di Bali" },
      { href: "/favorites", label: "Favorit Saya" },
    ],
  },
  {
    title: "Tuan Rumah",
    links: [
      { href: "/become-a-host", label: "Jadi Tuan Rumah" },
      { href: "/contact", label: "Pusat Bantuan" },
    ],
  },
  {
    title: "Perusahaan",
    links: [
      { href: "/contact", label: "Kontak" },
      { href: "/contact", label: "Kebijakan Privasi" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-line bg-bg-soft">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <p className="font-serif text-2xl font-bold">
            Bali<span className="text-accent">Nest</span>
          </p>
          <p className="mt-3 max-w-xs text-sm text-text-soft">
            Penginapan pilihan di Bali, dikurasi bersama tuan rumah setempat.
          </p>
        </div>

        {COLUMNS.map((col) => (
          <div key={col.title}>
            <h2 className="text-sm font-semibold">{col.title}</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-text-soft">
              {col.links.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="transition hover:text-accent">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-line">
        <p className="mx-auto max-w-7xl px-5 py-5 text-xs text-text-soft lg:px-8">
          © BaliNest — proyek latihan. Data properti fiktif.
        </p>
      </div>
    </footer>
  );
}
