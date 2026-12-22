"use client";

import { useState } from "react";
import { DayPicker } from "react-day-picker";
import { Check, Star } from "lucide-react";
import type { Property } from "@/data/properties";
import { formatDate, formatIDR, nightsBetween } from "@/lib/format";
import { Avatar, Popover, Rating, Stepper } from "@/components/ui";

function DateField({
  label,
  value,
  onSelect,
  notBefore,
  defaultMonth,
}: {
  label: string;
  value?: Date;
  onSelect: (date?: Date) => void;
  notBefore?: Date;
  defaultMonth?: Date;
}) {
  return (
    <Popover
      triggerClassName="rounded-xl border border-line px-4 py-3 text-left transition hover:border-ink"
      trigger={
        <>
          <span className="block text-[11px] font-semibold tracking-wider text-text-soft uppercase">
            {label}
          </span>
          <span
            className={`mt-0.5 block text-sm ${value ? "text-text" : "text-text-soft"}`}
          >
            {formatDate(value) || "Pilih tanggal"}
          </span>
        </>
      }
    >
      {(close) => (
        <DayPicker
          animate
          mode="single"
          selected={value}
          defaultMonth={defaultMonth}
          // Hari ini dihitung saat popover dibuka, bukan saat prerender.
          disabled={{ before: notBefore ?? new Date() }}
          onSelect={(date) => {
            onSelect(date);
            close();
          }}
        />
      )}
    </Popover>
  );
}

export default function BookingCard({ property }: { property: Property }) {
  const [checkIn, setCheckIn] = useState<Date>();
  const [checkOut, setCheckOut] = useState<Date>();
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [booked, setBooked] = useState(false);

  const nights = nightsBetween(checkIn, checkOut);
  const total = property.pricePerNight * nights;
  const ready = Boolean(checkIn && checkOut);

  return (
    <aside // self-start wajib: tanpa itu grid item meregang penuh dan sticky tak berefek.
      className="rounded-card border border-line bg-card p-6 shadow-soft lg:sticky lg:top-28 lg:self-start">
      <p className="font-serif text-3xl font-semibold">
        {formatIDR(property.pricePerNight)}
        <span className="font-sans text-base font-normal text-text-soft">
          {" "}
          / malam
        </span>
      </p>

      <Rating
        value={property.rating}
        count={property.reviewCount}
        className="mt-2"
      />

      <div className="mt-5 grid grid-cols-2 gap-3">
        <DateField
          label="Check in"
          value={checkIn}
          onSelect={(date) => {
            setCheckIn(date);
            setBooked(false);
            if (date && checkOut && checkOut <= date) setCheckOut(undefined);
          }}
        />
        <DateField
          label="Check out"
          value={checkOut}
          defaultMonth={checkIn}
          notBefore={
            checkIn ? new Date(checkIn.getTime() + 86_400_000) : undefined
          }
          onSelect={(date) => {
            setCheckOut(date);
            setBooked(false);
          }}
        />
      </div>

      <div className="mt-4 space-y-3 rounded-xl border border-line px-4 py-3">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-medium">Dewasa</p>
            <p className="text-xs text-text-soft">Usia 13+</p>
          </div>
          <Stepper label="dewasa" value={adults} onChange={setAdults} min={1} />
        </div>
        <div className="flex items-center justify-between gap-4 border-t border-line pt-3">
          <div>
            <p className="text-sm font-medium">Anak</p>
            <p className="text-xs text-text-soft">Usia 2–12</p>
          </div>
          <Stepper label="anak" value={children} onChange={setChildren} />
        </div>
      </div>

      {ready && (
        <dl className="mt-5 space-y-2 border-t border-line pt-4 text-sm">
          <div className="flex justify-between">
            <dt className="text-text-soft">
              {formatIDR(property.pricePerNight)} × {nights} malam
            </dt>
            <dd>{formatIDR(total)}</dd>
          </div>
          <div className="flex justify-between font-semibold">
            <dt>Total</dt>
            <dd>{formatIDR(total)}</dd>
          </div>
        </dl>
      )}

      <button
        type="button"
        disabled={!ready}
        onClick={() => setBooked(true)}
        className="mt-5 w-full rounded-full bg-accent px-6 py-3.5 font-semibold text-white transition hover:bg-accent-dk disabled:cursor-not-allowed disabled:opacity-45"
      >
        {ready ? "Pesan Sekarang" : "Pilih tanggal dulu"}
      </button>

      {booked && (
        <p className="mt-4 flex items-start gap-2 rounded-xl bg-accent/10 p-3 text-sm text-accent-dk">
          <Check className="mt-0.5 size-4 shrink-0" />
          {/* shortcut: belum ada backend, konfirmasi hanya tampil di layar. */}
          Permintaan untuk {adults + children} tamu, {nights} malam, tercatat.
          Demo — belum ada pembayaran.
        </p>
      )}

      <div className="mt-6 flex items-center gap-3 border-t border-line pt-5">
        <Avatar name={property.host.name} size={44} />
        <div className="min-w-0">
          <p className="truncate text-sm font-medium">{property.host.name}</p>
          <p className="text-xs text-text-soft">
            {property.host.superhost ? "Superhost" : "Tuan rumah"} ·{" "}
            {property.reviewCount} ulasan
          </p>
        </div>
        <button
          type="button"
          className="ml-auto inline-flex shrink-0 items-center gap-1 text-sm text-accent-dk transition hover:underline"
        >
          <Star className="size-4" />
          Beri Nilai
        </button>
      </div>
    </aside>
  );
}
