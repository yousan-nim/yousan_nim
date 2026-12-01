import type { Metadata } from "next";
import type { Locale } from "@/data/i18n-common";
import { site } from "@/data/site";

type PageMetadata = {
  title: string;
  description: string;
  path: string;
  locale?: Locale;
  localized?: boolean;
};

export function createPageMetadata({ title, description, path, locale = "en", localized = true }: PageMetadata): Metadata {
  const englishPath = locale === "th" ? (path === "/th" ? "/" : path.replace(/^\/th/, "")) : path;
  const thaiPath = englishPath === "/" ? "/th" : `/th${englishPath}`;
  return {
    title,
    description,
    alternates: localized ? { canonical: path, languages: { en: englishPath, th: thaiPath, "x-default": englishPath } } : { canonical: path },
    openGraph: { title, description, url: `${site.url}${path}`, siteName: site.companyName, type: "website", locale: locale === "th" ? "th_TH" : "en_US", alternateLocale: localized ? (locale === "th" ? ["en_US"] : ["th_TH"]) : undefined },
    twitter: { card: "summary_large_image", title, description },
  };
}
