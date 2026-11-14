"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Header from "@/components/Header";
import { useLang } from "@/components/LangProvider";

export default function NotFound() {
  const { t } = useLang();

  return (
    <div className="min-h-[100dvh]">
      <Header localContact={false} />
      <main className="mx-auto max-w-[1360px] px-5 py-[clamp(72px,14vw,180px)] md:px-10">
        <h1 className="font-display text-[clamp(2.6rem,7vw,6rem)] font-extrabold leading-[1] tracking-[-0.045em]">
          {t.notFoundTitle}
        </h1>
        <p className="mt-[18px] max-w-[46ch] text-[clamp(1.05rem,1.35vw,1.25rem)] leading-[1.55] text-muted">
          {t.notFoundBody}
        </p>
        <Link
          href="/#work"
          className="group mt-[32px] inline-flex h-[52px] items-center gap-[10px] rounded-full bg-ink px-[26px] text-[15.5px] font-medium text-bg transition-[background-color,color,transform] duration-300 hover:bg-accent-fill hover:text-on-accent active:scale-[0.97]"
        >
          <ArrowLeft
            size={17}
            strokeWidth={1.75}
            className="transition-transform duration-300 ease-out-soft group-hover:-translate-x-[3px]"
          />
          {t.allProjects}
        </Link>
      </main>
    </div>
  );
}
