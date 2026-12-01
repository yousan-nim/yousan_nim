import type { Metadata } from "next";
import { site } from "@/data/site";

type PageMetadata = {
  title: string;
  description: string;
  path: string;
};

export function createPageMetadata({ title, description, path }: PageMetadata): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: `${site.url}${path}`, siteName: site.companyName, type: "website" },
    twitter: { card: "summary_large_image", title, description },
  };
}
