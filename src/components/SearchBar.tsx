"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { DayPicker } from "react-day-picker";
import { ArrowRight, MapPin } from "lucide-react";
import { properties } from "@/data/properties";
import { formatDate } from "@/lib/format";
import { Popover, Stepper } from "@/components/ui";

const DESTINATIONS = [
  "Semua Bali",
  ...[...new Set(properties.map((p) => p.location))].sort(),
];

function Field({
  label,
  value,
  placeholder,
}: {
  label: string;
  value?: string;
  placeholder: string;
}) {
  return (
    <span className="block px-5 py-3">
      <span className="block text-[11px] font-semibold uppercase tracking-wider text-text-soft">
        {label}
      </span>
      <span
        className={`mt-0.5 block truncate text-sm ${
          value ? "text-text" : "text-text-soft"
        }`}
      >
        {value || placeholder}
      </span>
    </span>
  );
}

export default function SearchBar({ sticky = false }: { sticky?: boolean }) {
  const router = useRouter();
  const [destination, setDestination] = useState<string>();
  const [checkIn, setCheckIn] = useState<Date>();
  const [checkOut, setCheckOut] = useState<Date>();
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);

  const guests = adults + children;

  function submit() {
    const params = new URLSearchParams();
    if (destination && destination !== "Semua Bali") {
      params.set("destination", destination);
    }
    if (checkIn) params.set("checkIn", checkIn.toISOString().slice(0, 10));
    if (checkOut) params.set("checkOut", checkOut.toISOString().slice(0, 10));
    params.set("adults", String(adults));
    if (children) params.set("children", String(children));
    router.push(`/stays?${params}`);
  }

  return (
    <div
      className={`glass rounded-3xl border border-white/40 shadow-soft lg:rounded-full ${
        sticky ? "sticky top-22 z-40" : ""
      }`}
    >
      <div className="flex flex-col divide-y divide-line lg:flex-row lg:items-center lg:divide-x lg:divide-y-0">
        {/* Destinasi */}
        <Popover
          triggerClassName="lg:w-64"
          panelClassName="w-64"
          trigger={
            <Field
              label="Destinasi"
              value={destination}
              placeholder="Pilih destinasi"
            />
          }
        >
          {(close) => (
            <ul className="max-h-72 overflow-auto">
              {DESTINATIONS.map((d) => (
                <li key={d}>
                  <button
                    type="button"
                    onClick={() => {
                      setDestination(d);
                      close();
                    }}
                    className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm transition hover:bg-bg"
                  >
                    <MapPin className="size-3.5 shrink-0 text-accent" />
                    {d}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </Popover>

        {/* Check in */}
        <Popover
          triggerClassName="lg:w-44"
          trigger={
            <Field
              label="Check in"
              value={formatDate(checkIn)}
              placeholder="Pilih tanggal"
            />
          }
        >
          {(close) => (
            <DayPicker
              animate
              mode="single"
              selected={checkIn}
              disabled={{ before: new Date() }}
              onSelect={(date) => {
                setCheckIn(date);
                if (date && checkOut && checkOut <= date) setCheckOut(undefined);
                close();
              }}
            />
          )}
        </Popover>

        {/* Check out */}
        <Popover
          triggerClassName="lg:w-44"
          trigger={
            <Field
              label="Check out"
              value={formatDate(checkOut)}
              placeholder="Pilih tanggal"
            />
          }
        >
          {(close) => (
            <DayPicker
              animate
              mode="single"
              selected={checkOut}
              defaultMonth={checkIn}
              // Check-out tidak boleh sebelum/sama dengan check-in.
              disabled={{
                before: checkIn
                  ? new Date(checkIn.getTime() + 86_400_000)
                  : new Date(),
              }}
              onSelect={(date) => {
                setCheckOut(date);
                close();
              }}
            />
          )}
        </Popover>

        {/* Tamu */}
        <Popover
          align="right"
          triggerClassName="lg:w-44"
          panelClassName="w-72"
          trigger={
            <Field
              label="Tamu"
              value={guests ? `${guests} tamu` : undefined}
              placeholder="Tambah tamu"
            />
          }
        >
          {() => (
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-6">
                <div>
                  <p className="text-sm font-medium">Dewasa</p>
                  <p className="text-xs text-text-soft">Usia 13+</p>
                </div>
                <Stepper
                  label="dewasa"
                  value={adults}
                  onChange={setAdults}
                  min={1}
                />
              </div>
              <div className="flex items-center justify-between gap-6">
                <div>
                  <p className="text-sm font-medium">Anak</p>
                  <p className="text-xs text-text-soft">Usia 2–12</p>
                </div>
                <Stepper
                  label="anak"
                  value={children}
                  onChange={setChildren}
                  min={0}
                />
              </div>
            </div>
          )}
        </Popover>

        <div className="p-3 lg:pr-3 lg:pl-0">
          <button
            type="button"
            onClick={submit}
            aria-label="Cari penginapan"
            className="grid h-12 w-full place-items-center rounded-full bg-ink text-white transition hover:bg-accent lg:size-12"
          >
            <ArrowRight className="size-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
