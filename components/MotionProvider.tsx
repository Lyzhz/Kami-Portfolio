"use client";

import { MotionConfig } from "motion/react";

/** With prefers-reduced-motion, entrances keep their fade and lose the movement. */
export default function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
