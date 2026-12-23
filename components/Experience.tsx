"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { useLang } from "./LangProvider";
import Reveal from "./Reveal";

export default function Experience() {
  const { t } = useLang();
  const list = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({ target: list, offset: ["start 62%", "end 62%"] });
  const run = useSpring(scrollYProgress, { stiffness: 110, damping: 26, mass: 0.6 });
  const drop = useTransform(run, (v) => `${v * 100}%`);

  return (
    <section
      id="experience"
      className="mx-auto grid max-w-[1360px] gap-x-8 gap-y-[clamp(34px,5vw,56px)] px-5 pt-[clamp(96px,13vw,190px)] md:px-10 lg:grid-cols-12"
    >
      <div className="lg:col-span-5">
        <Reveal className="lg:sticky lg:top-[calc(var(--header)+48px)]">
          <h2 className="max-w-[10ch] font-display text-[clamp(2.1rem,4.6vw,4rem)] font-bold leading-[1.02] tracking-[-0.035em]">
            {t.expHeading}
          </h2>
        </Reveal>
      </div>

      <div ref={list} className="relative pl-[clamp(34px,4.6vw,64px)] lg:col-span-7">
        {/* A drop of paint runs down the line as the reader moves through the years. */}
        <div aria-hidden className="absolute bottom-[10px] left-[6px] top-[10px] w-[4px]">
          <div className="absolute inset-0 rounded-full bg-line" />
          <motion.div
            className="absolute inset-0 origin-top rounded-full bg-highlight"
            style={{ scaleY: run }}
          />
          <motion.div className="absolute inset-0" style={{ y: drop }}>
            <span className="absolute -left-[6px] -top-[12px] h-[16px] w-[16px] rotate-45 rounded-full rounded-tl-[3px] bg-highlight" />
          </motion.div>
        </div>

        <ol className="space-y-[clamp(40px,5vw,72px)]">
          {t.experience.map((item) => (
            <li key={item.role}>
              <Reveal>
                <p className="text-[15px] font-semibold tabular-nums text-highlight">{item.period}</p>
                <h3 className="mt-[8px] font-display text-[clamp(1.45rem,2.4vw,2.1rem)] font-bold leading-[1.12] tracking-[-0.03em]">
                  {item.role}
                </h3>
                <p className="mt-[7px] text-[15.5px]">{item.org}</p>
                <p className="mt-[12px] max-w-[58ch] text-[clamp(1rem,1.1vw,1.08rem)] leading-[1.65] text-muted">
                  {item.desc}
                </p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
