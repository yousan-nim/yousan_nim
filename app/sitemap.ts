import type { MetadataRoute } from "next";
import { publicRoutes, site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return publicRoutes.map((route) => ({
    url: `${site.url}${route}`,
    lastModified: new Date("2026-12-02"),
  }));
}
