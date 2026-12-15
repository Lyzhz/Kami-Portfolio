"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { useLang } from "./LangProvider";

type Theme = "light" | "dark";
const STORAGE_KEY = "theme";

function currentTheme(): Theme {
  const chosen = document.documentElement.dataset.theme;
  if (chosen === "light" || chosen === "dark") return chosen;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

/** Light/dark switch. Until the visitor picks, the page follows the system. */
export default function ThemeToggle() {
  const { t } = useLang();
  const [theme, setTheme] = useState<Theme | null>(null);

  useEffect(() => {
    setTheme(currentTheme());
    // Keep the icon right while the system decides.
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => setTheme(currentTheme());
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  const toggle = () => {
    const next: Theme = currentTheme() === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Not persisted, still applied for this visit.
    }
    setTheme(next);
  };

  const label = theme === "dark" ? t.themeToLight : t.themeToDark;

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className="flex h-[38px] w-[38px] items-center justify-center rounded-full border border-line cursor-pointer transition-colors duration-300 hover:border-ink"
    >
      {/* Before mount the theme is unknown: show nothing rather than the wrong icon. */}
      {theme === "dark" ? (
        <Sun size={17} strokeWidth={1.75} />
      ) : theme === "light" ? (
        <Moon size={17} strokeWidth={1.75} />
      ) : null}
    </button>
  );
}
