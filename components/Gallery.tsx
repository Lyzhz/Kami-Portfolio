"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { Img, Row, RowKind } from "@/lib/projects";
import { useLang } from "./LangProvider";

const rowClass: Record<RowKind, string> = {
  full: "grid grid-cols-1",
  duo: "grid grid-cols-1 gap-[clamp(10px,1.6vw,24px)] sm:grid-cols-2",
  trio: "grid grid-cols-1 gap-[clamp(10px,1.6vw,24px)] sm:grid-cols-3",
  quad: "grid grid-cols-2 gap-[clamp(10px,1.6vw,24px)] md:grid-cols-4",
  stories: "mx-auto grid max-w-[780px] grid-cols-2 gap-[clamp(10px,1.6vw,24px)]",
};

const rowSizes: Record<RowKind, string> = {
  full: "(min-width: 1440px) 1280px, 100vw",
  duo: "(min-width: 640px) 50vw, 100vw",
  trio: "(min-width: 640px) 33vw, 100vw",
  quad: "(min-width: 768px) 25vw, 50vw",
  stories: "(min-width: 820px) 380px, 50vw",
};

export default function Gallery({
  rows,
  title,
  color,
}: {
  rows: Row[];
  title: string;
  color: string;
}) {
  const { t } = useLang();
  const reduce = useReducedMotion();
  const flat = useMemo(() => rows.flatMap((r) => r.images), [rows]);
  const [index, setIndex] = useState<number | null>(null);
  const trigger = useRef<HTMLElement | null>(null);
  const closeButton = useRef<HTMLButtonElement | null>(null);
  const open = index !== null;

  const close = useCallback(() => setIndex(null), []);
  const step = useCallback(
    (delta: number) =>
      setIndex((i) => (i === null ? i : (i + delta + flat.length) % flat.length)),
    [flat.length]
  );

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButton.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") step(1);
      else if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
      trigger.current?.focus();
    };
  }, [open, close, step]);

  const current: Img | null = index === null ? null : flat[index];
  const control =
    "flex h-[46px] w-[46px] items-center justify-center rounded-full bg-white/12 text-white backdrop-blur-sm cursor-pointer transition-colors duration-300 hover:bg-white/25";

  return (
    <>
      <div className="space-y-[clamp(10px,1.6vw,24px)]">
        {rows.map((row, r) => {
          // Cells in a row share the first image's proportions so edges align.
          const lead = row.images[0];
          return (
            <div key={r} className={rowClass[row.kind]}>
              {row.images.map((im) => {
                const position = flat.indexOf(im);
                return (
                  <motion.button
                    key={im.src}
                    type="button"
                    onClick={(e) => {
                      trigger.current = e.currentTarget;
                      setIndex(position);
                    }}
                    aria-label={`${t.zoom}: ${title}, ${position + 1}/${flat.length}`}
                    className="group relative block w-full cursor-zoom-in overflow-hidden rounded-xl md:rounded-2xl"
                    style={{ aspectRatio: `${lead.w} / ${lead.h}`, backgroundColor: color }}
                    initial={reduce ? false : { opacity: 0, y: 28 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <Image
                      src={im.src}
                      alt={`${title}, ${position + 1}/${flat.length}`}
                      fill
                      sizes={rowSizes[row.kind]}
                      unoptimized={im.anim}
                      priority={position === 0}
                      className="object-cover transition-transform duration-700 ease-out-soft group-hover:scale-[1.02]"
                    />
                  </motion.button>
                );
              })}
            </div>
          );
        })}
      </div>

      <AnimatePresence>
        {current && index !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={title}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-[#0b0a0a]/94 p-[clamp(12px,3vw,40px)]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.25 }}
            onClick={close}
          >
            <motion.div
              key={current.src}
              initial={reduce ? false : { opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="relative"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={current.src}
                alt={`${title}, ${index + 1}/${flat.length}`}
                width={current.w}
                height={current.h}
                sizes="100vw"
                unoptimized={current.anim}
                className="h-auto max-h-[86dvh] w-auto max-w-full rounded-lg object-contain"
              />
            </motion.div>

            <button
              ref={closeButton}
              type="button"
              onClick={close}
              aria-label={t.close}
              className={`${control} absolute right-[clamp(12px,2vw,28px)] top-[clamp(12px,2vw,28px)]`}
            >
              <X size={20} strokeWidth={1.75} />
            </button>
            {flat.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    step(-1);
                  }}
                  aria-label={t.previous}
                  className={`${control} absolute bottom-[clamp(12px,2vw,28px)] left-[clamp(12px,2vw,28px)] md:bottom-auto md:top-1/2 md:-translate-y-1/2`}
                >
                  <ChevronLeft size={22} strokeWidth={1.75} />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    step(1);
                  }}
                  aria-label={t.next}
                  className={`${control} absolute bottom-[clamp(12px,2vw,28px)] right-[clamp(12px,2vw,28px)] md:bottom-auto md:top-1/2 md:-translate-y-1/2`}
                >
                  <ChevronRight size={22} strokeWidth={1.75} />
                </button>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
