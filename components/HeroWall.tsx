import Image from "next/image";
import { heroWall } from "@/lib/projects";

const DRIFT = ["84s", "104s", "92s"];

/**
 * Three columns of real project pieces drifting slowly in opposite directions.
 * Purely decorative: the same work is reachable from the project grid below.
 * Each column renders its list twice and moves by exactly one list height,
 * so the loop is seamless. Reduced-motion users get a still wall.
 */
export default function HeroWall() {
  return (
    <div
      aria-hidden
      className="wall-mask pointer-events-none grid h-full grid-cols-3 gap-[10px] overflow-hidden md:gap-[14px]"
    >
      {heroWall.map((column, c) => (
        <div
          key={c}
          className={c % 2 === 0 ? "animate-drift-up" : "animate-drift-down"}
          style={{ "--drift": DRIFT[c], willChange: "transform" } as React.CSSProperties}
        >
          {[...column, ...column].map((im, i) => (
            <div key={i} className="pb-[10px] md:pb-[14px]">
              <div
                className="relative overflow-hidden rounded-xl bg-surface md:rounded-2xl"
                style={{ aspectRatio: `${im.w} / ${im.h}` }}
              >
                <Image
                  src={im.src}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 15vw, 31vw"
                  loading="eager"
                  priority={i < 2}
                  className="object-cover"
                />
              </div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
