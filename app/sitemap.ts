import type { MetadataRoute } from "next";
import { TOPICS } from "@/lib/content";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-11-27");
  const pages = ["/", "/sujets/", "/numeros/", "/a-propos/", ...TOPICS.map((t) => `/sujets/${t.slug}/`)];
  return pages.map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: path === "/" ? 1 : 0.8,
  }));
}
