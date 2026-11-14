"use client";

import { useLang } from "./LangProvider";
import Reveal from "./Reveal";

export default function Experience() {
  const { t } = useLang();

  return (
    <section
      id="experience"
      className="mx-auto max-w-[1360px] px-5 pt-[clamp(88px,12vw,170px)] md:px-10"
    >
      <Reveal>
        <h2 className="font-display text-[clamp(2.1rem,4.2vw,3.6rem)] font-bold leading-[1.04] tracking-[-0.035em]">
          {t.expHeading}
        </h2>
      </Reveal>

      <ol className="mt-[clamp(28px,4vw,52px)]">
        {t.experience.map((item, i) => (
          <li key={item.role}>
            <Reveal
              delay={i * 0.05}
              className="grid gap-x-8 gap-y-[6px] border-t border-line py-[clamp(22px,2.6vw,32px)] md:grid-cols-12"
            >
              <p className="text-[15px] tabular-nums text-muted md:col-span-3 md:pt-[5px]">
                {item.period}
              </p>
              <div className="md:col-span-4">
                <h3 className="font-display text-[clamp(1.2rem,1.7vw,1.5rem)] font-semibold leading-[1.2] tracking-[-0.02em]">
                  {item.role}
                </h3>
                <p className="mt-[5px] text-[15px] text-muted">{item.org}</p>
              </div>
              <p className="mt-[6px] max-w-[56ch] text-[15.5px] leading-[1.65] text-muted md:col-span-5 md:mt-0 md:pt-[4px]">
                {item.desc}
              </p>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
