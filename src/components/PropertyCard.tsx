"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { Heart, MapPin } from "lucide-react";
import type { Property } from "@/data/properties";
import { formatIDR } from "@/lib/format";
import { useFavorites } from "@/components/favorites";
import { Rating } from "@/components/ui";

export default function PropertyCard({
  property,
  priority = false,
}: {
  property: Property;
  priority?: boolean;
}) {
  const { isFavorite, toggle } = useFavorites();
  const liked = isFavorite(property.slug);

  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="group relative rounded-card bg-card shadow-soft transition-shadow hover:shadow-lift"
    >
      <div className="relative aspect-4/3 overflow-hidden rounded-t-card">
        <Image
          src={property.cover}
          alt={property.name}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />

        <span className="absolute top-3 left-3 rounded-full bg-card/90 px-3 py-1.5 text-xs font-semibold shadow-soft backdrop-blur">
          {formatIDR(property.pricePerNight)}
          <span className="font-normal text-text-soft"> / malam</span>
        </span>

        <button
          type="button"
          onClick={() => toggle(property.slug)}
          aria-label={liked ? "Hapus dari favorit" : "Simpan ke favorit"}
          aria-pressed={liked}
          // z-10 supaya tidak tertutup overlay link judul (after:inset-0).
          className="absolute top-3 right-3 z-10 grid size-9 place-items-center rounded-full bg-card/90 shadow-soft backdrop-blur transition hover:scale-110"
        >
          <Heart
            className={`size-4 transition ${
              liked ? "fill-accent text-accent" : "text-text"
            }`}
          />
        </button>
      </div>

      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-serif text-lg leading-snug font-semibold">
            <Link href={`/stays/${property.slug}`} className="after:absolute after:inset-0">
              {property.name}
            </Link>
          </h3>
          <Rating value={property.rating} className="mt-0.5 shrink-0" />
        </div>

        <p className="mt-1.5 flex items-center gap-1 text-sm text-text-soft">
          <MapPin className="size-3.5 shrink-0" />
          {property.location}
        </p>
      </div>
    </motion.article>
  );
}
