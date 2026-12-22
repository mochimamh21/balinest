import Link from "next/link";
import type { Metadata } from "next";
import SearchBar from "@/components/SearchBar";
import PropertyGrid from "@/components/PropertyGrid";
import { properties, type Property } from "@/data/properties";

export const metadata: Metadata = {
  title: "Semua Penginapan",
  description: "Jelajahi villa, rumah, suite, dan condo pilihan di Bali.",
};

// Halaman ini sepenuhnya bergantung pada query string, jadi tidak diprerender.
export const instant = false;

const TYPES: Property["type"][] = ["Villa", "House", "Suite", "Condo"];

function first(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

export default async function StaysPage({
  searchParams,
}: PageProps<"/stays">) {
  const sp = await searchParams;
  const destination = first(sp.destination);
  const type = first(sp.type);

  const list = properties.filter(
    (p) =>
      (!destination || p.location === destination) &&
      (!type || p.type === type),
  );

  // Pertahankan destinasi saat mengganti chip tipe.
  const chipHref = (nextType?: string) => {
    const params = new URLSearchParams();
    if (destination) params.set("destination", destination);
    if (nextType) params.set("type", nextType);
    const qs = params.toString();
    return qs ? `/stays?${qs}` : "/stays";
  };

  return (
    <div className="mx-auto max-w-7xl px-5 pt-28 pb-10 lg:px-8">
      <SearchBar sticky />

      <header className="mt-12 mb-8">
        <h1 className="font-serif text-3xl font-semibold sm:text-4xl">
          {destination ?? "Penginapan di Bali"}
        </h1>
        <p className="mt-2 text-text-soft">
          {list.length} penginapan tersedia
          {type ? ` · tipe ${type}` : ""}
        </p>
      </header>

      <div className="mb-10 flex flex-wrap gap-2">
        <Link
          href={chipHref()}
          className={`rounded-full border px-4 py-2 text-sm transition ${
            type
              ? "border-line hover:bg-ink hover:text-white"
              : "border-ink bg-ink text-white"
          }`}
        >
          Semua tipe
        </Link>
        {TYPES.map((t) => (
          <Link
            key={t}
            href={chipHref(t)}
            className={`rounded-full border px-4 py-2 text-sm transition ${
              type === t
                ? "border-ink bg-ink text-white"
                : "border-line hover:bg-ink hover:text-white"
            }`}
          >
            {t}
          </Link>
        ))}
        {destination && (
          <Link
            href={type ? `/stays?type=${encodeURIComponent(type)}` : "/stays"}
            className="rounded-full border border-accent px-4 py-2 text-sm text-accent-dk transition hover:bg-accent hover:text-white"
          >
            Hapus filter {destination} ✕
          </Link>
        )}
      </div>

      <PropertyGrid properties={list} />
    </div>
  );
}
