import type { MetadataRoute } from "next";
import { publicRoutes, site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return publicRoutes.flatMap((route) => {
    const englishUrl = `${site.url}${route || "/"}`;
    const thaiUrl = `${site.url}${route ? `/th${route}` : "/th"}`;
    const alternates = { languages: { en: englishUrl, th: thaiUrl, "x-default": englishUrl } };

    return [
      { url: englishUrl, lastModified: new Date("2026-12-02"), alternates },
      { url: thaiUrl, lastModified: new Date("2026-12-02"), alternates },
    ];
  });
}
