import type { MetadataRoute } from "next";
import { site } from "@/data/profile";
import { projects } from "@/data/projects";

/* Home plus one entry per published project. Hidden projects are never listed. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, changeFrequency: "monthly", priority: 1 },
    ...projects.map((p) => ({ url: `${site.url}/projects/${p.slug}`, changeFrequency: "monthly" as const, priority: 0.8 })),
  ];
}
