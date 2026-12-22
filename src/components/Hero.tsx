"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { heroSlides } from "@/data/properties";
import SearchBar from "@/components/SearchBar";

const INTERVAL = 4500;

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return reduced;
}

/** Gumpalan awan di tepi bawah hero. Dibangkitkan feTurbulence, jadi tanpa file gambar. */
function Clouds() {
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[60%]">
      <svg className="absolute inset-0 size-full" aria-hidden>
        <defs>
          <filter id="cloud-fx" x="-30%" y="-30%" width="160%" height="160%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.0075 0.013"
              numOctaves="5"
              seed="12"
            />
            {/* Buang warna noise, sisakan putih; alpha diambil dari kanal merah. */}
            <feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  1 0 0 0 0" />
            {/* Pertegas kontras supaya jadi gumpalan, bukan kabut rata. */}
            <feComponentTransfer>
              <feFuncA type="gamma" exponent="2.4" amplitude="2.6" />
            </feComponentTransfer>
          </filter>
          <linearGradient id="cloud-fade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fff" stopOpacity="0" />
            <stop offset="45%" stopColor="#fff" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#fff" stopOpacity="1" />
          </linearGradient>
          <mask id="cloud-mask">
            <rect width="100%" height="100%" fill="url(#cloud-fade)" />
          </mask>
        </defs>
        <g mask="url(#cloud-mask)">
          {/* Lebih lebar dari layar supaya tepinya tak terlihat saat bergeser. */}
          <rect
            className="smoke"
            x="-25%"
            width="150%"
            height="100%"
            filter="url(#cloud-fx)"
          />
        </g>
      </svg>
    </div>
  );
}

export default function Hero() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduced = usePrefersReducedMotion();
  const slide = heroSlides[index];

  useEffect(() => {
    if (paused || reduced) return;
    const id = setInterval(
      () => setIndex((i) => (i + 1) % heroSlides.length),
      INTERVAL,
    );
    return () => clearInterval(id);
  }, [paused, reduced]);

  return (
    <section
      className="relative flex min-h-screen flex-col overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Background crossfade */}
      <AnimatePresence initial={false}>
        <motion.div
          key={index}
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.1, ease: "easeInOut" }}
        >
          <Image
            src={slide.image}
            alt=""
            fill
            priority={index === 0}
            sizes="100vw"
            // Pura ada di paruh atas foto; potong laut kosong di bawah.
            className="object-cover object-[center_38%]"
          />
        </motion.div>
      </AnimatePresence>

      {/* Filter biru langit: hue biru, terang-gelap foto dipertahankan. */}
      <div className="absolute inset-0 bg-[#2E9BE0] opacity-40 mix-blend-color" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#8CCBF2]/18 via-transparent to-[#15628F]/20" />

      {/* Scrim tipis — hanya setebal yang dibutuhkan navbar & search bar. */}
      <div className="absolute inset-0 bg-gradient-to-b from-ink/45 via-transparent to-ink/40" />

      {/* Kabut di tepi bawah, membaur ke section berikutnya */}
      <div className="pointer-events-none absolute inset-x-[-10%] bottom-0 h-40 bg-gradient-to-t from-bg via-bg/40 to-transparent" />

      <Clouds />

      <div className="relative z-20 mx-auto flex w-full max-w-7xl flex-1 flex-col px-5 pt-28 pb-10 lg:px-8">
        <div className="grid flex-1 items-center gap-10 lg:grid-cols-[1fr_auto]">
          {/* Headline raksasa, efek kaca buram */}
          <AnimatePresence mode="wait">
            <motion.h1
              key={slide.headline}
              initial={{ opacity: 0, filter: "blur(14px)", y: 16 }}
              animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
              exit={{ opacity: 0, filter: "blur(14px)", y: -16 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="font-display leading-[0.88] tracking-tight text-white/25 uppercase [-webkit-text-stroke:1px_rgba(255,255,255,0.45)]"
              style={{ fontSize: "clamp(3rem, 9vw, 8rem)" }}
            >
              {slide.headline}
            </motion.h1>
          </AnimatePresence>

          {/* Sub-headline + thumbnail bulat */}
          <aside className="hidden w-64 shrink-0 lg:block">
            <AnimatePresence mode="wait">
              <motion.div
                key={slide.title}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.5 }}
              >
                <p className="font-serif text-xl font-semibold text-white">
                  {slide.title}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-white/75">
                  {slide.blurb}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="relative mt-10 flex flex-col items-end gap-4">
              {/* Garis lingkaran dekoratif */}
              <div className="pointer-events-none absolute -top-10 -right-16 size-72 rounded-full border border-white/20" />
              <div className="pointer-events-none absolute -top-2 -right-28 size-72 rounded-full border border-white/10" />

              {heroSlides.map((s, i) => (
                <button
                  key={s.headline}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`Tampilkan ${s.title}`}
                  aria-current={i === index}
                  className={`relative size-20 overflow-hidden rounded-full border-2 transition duration-500 ${
                    i === index
                      ? "scale-110 border-white"
                      : "border-white/40 opacity-60 hover:opacity-100"
                  }`}
                >
                  <Image
                    src={s.image}
                    alt=""
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          </aside>
        </div>

        {/* Indikator slide */}
        <div className="mb-6 flex gap-2">
          {heroSlides.map((s, i) => (
            <button
              key={s.headline}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Slide ${i + 1}`}
              aria-current={i === index}
              className={`h-1 rounded-full transition-all duration-500 ${
                i === index ? "w-10 bg-white" : "w-4 bg-white/45"
              }`}
            />
          ))}
        </div>

        <SearchBar />
      </div>
    </section>
  );
}
