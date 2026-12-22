"use client";

import Link from "next/link";
import { properties } from "@/data/properties";
import { useFavorites } from "@/components/favorites";
import PropertyGrid from "@/components/PropertyGrid";

export default function FavoritesPage() {
  const { favorites } = useFavorites();
  const saved = properties.filter((p) => favorites.has(p.slug));

  return (
    <div className="mx-auto max-w-7xl px-5 pt-32 pb-10 lg:px-8">
      <header className="mb-10">
        <h1 className="font-serif text-3xl font-semibold sm:text-4xl">
          Favorit Saya
        </h1>
        <p className="mt-2 text-text-soft">
          {saved.length} penginapan tersimpan. Daftar ini belum permanen — akan
          hilang saat halaman dimuat ulang.
        </p>
      </header>

      {saved.length === 0 ? (
        <div className="rounded-card border border-line bg-card p-12 text-center">
          <p className="text-text-soft">
            Belum ada yang disimpan. Tekan ikon hati di kartu penginapan.
          </p>
          <Link
            href="/stays"
            className="mt-5 inline-block rounded-full bg-ink px-6 py-3 text-sm font-medium text-white transition hover:bg-accent"
          >
            Jelajahi Penginapan
          </Link>
        </div>
      ) : (
        <PropertyGrid properties={saved} />
      )}
    </div>
  );
}
