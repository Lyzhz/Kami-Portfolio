import Image from "next/image";
import type { Project } from "@/lib/projects";

/**
 * The picture inside a project tile. Most projects use one image; social
 * media projects show several pieces so the format reads at a glance.
 */
export default function ProjectCover({
  project,
  sizes,
  priority = false,
}: {
  project: Project;
  sizes: string;
  priority?: boolean;
}) {
  const { cover } = project;

  if (cover.kind === "stories") {
    return (
      <div className="absolute inset-0 flex items-center justify-center gap-[4%]">
        {cover.imgs.map((im, i) => (
          <div
            key={im.src}
            style={{ aspectRatio: `${im.w} / ${im.h}` }}
            className={`relative ${im.h / im.w > 1.5 ? "w-[25%]" : "w-[28%]"} overflow-hidden rounded-[10px] shadow-[0_22px_44px_-20px_rgba(0,0,0,0.55)] transition-transform duration-700 ease-out-soft md:rounded-[14px] ${
              i === 1
                ? "-translate-y-[5%] group-hover:-translate-y-[9%]"
                : "translate-y-[6%] group-hover:translate-y-[2%]"
            }`}
          >
            <Image
              src={im.src}
              alt=""
              fill
              sizes="(min-width: 768px) 16vw, 25vw"
              className="object-cover"
            />
          </div>
        ))}
      </div>
    );
  }

  if (cover.kind === "mosaic") {
    return (
      <div className="absolute inset-0 grid grid-cols-3 grid-rows-2 gap-[3px] transition-transform duration-700 ease-out-soft group-hover:scale-[1.03]">
        {cover.imgs.map((im) => (
          <div key={im.src} className="relative overflow-hidden">
            <Image
              src={im.src}
              alt=""
              fill
              sizes="(min-width: 768px) 20vw, 33vw"
              className="object-cover"
            />
          </div>
        ))}
      </div>
    );
  }

  return (
    <Image
      src={cover.img.src}
      alt=""
      fill
      sizes={sizes}
      priority={priority}
      className="object-cover transition-transform duration-700 ease-out-soft group-hover:scale-[1.04]"
    />
  );
}
