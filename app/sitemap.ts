import type { MetadataRoute } from "next";
import { publishedBlogPosts } from "@/data/blogs";
import { publicRoutes, site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const localizedRoutes: MetadataRoute.Sitemap = publicRoutes.flatMap((route) => {
    const englishUrl = `${site.url}${route || "/"}`;
    const thaiUrl = `${site.url}${route ? `/th${route}` : "/th"}`;
    const alternates = { languages: { en: englishUrl, th: thaiUrl, "x-default": englishUrl } };

    return [
      { url: englishUrl, lastModified: new Date("2026-12-02"), alternates },
      { url: thaiUrl, lastModified: new Date("2026-12-02"), alternates },
    ];
  });

  const articleRoutes: MetadataRoute.Sitemap = publishedBlogPosts.map((post) => ({
    url: `${site.url}/blog/${post.slug}`,
    lastModified: new Date(`${post.date} 00:00:00 UTC`),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...localizedRoutes, ...articleRoutes];
}
