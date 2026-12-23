"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform, type MotionValue, type Variants } from "motion/react";
import type { Service, ServiceId } from "@/lib/content";
import { getProject, serviceShots, type Img } from "@/lib/projects";
import { useLang } from "./LangProvider";
import Reveal from "./Reveal";

const tone: Record<ServiceId, { card: string; body: string; chip: string }> = {
  identity: {
    card: "bg-surface text-ink",
    body: "text-muted",
    chip: "border-ink/20 hover:border-ink",
  },
  social: {
    card: "bg-brand text-on-brand",
    body: "text-on-brand/85",
    chip: "border-on-brand/35 hover:border-on-brand",
  },
  editorial: {
    card: "bg-tint text-ink",
    body: "text-ink/80",
    chip: "border-ink/25 hover:border-ink",
  },
  marketing: {
    card: "bg-accent text-on-accent",
    body: "text-on-accent/85",
    chip: "border-on-accent/35 hover:border-on-accent",
  },
};

/** Where each print lands once the pile is spread, and how far hovering pushes it. */
const FAN = [
  { x: "-46%", y: "5%", rotate: -9, nudge: "group-hover/card:-translate-x-[7%] group-hover/card:-rotate-3" },
  { x: "46%", y: "7%", rotate: 8, nudge: "group-hover/card:translate-x-[7%] group-hover/card:rotate-3" },
  { x: "0%", y: "-3%", rotate: -1.5, nudge: "group-hover/card:-translate-y-[4%]" },
];

const print: Variants = {
  piled: { x: "0%", y: "14%", rotate: 0, opacity: 0 },
  spread: (i: number) => ({
    x: FAN[i].x,
    y: FAN[i].y,
    rotate: FAN[i].rotate,
    opacity: 1,
    transition: { type: "spring", stiffness: 90, damping: 16, delay: 0.1 + i * 0.07 },
  }),
};

/** Three real pieces, spread like prints on a table. */
function Fan({ shots }: { shots: Img[] }) {
  return (
    <motion.div
      className="absolute inset-0 flex items-center justify-center"
      initial="piled"
      whileInView="spread"
      viewport={{ once: true, amount: 0.4 }}
    >
      {shots.map((im, i) => (
        <motion.div
          key={im.src}
          custom={i}
          variants={print}
          className="absolute w-[min(40%,230px)] md:w-[min(44%,250px)]"
        >
          <div
            className={`relative overflow-hidden rounded-2xl shadow-[0_24px_44px_-22px_rgba(23,20,31,0.6)] transition-transform duration-700 ease-out-soft ${FAN[i].nudge}`}
            style={{ aspectRatio: "4 / 5" }}
          >
            <Image src={im.src} alt="" fill sizes="(min-width: 768px) 250px, 40vw" className="object-cover" />
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
}

function Card({
  service,
  index,
  count,
  progress,
}: {
  service: Service;
  index: number;
  count: number;
  progress: MotionValue<number>;
}) {
  const { lang } = useLang();
  const look = tone[service.id];
  const shots = serviceShots[service.id];
  // Cards already covered step back a little, so the stack has depth.
  const scale = useTransform(progress, [index / count, 1], [1, 1 - (count - 1 - index) * 0.025]);

  return (
    <li
      className="[@media(min-height:680px)]:sticky"
      style={{ top: `calc(var(--header) + ${14 + index * 12}px)` }}
    >
      <motion.article
        style={{ scale }}
        className={`group/card grid min-h-[570px] origin-top grid-rows-[auto_1fr] overflow-hidden rounded-[28px] md:min-h-[clamp(400px,58vh,540px)] md:grid-cols-2 md:grid-rows-1 ${look.card} ${
          index > 0 ? "shadow-[0_-10px_30px_-22px_rgba(23,20,31,0.5)]" : ""
        }`}
      >
        <div className="flex flex-col px-[clamp(24px,4.4vw,64px)] pb-[8px] pt-[clamp(28px,4.4vw,60px)] md:pb-[clamp(28px,4.4vw,60px)]">
          <h3 className="max-w-[11ch] font-display text-[clamp(2rem,4.3vw,3.9rem)] font-bold leading-[1] tracking-[-0.04em]">
            {service.title}
          </h3>
          <p className={`mt-[clamp(14px,1.8vw,24px)] max-w-[40ch] text-[clamp(1rem,1.25vw,1.18rem)] leading-[1.55] ${look.body}`}>
            {service.desc}
          </p>
          {service.projects.length > 0 && (
            <ul className="mt-[20px] flex flex-wrap gap-[8px] md:mt-auto md:pt-[28px]">
              {service.projects.map((slug) => {
                const project = getProject(slug);
                if (!project) return null;
                return (
                  <li key={slug}>
                    <Link
                      href={`/projetos/${slug}`}
                      className={`inline-flex min-h-[38px] items-center rounded-full border px-[16px] py-[7px] text-[14px] font-medium leading-[1.25] transition-[border-color,transform] duration-300 active:scale-[0.97] ${look.chip}`}
                    >
                      {project.title[lang]}
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div aria-hidden className="relative min-h-[230px]">
          {shots ? (
            <Fan shots={shots} />
          ) : (
            <Image
              src="/brand/star-cat-purple.png"
              alt=""
              width={968}
              height={924}
              sizes="(min-width: 768px) 520px, 80vw"
              className="absolute -bottom-[14%] right-[-6%] h-auto w-[min(86%,350px)] rotate-[14deg] transition-transform duration-700 ease-out-soft group-hover/card:rotate-[4deg] md:bottom-auto md:right-[2%] md:top-1/2 md:w-[min(82%,500px)] md:-translate-y-[44%]"
            />
          )}
        </div>
      </motion.article>
    </li>
  );
}

export default function Services() {
  const { t } = useLang();
  const list = useRef<HTMLOListElement | null>(null);
  const { scrollYProgress } = useScroll({ target: list, offset: ["start start", "end end"] });

  return (
    <section
      id="services"
      className="mx-auto max-w-[1360px] px-3 pt-[clamp(96px,13vw,190px)] md:px-6"
    >
      <Reveal className="px-2 md:px-4">
        <h2 className="font-display text-[clamp(2.1rem,4.6vw,4rem)] font-bold leading-[1.02] tracking-[-0.035em]">
          {t.servicesHeading}
        </h2>
      </Reveal>
      <ol ref={list} className="mt-[clamp(26px,3.6vw,48px)] flex flex-col gap-[18px]">
        {t.services.map((service, i) => (
          <Card
            key={service.id}
            service={service}
            index={i}
            count={t.services.length}
            progress={scrollYProgress}
          />
        ))}
      </ol>
    </section>
  );
}
