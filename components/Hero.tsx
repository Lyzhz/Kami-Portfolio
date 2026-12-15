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

/**
 * Brand-purple panel: the one place the yellow highlight can carry large
 * type, since yellow text on the light page would be unreadable.
 */
export default function Hero() {
  const { t } = useLang();
  const reduce = useReducedMotion();

  return (
    <section className="mx-auto max-w-[1360px] px-3 pt-3 md:px-6 md:pt-5">
      <div className="grid overflow-hidden rounded-[28px] bg-brand text-on-brand lg:min-h-[calc(100dvh-68px-40px)] lg:max-h-[860px] lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
        <motion.div
          variants={stagger}
          initial={reduce ? false : "hidden"}
          animate="show"
          className="@container self-center px-[clamp(20px,4.6vw,72px)] pb-10 pt-[clamp(36px,5vw,64px)] lg:py-16"
        >
          <motion.p
            variants={rise}
            className="inline-flex items-center gap-[10px] rounded-full border border-on-brand/25 py-[7px] pl-[12px] pr-[15px] text-[13.5px]"
          >
            <span className="relative flex h-[8px] w-[8px]">
              <span className="absolute inset-0 animate-ping-soft rounded-full bg-ok" />
              <span className="relative h-[8px] w-[8px] rounded-full bg-ok" />
            </span>
            {t.available}
          </motion.p>

          <h1 className="mt-[clamp(22px,3.4vh,34px)] whitespace-nowrap font-display text-[clamp(2.1rem,12.2cqw,5.4rem)] font-extrabold leading-[1.02] tracking-[-0.04em]">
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
            className="mt-[clamp(14px,2.2vh,22px)] max-w-[34rem] text-[clamp(1.05rem,1.35vw,1.25rem)] leading-[1.55] text-on-brand/80"
          >
            {t.heroSub}
          </motion.p>

          <motion.div variants={rise} className="mt-[clamp(26px,4vh,40px)] flex flex-wrap gap-[12px]">
            <a
              href="#work"
              className="group inline-flex h-[52px] items-center gap-[10px] rounded-full bg-accent px-[26px] text-[15.5px] font-semibold text-on-accent transition-[background-color,transform] duration-300 hover:bg-on-brand active:scale-[0.97]"
            >
              {t.ctaWork}
              <ArrowDown
                size={17}
                strokeWidth={2}
                className="transition-transform duration-300 ease-out-soft group-hover:translate-y-[3px]"
              />
            </a>
            <a
              href={CV_FILE}
              download
              className="group inline-flex h-[52px] items-center gap-[10px] rounded-full border border-on-brand/40 px-[24px] text-[15.5px] font-medium transition-[border-color,transform] duration-300 hover:border-on-brand active:scale-[0.97]"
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
          className="relative h-[clamp(340px,92vw,520px)] lg:h-auto"
        >
          {/* Absolutely filled so the tall drifting columns never size the hero. */}
          <div className="absolute inset-y-0 left-[clamp(12px,3vw,20px)] right-[clamp(12px,3vw,20px)] lg:left-0 lg:right-[clamp(16px,1.8vw,26px)]">
            <HeroWall />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
