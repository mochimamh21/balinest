"use client";

import { AnimatePresence, motion } from "motion/react";
import { Minus, Plus, Star } from "lucide-react";
import {
  useEffect,
  useId,
  useRef,
  useState,
  type ReactNode,
} from "react";

/* ---------------------------------------------------------------- Reveal */

/** Fade-up saat masuk viewport. Diam kalau pengguna minta reduced motion. */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/* --------------------------------------------------------------- Rating */

export function Rating({
  value,
  count,
  className = "",
}: {
  value: number;
  count?: number;
  className?: string;
}) {
  return (
    <span className={`inline-flex items-center gap-1 text-sm ${className}`}>
      <Star className="size-4 fill-accent text-accent" aria-hidden />
      <span className="font-medium">{value.toFixed(1)}</span>
      {count !== undefined && (
        <span className="text-text-soft">({count})</span>
      )}
    </span>
  );
}

/* --------------------------------------------------------------- Avatar */

const AVATAR_TINTS = [
  "bg-accent/20 text-accent-dk",
  "bg-ink/10 text-ink",
  "bg-teal-600/15 text-teal-800",
  "bg-sky-700/15 text-sky-900",
  "bg-indigo-600/15 text-indigo-800",
];

function initials(name: string) {
  return name
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0] ?? "")
    .join("")
    .toUpperCase();
}

/** Avatar inisial — tidak ada foto orang di aset, jadi dibuat dari nama. */
export function Avatar({
  name,
  size = 40,
  className = "",
}: {
  name: string;
  size?: number;
  className?: string;
}) {
  const tint =
    AVATAR_TINTS[
      Math.abs(
        [...name].reduce((a, c) => a + c.charCodeAt(0), 0),
      ) % AVATAR_TINTS.length
    ];
  return (
    <span
      className={`inline-grid shrink-0 place-items-center rounded-full font-semibold ${tint} ${className}`}
      style={{ width: size, height: size, fontSize: size * 0.36 }}
      title={name}
      aria-hidden
    >
      {initials(name)}
    </span>
  );
}

/* -------------------------------------------------------------- Stepper */

export function Stepper({
  value,
  onChange,
  min = 0,
  max = 16,
  label,
}: {
  value: number;
  onChange: (next: number) => void;
  min?: number;
  max?: number;
  label: string;
}) {
  const btn =
    "grid size-8 place-items-center rounded-full border border-line text-text transition hover:border-ink hover:bg-ink hover:text-white disabled:pointer-events-none disabled:opacity-35";
  return (
    <div className="flex items-center gap-3">
      <button
        type="button"
        className={btn}
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        aria-label={`Kurangi ${label}`}
      >
        <Minus className="size-4" />
      </button>
      <span className="w-6 text-center tabular-nums font-medium" aria-live="polite">
        {value}
      </span>
      <button
        type="button"
        className={btn}
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        aria-label={`Tambah ${label}`}
      >
        <Plus className="size-4" />
      </button>
    </div>
  );
}

/* -------------------------------------------------------------- Popover */

export function Popover({
  trigger,
  children,
  align = "left",
  panelClassName = "",
  triggerClassName = "",
}: {
  trigger: ReactNode;
  children: (close: () => void) => ReactNode;
  align?: "left" | "right";
  panelClassName?: string;
  triggerClassName?: string;
}) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const id = useId();

  useEffect(() => {
    if (!open) return;
    function onPointerDown(e: PointerEvent) {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    }
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={root} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls={id}
        className={`w-full text-left ${triggerClassName}`}
      >
        {trigger}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            id={id}
            initial={{ opacity: 0, scale: 0.98, y: -6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: -6 }}
            transition={{ duration: 0.16, ease: "easeOut" }}
            className={`absolute top-[calc(100%+12px)] z-50 rounded-2xl border border-line bg-card p-4 shadow-soft ${
              align === "right" ? "right-0" : "left-0"
            } ${panelClassName}`}
          >
            {children(() => setOpen(false))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
