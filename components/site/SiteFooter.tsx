"use client";

import { usePathname } from "next/navigation";
import { ArrowUpRight } from "@/components/site/Icons";
import { Logo } from "@/components/site/Logo";
import { commonCopy, localeFromPath } from "@/data/i18n-common";
import { site } from "@/data/site";

export function SiteFooter() {
  const locale = localeFromPath(usePathname());
  const copy = commonCopy[locale].shell;
  const prefix = locale === "th" ? "/th" : "";
  return (
    <footer>
      <div className="container footer-top">
        <a href={prefix || "/"} aria-label="Yousan home"><Logo /></a>
        <p>{copy.footer}</p>
        <nav aria-label={copy.companyLinks}>
          <a href={`${prefix}/blog`}>{copy.blog}</a>
          <a href={`${prefix}/privacy`}>{copy.privacy}</a>
          <a href={`${prefix}/terms`}>{copy.terms}</a>
          <a href={site.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight className="icon" /></a>
          <a href={site.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight className="icon" /></a>
        </nav>
      </div>
      <div className="container footer-bottom"><span>© {new Date().getFullYear()} {site.companyName}</span><span>{locale === "th" ? "กรุงเทพฯ ประเทศไทย" : site.location} / {copy.available}</span><a href="#top">{copy.backToTop}</a></div>
    </footer>
  );
}
