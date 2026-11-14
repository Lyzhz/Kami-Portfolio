"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Copy, Download } from "lucide-react";
import { BEHANCE_URL, CV_FILE, EMAIL, LINKEDIN_URL } from "@/lib/content";
import { useLang } from "./LangProvider";
import Reveal from "./Reveal";

export default function Contact() {
  const { t } = useLang();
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
    "group inline-flex h-[50px] items-center gap-[9px] rounded-full border border-on-blush/30 px-[22px] text-[15px] font-medium transition-[border-color,transform] duration-300 hover:border-on-blush active:scale-[0.97]";

  return (
    <section
      id="contact"
      className="mx-auto max-w-[1360px] px-5 pt-[clamp(88px,12vw,170px)] md:px-10"
    >
      <Reveal className="rounded-[28px] bg-blush px-[clamp(24px,5.5vw,84px)] py-[clamp(44px,7vw,104px)] text-on-blush">
        <h2 className="font-display text-[clamp(2.6rem,7.4vw,6.5rem)] font-extrabold leading-[0.98] tracking-[-0.045em]">
          {t.contactHeading}
        </h2>
        <p className="mt-[clamp(16px,2vw,24px)] max-w-[46ch] text-[clamp(1.05rem,1.35vw,1.25rem)] leading-[1.55] text-on-blush/75">
          {t.contactBody}
        </p>

        <div className="mt-[clamp(28px,4vw,48px)] flex flex-wrap items-center gap-x-[14px] gap-y-[12px]">
          <a
            href={`mailto:${EMAIL}`}
            className="break-all font-display text-[clamp(1.25rem,3vw,2.4rem)] font-semibold leading-[1.2] tracking-[-0.025em] underline decoration-on-blush/30 decoration-2 underline-offset-[0.22em] transition-[text-decoration-color] duration-300 hover:decoration-on-blush"
          >
            {EMAIL}
          </a>
          <button
            type="button"
            onClick={copyEmail}
            className="inline-flex h-[40px] items-center gap-[8px] rounded-full bg-on-blush px-[16px] text-[14px] font-medium text-blush cursor-pointer transition-transform duration-300 active:scale-[0.97]"
          >
            {copied ? <Check size={15} strokeWidth={2} /> : <Copy size={15} strokeWidth={1.75} />}
            <span aria-live="polite">{copied ? t.copied : t.copyEmail}</span>
          </button>
        </div>

        <div className="mt-[clamp(26px,3.4vw,40px)] flex flex-wrap gap-[10px]">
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
          <a href={CV_FILE} download className={secondary}>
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
