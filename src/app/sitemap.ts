import type { MetadataRoute } from "next";
import { absoluteUrl, localizedPath, routeLocales } from "@/lib/seo";
import { roomPath, roomSlugs } from "@/lib/rooms";
import { landingSlugs } from "@/lib/landings";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-15");

  const home = routeLocales.map((locale) => ({
    url: absoluteUrl(localizedPath(locale)),
    lastModified,
    changeFrequency: "weekly" as const,
    priority: locale === "ru" ? 1 : 0.8,
  }));

  const rooms = routeLocales.flatMap((locale) =>
    roomSlugs.map((slug) => ({
      url: absoluteUrl(`${localizedPath(locale)}${roomPath(slug)}`),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: locale === "ru" ? 0.9 : 0.7,
    })),
  );

  const landings = routeLocales.flatMap((locale) =>
    landingSlugs.map((slug) => ({
      url: absoluteUrl(`${localizedPath(locale)}/${slug}`),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: locale === "ru" ? 0.95 : 0.75,
    })),
  );

  return [...home, ...landings, ...rooms];
}
