"use client";

import { usePathname } from "next/navigation";
import { commonCopy, localeFromPath, pathForLocale } from "@/data/i18n-common";

export function LanguageSwitch() {
  const pathname = usePathname();
  const locale = localeFromPath(pathname);
  const targetLocale = locale === "en" ? "th" : "en";

  return (
    <a
      aria-label={commonCopy[locale].shell.switchLanguage}
      className="language-switch"
      href={pathForLocale(pathname, targetLocale)}
      hrefLang={targetLocale}
    >
      <span className={locale === "en" ? "is-active" : ""}>EN</span>
      <span aria-hidden="true">/</span>
      <span className={locale === "th" ? "is-active" : ""}>TH</span>
    </a>
  );
}
