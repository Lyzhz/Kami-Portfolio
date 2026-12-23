"use client";

import { useEffect, type RefObject } from "react";
import { useMotionValue, useReducedMotion, useScroll, useTransform } from "motion/react";

/**
 * Progress of `target` through the viewport, from -1 (entering at the bottom)
 * to 1 (leaving at the top), handed to `map` to build a style value.
 * Stays at 0 for visitors who asked for less motion.
 */
export function useParallax<T extends string | number>(
  target: RefObject<HTMLElement | null>,
  map: (progress: number) => T
) {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target, offset: ["start end", "end start"] });
  // Switched off after mount, so server and client render the same first frame.
  const strength = useMotionValue(1);

  useEffect(() => {
    strength.set(reduce ? 0 : 1);
  }, [reduce, strength]);

  return useTransform<number, T>([scrollYProgress, strength], ([p, s]) => map((p * 2 - 1) * s));
}
