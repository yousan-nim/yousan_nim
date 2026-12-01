"use client";

import { usePathname } from "next/navigation";
import { ArrowUpRight, MenuIcon } from "@/components/site/Icons";
import { LanguageSwitch } from "@/components/site/LanguageSwitch";
import { Logo } from "@/components/site/Logo";
import { ThemeToggle } from "@/components/site/ThemeToggle";
import { commonCopy, localeFromPath } from "@/data/i18n-common";

export function Header() {
  const locale = localeFromPath(usePathname());
  const copy = commonCopy[locale].shell;
  const homePath = locale === "th" ? "/th" : "/";
  const contactPath = locale === "th" ? "/th/contact" : "/contact";

  return (
    <header className="site-header"><div className="container header-inner">
      <a className="brand-link" href={homePath}><Logo /></a>
      <nav className="desktop-nav" aria-label={copy.primaryNavigation}>{copy.navigation.map(([label, href]) => <a href={href} key={href}>{label}</a>)}</nav>
      <div className="header-actions">
        <ThemeToggle locale={locale} />
        <LanguageSwitch />
        <a className="header-cta" href={contactPath}>{copy.startProject} <ArrowUpRight className="icon" /></a>
      </div>
      <details className="mobile-nav"><summary aria-label={copy.openMenu}><MenuIcon className="menu-icon" /> {copy.menu}</summary><nav aria-label={copy.mobileNavigation}>{copy.navigation.map(([label, href]) => <a href={href} key={href}>{label}</a>)}<a href={contactPath}>{copy.startProject}</a></nav></details>
    </div></header>
  );
}
