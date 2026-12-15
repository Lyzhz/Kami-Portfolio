"use client";

import Image from "next/image";
import Link from "next/link";
import { TOOLS } from "@/lib/content";
import { getProject } from "@/lib/projects";
import { useLang } from "./LangProvider";
import Reveal from "./Reveal";

export default function About() {
  const { lang, t } = useLang();

  return (
    <section
      id="about"
      className="mx-auto grid max-w-[1360px] gap-x-[clamp(40px,7vw,110px)] gap-y-14 px-5 pt-[clamp(88px,12vw,170px)] md:px-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]"
    >
      <Reveal>
        <h2 className="max-w-[15ch] font-display text-[clamp(2.1rem,4.2vw,3.6rem)] font-bold leading-[1.04] tracking-[-0.035em]">
          {t.aboutHeading}
        </h2>
        <div className="mt-[clamp(22px,3vw,34px)] max-w-[58ch] space-y-[1.1em] text-[clamp(1rem,1.15vw,1.125rem)] leading-[1.7] text-muted">
          {t.aboutBody.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>

        <dl className="mt-[clamp(28px,3.4vw,40px)] space-y-[22px]">
          <div>
            <dt className="text-[14px] font-medium text-ink">{t.toolsLabel}</dt>
            <dd className="mt-[10px] flex flex-wrap gap-[8px]">
              {TOOLS.map((tool) => (
                <span
                  key={tool}
                  className="rounded-full border border-line px-[14px] py-[7px] text-[14px] text-ink"
                >
                  {tool}
                </span>
              ))}
            </dd>
          </div>
          <div>
            <dt className="text-[14px] font-medium text-ink">{t.languagesLabel}</dt>
            <dd className="mt-[6px] text-[15px] text-muted">{t.languages}</dd>
          </div>
        </dl>
      </Reveal>

      <Reveal delay={0.1}>
        <div id="services" className="scroll-mt-[80px] md:scroll-mt-[104px]">
          <h3 className="font-display text-[clamp(1.35rem,2vw,1.75rem)] font-semibold tracking-[-0.02em]">
            {t.servicesHeading}
          </h3>
          <ul className="mt-[clamp(18px,2.4vw,28px)]">
            {t.services.map((service) => (
              <li key={service.title} className="border-t border-line py-[clamp(20px,2.4vw,28px)]">
                <p className="font-display text-[clamp(1.2rem,1.7vw,1.5rem)] font-semibold leading-[1.2] tracking-[-0.02em]">
                  {service.title}
                </p>
                <p className="mt-[8px] max-w-[52ch] text-[15.5px] leading-[1.6] text-muted">
                  {service.desc}
                </p>
                {service.projects.length > 0 && (
                  <ul className="mt-[16px] flex flex-wrap gap-[8px]">
                    {service.projects.map((slug) => {
                      const project = getProject(slug);
                      if (!project) return null;
                      return (
                        <li key={slug}>
                          <Link
                            href={`/projetos/${slug}`}
                            className="group inline-flex items-center gap-[9px] rounded-full border border-line py-[5px] pl-[5px] pr-[14px] text-[14px] transition-colors duration-300 hover:border-ink"
                          >
                            <span
                              className="relative h-[28px] w-[28px] overflow-hidden rounded-full"
                              style={{ backgroundColor: project.color }}
                            >
                              <Image
                                src={project.thumb.src}
                                alt=""
                                fill
                                sizes="28px"
                                className="object-cover"
                              />
                            </span>
                            {project.title[lang]}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
