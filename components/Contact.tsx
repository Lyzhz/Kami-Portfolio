"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { ArrowUpRight, Check, Copy, Download } from "lucide-react";
import { BEHANCE_URL, EMAIL, LINKEDIN_URL } from "@/lib/content";
import { useParallax } from "@/hooks/useParallax";
import { useLang } from "./LangProvider";
import Reveal from "./Reveal";
import InkPanel from "./ink/InkPanel";

export default function Contact() {
  const { t } = useLang();
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const backdrop = useRef<HTMLDivElement | null>(null);
  // The backdrop logo drifts a little slower than the page, so the card feels layered.
  const drift = useParallax(backdrop, (p) => `${p * 7}%`);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    []
  );

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard blocked: the mailto link right above still works.
    }
  };

  const secondary =
    "group inline-flex h-[50px] items-center gap-[9px] rounded-full border border-on-brand/35 px-[22px] text-[15px] font-medium transition-[border-color,transform] duration-300 hover:border-on-brand active:scale-[0.97]";

  return (
    <section
      id="contact"
      className="mx-auto max-w-[1420px] px-[var(--ink-x)] pt-[clamp(110px,15vw,216px)]"
    >
      <Reveal>
        <InkPanel className="px-[clamp(20px,6vw,88px)] py-[clamp(48px,7vw,104px)]">
          {/* Phones and tablets: the text fills the card, so the white KAMI name sits above it. */}
          <div aria-hidden className="pointer-events-none mb-[28px] w-[132px] lg:hidden">
            <Image
              src="/brand/kami-stacked-white.png"
              alt=""
              width={746}
              height={640}
              sizes="132px"
              className="h-auto w-full"
            />
          </div>

          {/* From lg up: the solid white KAMI name, whole and centered in the space right of the text. */}
          <div
            ref={backdrop}
            aria-hidden
            className="pointer-events-none absolute right-[3%] top-1/2 hidden w-[calc(38%-117px)] max-w-[483px] min-[1280px]:w-[calc(40%-117px)] min-[1400px]:w-[calc(44%-117px)] -translate-y-1/2 lg:block"
          >
            <motion.div
              className="relative w-full"
              style={{ y: drift, aspectRatio: "746 / 640" }}
              initial={{ opacity: 0, scale: 1.08 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <Image
                src="/brand/kami-stacked-white.png"
                alt=""
                fill
                sizes="480px"
                className="object-contain"
              />
            </motion.div>
          </div>

          <div className="relative">
            <h2 className="relative max-w-[11ch] font-display text-[clamp(2.6rem,7.4vw,6.5rem)] font-medium leading-[0.98] tracking-[-0.045em]">
              {t.contactHeading} <span className="text-accent">{t.contactHeadingAccent}</span>
            </h2>
            <p className="relative mt-[clamp(16px,2vw,24px)] max-w-[46ch] text-[clamp(1.05rem,1.35vw,1.25rem)] leading-[1.55] text-on-brand/80">
              {t.contactBody}
            </p>

            <div className="relative mt-[clamp(28px,4vw,48px)] flex flex-wrap items-center gap-x-[14px] gap-y-[12px]">
              <a
                href={`mailto:${EMAIL}`}
                className="break-all font-display text-[clamp(1.25rem,3vw,2.4rem)] font-semibold leading-[1.2] tracking-[-0.025em] underline decoration-accent decoration-2 underline-offset-[0.22em] transition-[text-decoration-color] duration-300 hover:decoration-on-brand"
              >
                {EMAIL}
              </a>
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex h-[40px] items-center gap-[8px] rounded-full bg-accent px-[16px] text-[14px] font-semibold text-on-accent cursor-pointer transition-[background-color,transform] duration-300 hover:bg-on-brand active:scale-[0.97]"
              >
                {copied ? <Check size={15} strokeWidth={2.25} /> : <Copy size={15} strokeWidth={2} />}
                <span aria-live="polite">{copied ? t.copied : t.copyEmail}</span>
              </button>
            </div>

            <div className="relative mt-[clamp(26px,3.4vw,40px)] flex flex-wrap gap-[10px]">
              <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className={secondary}>
                LinkedIn
                <ArrowUpRight
                  size={17}
                  strokeWidth={1.75}
                  className="transition-transform duration-300 ease-out-soft group-hover:translate-x-[2px] group-hover:-translate-y-[2px]"
                />
              </a>
              <a href={BEHANCE_URL} target="_blank" rel="noopener noreferrer" className={secondary}>
                Behance
                <ArrowUpRight
                  size={17}
                  strokeWidth={1.75}
                  className="transition-transform duration-300 ease-out-soft group-hover:translate-x-[2px] group-hover:-translate-y-[2px]"
                />
              </a>
              <a href={t.cvFile} download className={secondary}>
                <Download
                  size={17}
                  strokeWidth={1.75}
                  className="transition-transform duration-300 ease-out-soft group-hover:translate-y-[2px]"
                />
                {t.cvLabel}
              </a>
            </div>
          </div>
        </InkPanel>
      </Reveal>
    </section>
  );
}
