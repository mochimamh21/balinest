import type { Property } from "@/data/properties";
import PropertyCard from "@/components/PropertyCard";
import { Reveal } from "@/components/ui";

export default function PropertyGrid({
  properties,
  emptyNote = "Tidak ada penginapan yang cocok. Coba longgarkan filternya.",
}: {
  properties: Property[];
  emptyNote?: string;
}) {
  if (properties.length === 0) {
    return (
      <p className="rounded-card border border-line bg-card p-10 text-center text-text-soft">
        {emptyNote}
      </p>
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {properties.map((p, i) => (
        <Reveal key={p.id} delay={(i % 4) * 0.07}>
          <PropertyCard property={p} priority={i < 4} />
        </Reveal>
      ))}
    </div>
  );
}
