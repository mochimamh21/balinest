const idr = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});

/** "Rp 2.450.000" */
export function formatIDR(value: number): string {
  return idr.format(value);
}

/** "12 Jan 2027" — kosong kalau tanggal belum dipilih. */
export function formatDate(date?: Date): string {
  if (!date) return "";
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

/** Jumlah malam antara dua tanggal, minimal 1. */
export function nightsBetween(from?: Date, to?: Date): number {
  if (!from || !to) return 1;
  const ms = to.getTime() - from.getTime();
  return Math.max(1, Math.round(ms / 86_400_000));
}
