"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import type { Project } from "@/lib/content";

export default function ProjectGrid({ projects }: { projects: Project[] }) {
  const reduce = useReducedMotion();

  return (
    <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,300px),1fr))] gap-[clamp(20px,2.5vw,40px)]">
      {projects.map((p, i) => (
        <motion.a
          key={p.url}
          href={p.url}
          target="_blank"
          rel="noopener"
          className="group block"
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={
            reduce
              ? undefined
              : { duration: 0.7, ease: [0.2, 0.7, 0.2, 1], delay: (i % 3) * 0.1 }
          }
        >
          <div className="relative overflow-hidden bg-[#efe0dc] aspect-[4/3] border border-[#ecdcd8]">
            <Image
              src={p.img}
              alt={p.title}
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover transition-transform duration-700 ease-[cubic-bezier(.2,.7,.2,1)] group-hover:scale-105"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-[#2a2320]/0 transition-colors duration-500 group-hover:bg-[#2a2320]/20">
              <span className="flex items-center justify-center w-[52px] h-[52px] rounded-full bg-[#fbf1ef] text-[#2a2320] opacity-0 translate-y-[10px] transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0">
                <ArrowUpRight size={22} strokeWidth={1.5} />
              </span>
            </div>
          </div>
          <div className="flex items-baseline justify-between gap-[16px] mt-[18px]">
            <h3 className="font-serif font-medium text-[clamp(20px,1.7vw,25px)] leading-[1.2] transition-colors group-hover:text-[#ea5554]">
              {p.title}
            </h3>
            <ArrowUpRight size={18} strokeWidth={1.75} className="shrink-0 text-[#ea5554]" />
          </div>
          <p className="text-[12px] tracking-[0.1em] uppercase text-[#8c857b] mt-[6px]">
            {p.category}
          </p>
        </motion.a>
      ))}
    </div>
  );
}
