"use client";

import { ArrowUp } from "lucide-react";
import { BEHANCE_URL, EMAIL, LINKEDIN_URL } from "@/lib/content";
import { useLang } from "./LangProvider";

export default function Footer() {
  const { t } = useLang();
  const link = "text-muted transition-colors duration-300 hover:text-ink";

  return (
    <footer className="mx-auto flex max-w-[1360px] flex-wrap items-center justify-between gap-x-8 gap-y-4 px-5 py-[clamp(28px,4vw,44px)] text-[14.5px] md:px-10">
      <p className="text-muted">&copy; 2026 Camila Brito</p>
      <nav className="flex flex-wrap items-center gap-x-[26px] gap-y-2" aria-label="Links">
        <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className={link}>
          LinkedIn
        </a>
        <a href={BEHANCE_URL} target="_blank" rel="noopener noreferrer" className={link}>
          Behance
        </a>
        <a href={`mailto:${EMAIL}`} className={link}>
          E-mail
        </a>
        <a href="#top" className={`group inline-flex items-center gap-[6px] ${link}`}>
          {t.backToTop}
          <ArrowUp
            size={15}
            strokeWidth={1.75}
            className="transition-transform duration-300 ease-out-soft group-hover:-translate-y-[2px]"
          />
        </a>
      </nav>
    </footer>
  );
}
