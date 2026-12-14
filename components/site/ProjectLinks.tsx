import { ArrowUpRight } from "@/components/site/Icons";
import type { Locale } from "@/data/i18n-common";

type ProjectLinksProps = {
  links: {
    demo: string;
    source: string;
  } | null;
  locale?: Locale;
};

export function ProjectLinks({ links, locale = "en" }: ProjectLinksProps) {
  if (!links) return null;

  const copy = locale === "th"
    ? { demo: "เปิด Live Prototype", source: "ดู Source Code" }
    : { demo: "Open live prototype", source: "View source code" };

  return (
    <div className="case-links" aria-label={locale === "th" ? "ลิงก์โปรเจกต์" : "Project links"}>
      <a href={links.demo} target="_blank" rel="noreferrer">
        {copy.demo}
        <ArrowUpRight className="icon" />
      </a>
      <a href={links.source} target="_blank" rel="noreferrer">
        {copy.source}
        <ArrowUpRight className="icon" />
      </a>
    </div>
  );
}
