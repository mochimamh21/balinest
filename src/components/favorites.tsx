"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

type FavoritesValue = {
  favorites: ReadonlySet<string>;
  isFavorite: (slug: string) => boolean;
  toggle: (slug: string) => void;
};

const FavoritesContext = createContext<FavoritesValue | null>(null);

/** shortcut: favorit hanya di memori, hilang saat refresh. Pindah ke localStorage/DB kalau sudah ada akun. */
export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useState<ReadonlySet<string>>(
    () => new Set(),
  );

  const toggle = useCallback((slug: string) => {
    setFavorites((prev) => {
      const next = new Set(prev);
      if (!next.delete(slug)) next.add(slug);
      return next;
    });
  }, []);

  const value = useMemo<FavoritesValue>(
    () => ({ favorites, isFavorite: (slug) => favorites.has(slug), toggle }),
    [favorites, toggle],
  );

  return (
    <FavoritesContext value={value}>{children}</FavoritesContext>
  );
}

export function useFavorites(): FavoritesValue {
  const ctx = useContext(FavoritesContext);
  if (!ctx) {
    throw new Error("useFavorites harus dipakai di dalam <FavoritesProvider>");
  }
  return ctx;
}
