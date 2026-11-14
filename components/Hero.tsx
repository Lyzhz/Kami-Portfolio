"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ArrowDown, Download } from "lucide-react";
import { CV_FILE } from "@/lib/content";
import { useLang } from "./LangProvider";
import HeroWall from "./HeroWall";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
};

const rise: Variants = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};

const line: Variants = {
  hidden: { y: "105%" },
  show: { y: 0, transition: { duration: 0.95, ease: EASE } },
};

export default function Hero() {
  const { t } = useLang();
  const reduce = useReducedMotion();

  return (
    <section className="mx-auto grid max-w-[1360px] items-center gap-x-[clamp(32px,5vw,80px)] gap-y-10 px-5 pt-10 md:px-10 md:pt-14 lg:min-h-[calc(100dvh-68px)] lg:max-h-[900px] lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:py-0">
      <motion.div
        variants={stagger}
        initial={reduce ? false : "hidden"}
        animate="show"
        className="@container lg:py-16"
      >
        <motion.p
          variants={rise}
          className="inline-flex items-center gap-[10px] rounded-full border border-line py-[7px] pl-[12px] pr-[15px] text-[13.5px] text-ink"
        >
          <span className="relative flex h-[8px] w-[8px]">
            <span className="absolute inset-0 animate-ping-soft rounded-full bg-ok" />
            <span className="relative h-[8px] w-[8px] rounded-full bg-ok" />
          </span>
          {t.available}
        </motion.p>

        <h1 className="mt-[clamp(22px,3.4vh,34px)] font-display whitespace-nowrap text-[clamp(2.2rem,12.4cqw,5.6rem)] font-extrabold leading-[1.02] tracking-[-0.04em]">
          <span className="block overflow-hidden pb-[0.08em]">
            <motion.span variants={line} className="block">
              {t.heroLine1}
            </motion.span>
          </span>
          <span className="-mt-[0.08em] block overflow-hidden pb-[0.16em]">
            <motion.span variants={line} className="block text-accent">
              {t.heroLine2}
            </motion.span>
          </span>
        </h1>

        <motion.p
          variants={rise}
          className="mt-[clamp(14px,2.2vh,22px)] max-w-[34rem] text-[clamp(1.05rem,1.35vw,1.25rem)] leading-[1.55] text-muted"
        >
          {t.heroSub}
        </motion.p>

        <motion.div variants={rise} className="mt-[clamp(26px,4vh,40px)] flex flex-wrap gap-[12px]">
          <a
            href="#work"
            className="group inline-flex h-[52px] items-center gap-[10px] rounded-full bg-ink px-[26px] text-[15.5px] font-medium text-bg transition-[background-color,color,transform] duration-300 hover:bg-accent-fill hover:text-on-accent active:scale-[0.97]"
          >
            {t.ctaWork}
            <ArrowDown
              size={17}
              strokeWidth={1.75}
              className="transition-transform duration-300 ease-out-soft group-hover:translate-y-[3px]"
            />
          </a>
          <a
            href={CV_FILE}
            download
            className="group inline-flex h-[52px] items-center gap-[10px] rounded-full border border-ink/25 px-[24px] text-[15.5px] font-medium transition-[border-color,transform] duration-300 hover:border-ink active:scale-[0.97]"
          >
            <Download
              size={17}
              strokeWidth={1.75}
              className="transition-transform duration-300 ease-out-soft group-hover:translate-y-[2px]"
            />
            {t.cvLabel}
          </a>
        </motion.div>
      </motion.div>

      <motion.div
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: 0.25, ease: "easeOut" }}
        className="relative h-[clamp(340px,92vw,520px)] lg:h-auto lg:self-stretch"
      >
        {/* Absolutely filled so the tall drifting columns never size the hero. */}
        <div className="absolute inset-0">
          <HeroWall />
        </div>
      </motion.div>
    </section>
  );
}
