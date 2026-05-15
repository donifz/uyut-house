import type { MetadataRoute } from "next";
import { absoluteUrl, localizedPath, routeLocales } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-05-15");

  return routeLocales.map((locale) => ({
    url: absoluteUrl(localizedPath(locale)),
    lastModified,
    changeFrequency: "weekly",
    priority: locale === "ru" ? 1 : 0.8,
  }));
}
