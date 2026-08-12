import { ArrowUpRight } from "lucide-react";
import type { Project, Translations } from "@/lib/content";
import { BEHANCE_URL } from "@/lib/content";
import Reveal from "./Reveal";
import ProjectGrid from "./ProjectGrid";

export default function Work({
  t,
  projects,
}: {
  t: Translations;
  projects: Project[];
}) {
  return (
    <section
      id="work"
      className="border-t border-[#ecdcd8] py-[clamp(64px,11vh,120px)] px-[clamp(24px,6vw,88px)]"
    >
      <Reveal className="max-w-[1320px] mx-auto">
        <div className="flex items-baseline justify-between flex-wrap gap-[16px] mb-[clamp(40px,6vh,64px)]">
          <div>
            <p className="text-[12px] tracking-[0.2em] uppercase text-[#ea5554] mb-[18px]">
              {t.workLabel}
            </p>
            <h2 className="font-serif font-medium text-[clamp(30px,3.4vw,46px)] leading-[1.1] tracking-[-0.01em]">
              {t.workHeading}
            </h2>
          </div>
          <a
            href={BEHANCE_URL}
            target="_blank"
            rel="noopener"
            className="group inline-flex items-center gap-[6px] text-[12px] tracking-[0.12em] uppercase text-[#6c655b] border-b border-[#decbc6] pb-[3px] transition-colors hover:text-[#ea5554] hover:border-[#ea5554]"
          >
            {t.workBehance}
            <ArrowUpRight
              size={14}
              strokeWidth={1.75}
              className="transition-transform duration-300 group-hover:translate-x-[2px] group-hover:-translate-y-[2px]"
            />
          </a>
        </div>

        <ProjectGrid projects={projects} />
      </Reveal>
    </section>
  );
}
