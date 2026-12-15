"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { getNextProject, getProject } from "@/lib/projects";
import { useLang } from "./LangProvider";
import Header from "./Header";
import Gallery from "./Gallery";
import ProjectCover from "./ProjectCover";
import Contact from "./Contact";
import Footer from "./Footer";
import Reveal from "./Reveal";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};
const rise: Variants = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};

export default function ProjectView({ slug }: { slug: string }) {
  const { lang, t } = useLang();
  const reduce = useReducedMotion();
  const project = getProject(slug);
  if (!project) return null;
  const next = getNextProject(slug);

  const meta: [string, string][] = [
    [t.metaCategory, project.category[lang]],
    [t.metaYear, project.year],
    [t.metaScope, project.scope[lang]],
  ];
  if (project.tools.length > 0) meta.push([t.metaTools, project.tools.join(", ")]);

  const [lead, ...rest] = project.description[lang];

  return (
    <div id="top" className="min-h-[100dvh]">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-[12px] focus:top-[12px] focus:z-[70] focus:rounded-full focus:bg-ink focus:px-[16px] focus:py-[9px] focus:text-[14px] focus:text-bg"
      >
        {t.skip}
      </a>
      <Header />
      <main id="main">
        <article className="mx-auto max-w-[1360px] px-5 md:px-10">
          <motion.header
            variants={stagger}
            initial={reduce ? false : "hidden"}
            animate="show"
            className="pb-[clamp(36px,5vw,72px)] pt-[clamp(28px,4vw,56px)]"
          >
            <motion.div variants={rise}>
              <Link
                href="/#work"
                className="group inline-flex items-center gap-[8px] text-[15px] text-muted transition-colors duration-300 hover:text-ink"
              >
                <ArrowLeft
                  size={16}
                  strokeWidth={1.75}
                  className="transition-transform duration-300 ease-out-soft group-hover:-translate-x-[3px]"
                />
                {t.allProjects}
              </Link>
            </motion.div>

            <motion.h1
              variants={rise}
              className="mt-[clamp(18px,2.6vw,32px)] font-display text-[clamp(2.7rem,8vw,7rem)] font-extrabold leading-[1] tracking-[-0.045em]"
            >
              {project.title[lang]}
            </motion.h1>

            <motion.div
              variants={rise}
              className="mt-[clamp(26px,4vw,56px)] grid gap-x-[clamp(32px,6vw,96px)] gap-y-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)]"
            >
              <div className="max-w-[62ch]">
                <p className="text-[clamp(1.2rem,1.9vw,1.6rem)] leading-[1.45] tracking-[-0.01em]">
                  {lead}
                </p>
                {rest.map((p) => (
                  <p
                    key={p}
                    className="mt-[1.1em] text-[clamp(1rem,1.15vw,1.125rem)] leading-[1.7] text-muted"
                  >
                    {p}
                  </p>
                ))}
              </div>

              <dl className="grid grid-cols-2 content-start gap-x-6 gap-y-[22px] lg:grid-cols-1">
                {meta.map(([label, value]) => (
                  <div key={label} className="border-t border-line pt-[12px]">
                    <dt className="text-[14px] text-muted">{label}</dt>
                    <dd className="mt-[4px] text-[15.5px] leading-[1.5]">{value}</dd>
                  </div>
                ))}
              </dl>
            </motion.div>
          </motion.header>

          <Gallery rows={project.rows} title={project.title[lang]} color={project.color} />

          <div className="flex justify-center pt-[clamp(32px,4vw,56px)]">
            <a
              href={project.behance}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex h-[50px] items-center gap-[9px] rounded-full border border-ink/25 px-[24px] text-[15px] font-medium transition-[border-color,transform] duration-300 hover:border-ink active:scale-[0.97]"
            >
              {t.viewOnBehance}
              <ArrowUpRight
                size={17}
                strokeWidth={1.75}
                className="transition-transform duration-300 ease-out-soft group-hover:translate-x-[2px] group-hover:-translate-y-[2px]"
              />
            </a>
          </div>
        </article>

        <Reveal className="mx-auto max-w-[1360px] px-5 pt-[clamp(72px,10vw,140px)] md:px-10">
          <Link
            href={`/projetos/${next.slug}`}
            className="group grid items-center gap-x-[clamp(24px,5vw,80px)] gap-y-6 border-t border-line pt-[clamp(28px,4vw,48px)] md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]"
          >
            <div>
              <p className="text-[15px] text-muted">{t.nextProject}</p>
              <p className="mt-[8px] flex items-center gap-[0.3em] font-display text-[clamp(2.1rem,5.4vw,4.6rem)] font-bold leading-[1.02] tracking-[-0.04em] transition-colors duration-300 group-hover:text-highlight">
                {next.title[lang]}
                <ArrowRight
                  strokeWidth={1.5}
                  className="h-[0.62em] w-[0.62em] shrink-0 transition-transform duration-500 ease-out-soft group-hover:translate-x-[0.14em]"
                />
              </p>
              <p className="mt-[8px] text-[15px] text-muted">
                {next.category[lang]}, {next.year}
              </p>
            </div>
            <div
              className="relative aspect-[16/10] overflow-hidden rounded-2xl"
              style={{ backgroundColor: next.color }}
            >
              <ProjectCover project={next} sizes="(min-width: 768px) 46vw, 100vw" />
            </div>
          </Link>
        </Reveal>

        <Contact />
      </main>
      <Footer />
    </div>
  );
}
