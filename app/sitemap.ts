import type { MetadataRoute } from "next";
import { projects } from "@/lib/projects";

const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://camila-brito.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    { url: base, lastModified, changeFrequency: "monthly", priority: 1 },
    ...projects.map((p) => ({
      url: `${base}/projetos/${p.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
