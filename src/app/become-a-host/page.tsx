import Link from "next/link";
import type { Metadata } from "next";
import { CalendarCheck, HandCoins, ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/ui";

export const metadata: Metadata = {
  title: "Jadi Tuan Rumah",
  description: "Sewakan properti Anda di Bali bersama BaliNest.",
};

const STEPS = [
  {
    icon: CalendarCheck,
    title: "Daftarkan properti",
    body: "Unggah foto, tulis deskripsi, dan tentukan tanggal yang tersedia. Butuh sekitar 20 menit.",
  },
  {
    icon: HandCoins,
    title: "Atur harga sendiri",
    body: "Anda menentukan tarif per malam dan aturan menginap. Ubah kapan saja tanpa penalti.",
  },
  {
    icon: ShieldCheck,
    title: "Tamu terverifikasi",
    body: "Setiap pemesan melewati pemeriksaan identitas sebelum permintaan masuk ke Anda.",
  },
];

export default function BecomeAHostPage() {
  return (
    <div className="mx-auto max-w-7xl px-5 pt-32 pb-10 lg:px-8">
      <header className="max-w-2xl">
        <p className="text-sm font-semibold tracking-wider text-accent uppercase">
          Untuk pemilik properti
        </p>
        <h1 className="mt-2 font-serif text-3xl font-semibold sm:text-4xl">
          Jadikan Properti Anda Tempat Singgah Berikutnya
        </h1>
        <p className="mt-3 text-text-soft">
          BaliNest menautkan villa, rumah, dan suite di Bali dengan tamu yang
          mencari tempat menginap bersama tuan rumah setempat.
        </p>
        <Link
          href="/contact"
          className="mt-7 inline-block rounded-full bg-accent px-7 py-3.5 font-semibold text-white transition hover:bg-accent-dk"
        >
          Hubungi Tim Kami
        </Link>
      </header>

      <ul className="mt-16 grid gap-6 lg:grid-cols-3">
        {STEPS.map((step, i) => (
          <Reveal key={step.title} delay={i * 0.08}>
            <li className="h-full rounded-card border border-line bg-card p-7">
              <span className="grid size-12 place-items-center rounded-full bg-accent/12">
                <step.icon className="size-5 text-accent-dk" />
              </span>
              <h2 className="mt-5 font-serif text-xl font-semibold">
                {step.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-text-soft">
                {step.body}
              </p>
            </li>
          </Reveal>
        ))}
      </ul>

      <p className="mt-12 text-sm text-text-soft">
        Catatan: ini proyek latihan. Pendaftaran tuan rumah belum aktif.
      </p>
    </div>
  );
}
