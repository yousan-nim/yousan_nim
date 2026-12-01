"use client";

import { useEffect, useState } from "react";
import { commonCopy, type Locale } from "@/data/i18n-common";

type Theme = "dark" | "light";

const storageKey = "yousan-theme";

function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme;
  try {
    localStorage.setItem(storageKey, theme);
  } catch {
    // The theme still works when storage is unavailable (for example, privacy mode).
  }
}

export function ThemeToggle({ locale = "en" }: { locale?: Locale }) {
  const [theme, setTheme] = useState<Theme>("dark");

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === "light" ? "light" : "dark");
  }, []);

  const nextTheme = theme === "dark" ? "light" : "dark";
  const copy = commonCopy[locale].shell;
  const nextLabel = nextTheme === "light" ? copy.themeLight : copy.themeDark;

  return (
    <button
      aria-label={`${copy.switchTheme} ${nextLabel}`}
      aria-pressed={theme === "light"}
      className="theme-toggle"
      onClick={() => {
        applyTheme(nextTheme);
        setTheme(nextTheme);
      }}
      title={`${copy.switchTheme} ${nextLabel}`}
      type="button"
    >
      <span className="theme-toggle-track" aria-hidden="true">
        <svg className="theme-icon theme-icon-sun" fill="none" viewBox="0 0 20 20">
          <circle cx="10" cy="10" r="3" stroke="currentColor" strokeWidth="1.5" />
          <path d="M10 2v2m0 12v2M2 10h2m12 0h2M4.3 4.3l1.4 1.4m8.6 8.6 1.4 1.4m0-11.4-1.4 1.4m-8.6 8.6-1.4 1.4" stroke="currentColor" strokeLinecap="round" strokeWidth="1.5" />
        </svg>
        <svg className="theme-icon theme-icon-moon" fill="none" viewBox="0 0 20 20">
          <path d="M16.5 12.4A6.8 6.8 0 0 1 7.6 3.5a6.8 6.8 0 1 0 8.9 8.9Z" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.5" />
        </svg>
        <span className="theme-toggle-thumb" />
      </span>
      <span className="theme-toggle-label">{theme === "dark" ? copy.themeLight : copy.themeDark}</span>
    </button>
  );
}
