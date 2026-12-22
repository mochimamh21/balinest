import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Hero from "@/components/Hero";
import PropertyGrid from "@/components/PropertyGrid";
import { properties } from "@/data/properties";
import { Reveal } from "@/components/ui";

export default function Home() {
  return (
    <>
      <Hero />

      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <Reveal>
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold tracking-wider text-accent uppercase">
                Pilihan kami
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold sm:text-4xl">
                Penginapan yang Kami Rekomendasikan
              </h2>
            </div>

            <Link
              href="/stays"
              className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm transition hover:bg-ink hover:text-white"
            >
              Lihat Semua
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </Reveal>

        <PropertyGrid properties={properties.slice(0, 8)} />
      </section>
    </>
  );
}
