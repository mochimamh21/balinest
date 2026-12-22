import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { Reveal } from "@/components/ui";

export const metadata: Metadata = {
  title: "Kontak",
  description: "Hubungi tim BaliNest.",
};

const CHANNELS = [
  {
    icon: Mail,
    label: "Email",
    value: "halo@balinest.example",
    href: "mailto:halo@balinest.example",
  },
  {
    icon: Phone,
    label: "Telepon",
    value: "+62 361 000 0000",
    href: "tel:+623610000000",
  },
  {
    icon: MapPin,
    label: "Kantor",
    value: "Jalan Raya Ubud, Gianyar, Bali",
  },
  {
    icon: Clock,
    label: "Jam layanan",
    value: "Setiap hari, 08.00–20.00 WITA",
  },
];

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-7xl px-5 pt-32 pb-10 lg:px-8">
      <header className="max-w-2xl">
        <p className="text-sm font-semibold tracking-wider text-accent uppercase">
          Kontak
        </p>
        <h1 className="mt-2 font-serif text-3xl font-semibold sm:text-4xl">
          Ada yang Ingin Ditanyakan?
        </h1>
        <p className="mt-3 text-text-soft">
          Tim kami menjawab dalam satu hari kerja. Untuk pemesanan yang sedang
          berjalan, sebutkan nama penginapan dan tanggalnya.
        </p>
      </header>

      <ul className="mt-12 grid gap-5 sm:grid-cols-2">
        {CHANNELS.map((c, i) => (
          <Reveal key={c.label} delay={(i % 2) * 0.08}>
            <li className="flex h-full items-start gap-4 rounded-card border border-line bg-card p-6">
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-accent/12">
                <c.icon className="size-5 text-accent-dk" />
              </span>
              <div className="min-w-0">
                <p className="text-sm text-text-soft">{c.label}</p>
                {c.href ? (
                  <a
                    href={c.href}
                    className="font-medium break-words transition hover:text-accent"
                  >
                    {c.value}
                  </a>
                ) : (
                  <p className="font-medium">{c.value}</p>
                )}
              </div>
            </li>
          </Reveal>
        ))}
      </ul>

      <p className="mt-12 text-sm text-text-soft">
        Catatan: ini proyek latihan — alamat dan nomor di atas fiktif.
      </p>
    </div>
  );
}
