import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  Anchor,
  Award,
  Car,
  ChevronRight,
  ConciergeBell,
  Film,
  MapPin,
  Martini,
  Star,
  Waves,
  Wifi,
  type LucideIcon,
} from "lucide-react";
import {
  amenityLabels,
  getProperty,
  properties,
  type Amenity,
} from "@/data/properties";
import Gallery from "@/components/Gallery";
import BookingCard from "@/components/BookingCard";
import PropertyGrid from "@/components/PropertyGrid";
import { Avatar, Rating, Reveal } from "@/components/ui";

const AMENITY_ICONS: Record<Amenity, LucideIcon> = {
  wifi: Wifi,
  bar: Martini,
  pier: Anchor,
  superhost: Award,
  cinema: Film,
  roomService: ConciergeBell,
  pool: Waves,
  parking: Car,
};

// Slug di luar generateStaticParams selalu 404, jadi navigasinya tak perlu instan.
export const instant = false;

export function generateStaticParams() {
  return properties.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/stays/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const property = getProperty(slug);
  if (!property) return { title: "Penginapan tidak ditemukan" };
  return {
    title: `${property.name}, ${property.location}`,
    description: property.about.slice(0, 160),
  };
}

export default async function StayDetailPage({
  params,
}: PageProps<"/stays/[slug]">) {
  const { slug } = await params;
  const property = getProperty(slug);
  if (!property) notFound();

  const similar = properties
    .filter((p) => p.slug !== property.slug && p.type === property.type)
    .slice(0, 4);

  return (
    <div className="mx-auto max-w-7xl px-5 pt-28 pb-10 lg:px-8">
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-text-soft">
        <ol className="flex flex-wrap items-center gap-1.5">
          <li>
            <Link href="/" className="transition hover:text-accent">
              Beranda
            </Link>
          </li>
          <ChevronRight className="size-3.5" aria-hidden />
          <li>
            <Link
              href={`/stays?type=${property.type}`}
              className="transition hover:text-accent"
            >
              {property.type}
            </Link>
          </li>
          <ChevronRight className="size-3.5" aria-hidden />
          <li aria-current="page" className="text-text">
            {property.name}
          </li>
        </ol>
      </nav>

      <div className="grid gap-10 lg:grid-cols-[1.9fr_1fr]">
        <div>
          <Gallery images={property.images} alt={property.name} />

          <header className="mt-8">
            <h1 className="font-serif text-3xl font-semibold sm:text-4xl">
              {property.name}
            </h1>
            <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-text-soft">
              <span className="flex items-center gap-1.5">
                <MapPin className="size-4" />
                {property.location}
              </span>
              <Rating value={property.rating} count={property.reviewCount} />
              {property.host.superhost && (
                <span className="flex items-center gap-1.5 text-accent-dk">
                  <Award className="size-4" />
                  Superhost
                </span>
              )}
            </div>
          </header>

          <div className="mt-6 flex items-center gap-3 border-y border-line py-5">
            <Avatar name={property.host.name} size={48} />
            <div>
              <p className="text-sm text-text-soft">Dikelola oleh</p>
              <p className="font-medium">{property.host.name}</p>
            </div>
          </div>

          <section className="mt-8">
            <h2 className="font-serif text-2xl font-semibold">
              Tentang tempat ini
            </h2>
            <p className="mt-3 leading-relaxed text-text-soft">
              {property.about}
            </p>
          </section>

          <section className="mt-10">
            <h2 className="font-serif text-2xl font-semibold">Fasilitas</h2>
            <ul className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3">
              {property.amenities.map((a) => {
                const Icon = AMENITY_ICONS[a];
                return (
                  <li key={a} className="flex items-center gap-3 text-sm">
                    <span className="grid size-10 shrink-0 place-items-center rounded-full border border-line">
                      <Icon className="size-4 text-accent" />
                    </span>
                    {amenityLabels[a]}
                  </li>
                );
              })}
            </ul>
          </section>

          <section className="mt-10">
            <h2 className="font-serif text-2xl font-semibold">
              Ulasan ({property.reviewCount})
            </h2>
            <ul className="mt-5 space-y-4">
              {property.reviews.map((r) => (
                <li
                  key={r.id}
                  className="rounded-card border border-line bg-card p-5"
                >
                  <div className="flex items-center gap-3">
                    <Avatar name={r.user} />
                    <div>
                      <p className="text-sm font-medium">{r.user}</p>
                      <p className="text-xs text-text-soft">{r.date}</p>
                    </div>
                    <span className="ml-auto flex items-center gap-1 text-sm">
                      <Star className="size-4 fill-accent text-accent" />
                      {r.rating}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-text-soft">
                    {r.text}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <BookingCard property={property} />
      </div>

      {similar.length > 0 && (
        <section className="mt-20">
          <Reveal>
            <h2 className="mb-8 font-serif text-3xl font-semibold">
              Penginapan Serupa
            </h2>
          </Reveal>
          <PropertyGrid properties={similar} />
        </section>
      )}
    </div>
  );
}
