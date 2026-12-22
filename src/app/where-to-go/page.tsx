import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, MapPin } from "lucide-react";
import { properties } from "@/data/properties";
import { Reveal } from "@/components/ui";

export const metadata: Metadata = {
  title: "Ke Mana di Bali",
  description: "Daerah-daerah di Bali dan penginapan yang tersedia di sana.",
};

const BLURBS: Record<string, string> = {
  "Ubud, Bali": "Sawah terasering, hutan monyet, dan studio yoga.",
  "Uluwatu, Bali": "Tebing karang, pura di ujung pulau, ombak kelas dunia.",
  "Canggu, Bali": "Kafe, papan selancar, dan matahari terbenam di Echo Beach.",
  "Seminyak, Bali": "Restoran, butik, dan pantai yang ramai tapi rapi.",
  "Jimbaran, Bali": "Teluk tenang dan seafood bakar di tepi pasir.",
  "Sanur, Bali": "Jalur sepeda tepi pantai dan laut yang teduh.",
  "Nusa Dua, Bali": "Laut dangkal yang aman, cocok untuk keluarga.",
  "Pererenan, Bali": "Tetangga Canggu yang masih lapang dan bersawah.",
  "Amed, Bali": "Pasir hitam, titik snorkeling, dan Gunung Agung di latar.",
  "Sidemen, Bali": "Lembah hijau, penenun songket, jauh dari keramaian.",
};

export default function WhereToGoPage() {
  const areas = [...new Set(properties.map((p) => p.location))].sort();

  return (
    <div className="mx-auto max-w-7xl px-5 pt-32 pb-10 lg:px-8">
      <header className="mb-12 max-w-2xl">
        <p className="text-sm font-semibold tracking-wider text-accent uppercase">
          Panduan daerah
        </p>
        <h1 className="mt-2 font-serif text-3xl font-semibold sm:text-4xl">
          Ke Mana di Bali
        </h1>
        <p className="mt-3 text-text-soft">
          Setiap daerah punya watak sendiri. Pilih satu untuk melihat
          penginapan yang tersedia di sana.
        </p>
      </header>

      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {areas.map((area, i) => {
          const count = properties.filter((p) => p.location === area).length;
          return (
            <Reveal key={area} delay={(i % 3) * 0.07}>
              <li className="h-full">
                <Link
                  href={`/stays?destination=${encodeURIComponent(area)}`}
                  className="group flex h-full flex-col rounded-card border border-line bg-card p-6 transition hover:-translate-y-1 hover:shadow-lift"
                >
                  <span className="flex items-center gap-1.5 text-sm text-accent">
                    <MapPin className="size-4" />
                    {count} penginapan
                  </span>
                  <h2 className="mt-2 font-serif text-xl font-semibold">
                    {area.replace(", Bali", "")}
                  </h2>
                  <p className="mt-2 flex-1 text-sm text-text-soft">
                    {BLURBS[area] ?? "Daerah pilihan di Bali."}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium transition group-hover:gap-2.5">
                    Lihat penginapan
                    <ArrowRight className="size-4" />
                  </span>
                </Link>
              </li>
            </Reveal>
          );
        })}
      </ul>
    </div>
  );
}
