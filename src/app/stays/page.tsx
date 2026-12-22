import { Suspense } from "react";
import type { Metadata } from "next";
import StaysBrowser from "./StaysBrowser";

export const metadata: Metadata = {
  title: "Semua Penginapan",
  description: "Jelajahi villa, rumah, suite, dan condo pilihan di Bali.",
};

export default function StaysPage() {
  return (
    <div className="mx-auto max-w-7xl px-5 pt-28 pb-10 lg:px-8">
      <Suspense
        fallback={<p className="py-20 text-text-soft">Memuat penginapan…</p>}
      >
        <StaysBrowser />
      </Suspense>
    </div>
  );
}
