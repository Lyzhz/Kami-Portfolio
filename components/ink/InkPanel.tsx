"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";

const RADIUS = 36;

/**
 * Brand-purple panel whose outline is wet paint: it swells, drips from the
 * bottom edge and reaches for the pointer. The paint is drawn on a canvas that
 * spills over the panel by --ink-x, --ink-top and --ink-bottom, so whoever
 * places the panel must leave that much room around it.
 *
 * A solid purple box sits underneath, so the content is readable before the
 * canvas loads and in browsers without WebGL.
 */
export default function InkPanel({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const host = useRef<HTMLDivElement | null>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let gone = false;
    let destroy: (() => void) | null = null;

    // The renderer is only fetched here, after the page is already readable.
    import("./scene").then(({ createInkScene }) => {
      if (gone) return;
      destroy = createInkScene({
        host: el,
        radius: RADIUS,
        still: Boolean(reduce),
        bleed: () => ({
          x: -el.offsetLeft,
          top: -el.offsetTop,
          bottom: el.offsetTop + el.offsetHeight - (el.parentElement?.offsetHeight ?? 0),
        }),
      });
    });

    return () => {
      gone = true;
      destroy?.();
    };
  }, [reduce]);

  return (
    <div className={`ink-panel relative isolate text-on-brand ${className}`}>
      <div aria-hidden className="absolute inset-0 -z-10 bg-brand" style={{ borderRadius: RADIUS }} />
      <div ref={host} aria-hidden className="ink-bleed pointer-events-none absolute -z-10" />
      {children}
    </div>
  );
}
