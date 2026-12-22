"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import SearchBar from "@/components/SearchBar";
import PropertyGrid from "@/components/PropertyGrid";
import { properties, type Property } from "@/data/properties";

const TYPES: Property["type"][] = ["Villa", "House", "Suite", "Condo"];

/**
 * Filter dibaca di sisi klien, bukan dari searchParams server, supaya halaman
 * ini tetap bisa ikut `output: "export"`.
 */
export default function StaysBrowser() {
  const params = useSearchParams();
  const destination = params.get("destination") ?? undefined;
  const type = params.get("type") ?? undefined;

  const list = properties.filter(
    (p) =>
      (!destination || p.location === destination) && (!type || p.type === type),
  );

  // Pertahankan destinasi saat mengganti chip tipe.
  const chipHref = (nextType?: string) => {
    const next = new URLSearchParams();
    if (destination) next.set("destination", destination);
    if (nextType) next.set("type", nextType);
    const qs = next.toString();
    return qs ? `/stays?${qs}` : "/stays";
  };

  return (
    <>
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
    </>
  );
}
