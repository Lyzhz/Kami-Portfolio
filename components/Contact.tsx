"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Download } from "lucide-react";
import { BEHANCE_URL, EMAIL, LINKEDIN_URL } from "@/lib/content";
import { useLang } from "./LangProvider";
import Reveal from "./Reveal";

export default function Contact() {
  const { t } = useLang();
  const reduce = useReducedMotion();
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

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
      className="mx-auto max-w-[1360px] px-3 pt-[clamp(88px,12vw,170px)] md:px-6"
    >
      <Reveal className="relative overflow-hidden rounded-[28px] bg-brand px-[clamp(24px,6vw,88px)] py-[clamp(48px,7vw,104px)] text-on-brand">
        {/* The yellow KAMI logo, upright: above the heading on phones, in the corner from md up. */}
        <motion.div
          aria-hidden
          className="pointer-events-none mb-[28px] w-[112px] md:absolute md:right-[clamp(32px,5vw,80px)] md:top-[clamp(36px,5vw,72px)] md:mb-0 md:w-[clamp(150px,18vw,250px)]"
          initial={reduce ? false : { scale: 0.6, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ type: "spring", stiffness: 120, damping: 14, delay: 0.15 }}
        >
          <Image
            src="/brand/kami-square-yellow.png"
            alt=""
            width={1081}
            height={1001}
            sizes="250px"
            className="h-auto w-full rounded-2xl shadow-[0_24px_48px_-24px_rgba(12,8,30,0.6)]"
          />
        </motion.div>

        <h2 className="relative max-w-[11ch] font-display text-[clamp(2.6rem,7.4vw,6.5rem)] font-extrabold leading-[0.98] tracking-[-0.045em]">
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
      </Reveal>
    </section>
  );
}
