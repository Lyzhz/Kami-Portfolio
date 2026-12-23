"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { TOOLS } from "@/lib/content";
import { useParallax } from "@/hooks/useParallax";
import { useLang } from "./LangProvider";
import Reveal from "./Reveal";

export default function About() {
  const { t } = useLang();
  const star = useRef<HTMLDivElement | null>(null);
  const rotate = useParallax(star, (p) => p * 26);

  return (
    <section
      id="about"
      className="mx-auto grid max-w-[1360px] gap-x-8 px-5 pt-[clamp(96px,13vw,190px)] md:px-10 lg:grid-cols-12"
    >
      {/* The KAMI star, rolling along with the page. */}
      <div
        ref={star}
        aria-hidden
        className="mb-[26px] w-[clamp(104px,26vw,150px)] lg:order-2 lg:col-span-4 lg:mb-0 lg:w-[clamp(210px,20vw,290px)] lg:justify-self-end"
      >
        <motion.div style={{ rotate }}>
          <Image
            src="/brand/star-cat-yellow.png"
            alt=""
            width={968}
            height={924}
            sizes="(min-width: 1024px) 290px, 150px"
            className="h-auto w-full"
          />
        </motion.div>
      </div>

      <Reveal className="lg:order-1 lg:col-span-8">
        <h2 className="max-w-[13ch] text-balance font-display text-[clamp(2.5rem,6.4vw,5.6rem)] font-bold leading-[0.99] tracking-[-0.045em]">
          {t.aboutHeading}
        </h2>
      </Reveal>

      <Reveal className="mt-[clamp(28px,4.4vw,64px)] max-w-[62ch] lg:order-3 lg:col-span-7">
        <p className="text-[clamp(1.15rem,1.65vw,1.45rem)] leading-[1.5] tracking-[-0.01em]">
          {t.aboutBody[0]}
        </p>
        {t.aboutBody.slice(1).map((p) => (
          <p key={p} className="mt-[1.1em] text-[clamp(1rem,1.15vw,1.125rem)] leading-[1.7] text-muted">
            {p}
          </p>
        ))}
      </Reveal>

      <Reveal
        delay={0.1}
        className="mt-[clamp(30px,4.4vw,64px)] lg:order-4 lg:col-span-4 lg:col-start-9"
      >
        <dl className="space-y-[26px]">
          <div>
            <dt className="text-[15px] font-semibold">{t.toolsLabel}</dt>
            <dd className="mt-[12px] flex flex-wrap gap-[8px]">
              {TOOLS.map((tool) => (
                <span key={tool} className="rounded-full bg-surface px-[15px] py-[8px] text-[14.5px]">
                  {tool}
                </span>
              ))}
            </dd>
          </div>
          <div>
            <dt className="text-[15px] font-semibold">{t.languagesLabel}</dt>
            <dd className="mt-[6px] text-[15.5px] text-muted">{t.languages}</dd>
          </div>
        </dl>
      </Reveal>
    </section>
  );
}
