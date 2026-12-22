"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Globe, Heart, Menu, User, X } from "lucide-react";
import { useFavorites } from "@/components/favorites";

const LINKS = [
  { href: "/stays", label: "Penginapan" },
  { href: "/where-to-go", label: "Ke Mana" },
  { href: "/contact", label: "Kontak" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { favorites } = useFavorites();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Hanya beranda yang punya hero gelap di belakang navbar.
  const overHero = pathname === "/" && !scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setMenuOpen(false), [pathname]);

  const tone = overHero ? "text-white" : "text-text";
  const pill = overHero
    ? "border-white/35 text-white hover:bg-white/15"
    : "border-line text-text hover:bg-ink hover:text-white";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        overHero ? "bg-transparent" : "glass border-b border-line"
      }`}
    >
      <nav className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-5 lg:px-8">
        <Link
          href="/"
          className={`font-serif text-2xl font-bold tracking-tight ${tone}`}
        >
          Bali<span className="text-accent">Nest</span>
        </Link>

        <ul className={`hidden items-center gap-8 text-sm lg:flex ${tone}`}>
          {LINKS.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className={`transition hover:text-accent ${
                  pathname.startsWith(l.href) ? "text-accent" : ""
                }`}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <Link
            href="/become-a-host"
            className={`hidden rounded-full border px-4 py-2 text-sm transition md:inline-block ${pill}`}
          >
            Jadi Tuan Rumah
          </Link>

          <button
            type="button"
            aria-label="Ganti bahasa"
            className={`hidden size-10 place-items-center rounded-full border transition md:grid ${pill}`}
          >
            <Globe className="size-4" />
          </button>

          <Link
            href="/favorites"
            aria-label={`Favorit, ${favorites.size} tersimpan`}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-2 text-sm transition ${pill}`}
          >
            <span className="tabular-nums">{favorites.size}</span>
            <Heart className="size-4" />
          </Link>

          <button
            type="button"
            aria-label="Akun"
            className={`hidden size-10 place-items-center rounded-full border transition md:grid ${pill}`}
          >
            <User className="size-4" />
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Menu"
            aria-expanded={menuOpen}
            className={`grid size-10 place-items-center rounded-full border transition lg:hidden ${pill}`}
          >
            {menuOpen ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <ul className="glass border-t border-line px-5 py-3 lg:hidden">
          {[...LINKS, { href: "/become-a-host", label: "Jadi Tuan Rumah" }].map(
            (l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="block py-2.5 text-text transition hover:text-accent"
                >
                  {l.label}
                </Link>
              </li>
            ),
          )}
        </ul>
      )}
    </header>
  );
}
