"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import { BEHANCE_URL } from "@/lib/content";
import { projects, type Project } from "@/lib/projects";
import { useParallax } from "@/hooks/useParallax";
import { useLang } from "./LangProvider";
import ProjectCover from "./ProjectCover";

type Span = "full" | "wide" | "narrow";

/**
 * A feature tile, then pairs that alternate wide/narrow.
 * Paired tiles share one height so their captions line up.
 */
const LAYOUT: Span[] = ["full", "wide", "narrow", "narrow", "wide", "wide", "narrow"];

const spanClass: Record<Span, string> = {
  full: "md:col-span-12",
  wide: "md:col-span-7",
  narrow: "md:col-span-5",
};

const mediaClass: Record<Span, string> = {
  full: "aspect-[16/10] md:aspect-auto md:h-[clamp(320px,44vw,640px)]",
  wide: "aspect-[3/2] md:aspect-auto md:h-[clamp(300px,36vw,500px)]",
  narrow: "aspect-[3/2] md:aspect-auto md:h-[clamp(300px,36vw,500px)]",
};

const sizesAttr: Record<Span, string> = {
  full: "(min-width: 1440px) 1280px, 100vw",
  wide: "(min-width: 768px) 58vw, 100vw",
  narrow: "(min-width: 768px) 42vw, 100vw",
};

function Tile({ project, span, index }: { project: Project; span: Span; index: number }) {
  const { lang } = useLang();
  const media = useRef<HTMLDivElement | null>(null);
  const y = useParallax(media, (p) => `${p * -4}%`);
  // Narrow tiles already crop their cover tightly; drifting would cut into the art.
  const drifts = span !== "narrow";

  return (
    <motion.div
      className={spanClass[span]}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-70px" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: span === "narrow" ? 0.08 : 0 }}
    >
      <Link href={`/projetos/${project.slug}`} className="group block">
        <div ref={media} className={`relative ${mediaClass[span]}`}>
          {/* The frame opens up to full size as the tile arrives. */}
          <motion.div
            className="absolute inset-0 overflow-hidden"
            style={{ backgroundColor: project.color }}
            initial={{ clipPath: "inset(9% 6% 9% 6% round 40px)" }}
            whileInView={{ clipPath: "inset(0% 0% 0% 0% round 16px)" }}
            viewport={{ once: true, margin: "-70px" }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Taller than the frame, so the drift never shows an edge. */}
            <motion.div
              className={`absolute inset-x-0 ${drifts ? "-inset-y-[5%]" : "inset-y-0"}`}
              style={drifts ? { y } : undefined}
            >
              <ProjectCover project={project} sizes={sizesAttr[span]} priority={index === 0} />
            </motion.div>
            <span aria-hidden className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-line" />
          </motion.div>
        </div>
        <div className="mt-[16px] flex items-start justify-between gap-[16px]">
          <div>
            <h3 className="font-display text-[clamp(1.35rem,2vw,1.75rem)] font-semibold leading-[1.15] tracking-[-0.02em]">
              <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_2px] bg-left-bottom bg-no-repeat pb-[2px] transition-[background-size] duration-500 ease-out-soft group-hover:bg-[length:100%_2px]">
                {project.title[lang]}
              </span>
            </h3>
            <p className="mt-[5px] text-[15px] text-muted">
              {project.category[lang]}, {project.year}
            </p>
          </div>
          <span className="mt-[2px] flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-full border border-line transition-[background-color,border-color,color] duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-on-accent">
            <ArrowUpRight
              size={18}
              strokeWidth={1.75}
              className="transition-transform duration-300 ease-out-soft group-hover:translate-x-[1px] group-hover:-translate-y-[1px]"
            />
          </span>
        </div>
      </Link>
    </motion.div>
  );
}

export default function Work() {
  const { t } = useLang();

  return (
    <section id="work" className="mx-auto max-w-[1360px] px-5 pt-[clamp(88px,13vw,186px)] md:px-10">
      <div className="mb-[clamp(28px,4vw,52px)] flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
        <h2 className="font-display text-[clamp(2.1rem,4.6vw,4rem)] font-bold leading-[1.02] tracking-[-0.035em]">
          {t.workHeading}
        </h2>
        <a
          href={BEHANCE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-[6px] pb-[6px] text-[15px] text-muted transition-colors duration-300 hover:text-ink"
        >
          {t.workBehance}
          <ArrowUpRight
            size={16}
            strokeWidth={1.75}
            className="transition-transform duration-300 ease-out-soft group-hover:translate-x-[2px] group-hover:-translate-y-[2px]"
          />
        </a>
      </div>

      <div className="grid grid-cols-1 gap-x-6 gap-y-[clamp(40px,5vw,68px)] md:grid-cols-12">
        {projects.map((project, i) => (
          <Tile key={project.slug} project={project} span={LAYOUT[i] ?? "wide"} index={i} />
        ))}
      </div>
    </section>
  );
}
