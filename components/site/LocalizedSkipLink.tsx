"use client";

import { usePathname } from "next/navigation";
import { commonCopy, localeFromPath } from "@/data/i18n-common";

export function LocalizedSkipLink() {
  const locale = localeFromPath(usePathname());
  return <a className="skip-link" href="#main-content">{commonCopy[locale].shell.skip}</a>;
}
