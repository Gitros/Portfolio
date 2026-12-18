"use client";

import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import type { MouseEvent } from "react";
import type { Locale } from "@/i18n/locales";

/** Obie ikony są w HTML-u, a CSS pokazuje właściwą, więc nie ma hydration mismatch. */
export default function ThemeToggle({ locale }: Readonly<{ locale: Locale }>) {
  const { resolvedTheme, setTheme } = useTheme();
  const label = locale === "pl" ? "Dzień / noc" : "Day / night";

  const toggle = (e: MouseEvent<HTMLButtonElement>) => {
    const next = resolvedTheme === "dark" ? "light" : "dark";
    const root = document.documentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!document.startViewTransition || reduced) {
      setTheme(next);
      return;
    }

    // nowy motyw rozlewa się kołem od przycisku; przeglądarka animuje gotowe zrzuty,
    // więc strona nie jest przeliczana w każdej klatce
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = left + width / 2;
    const y = top + height / 2;
    const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    root.style.setProperty("--vt-x", `${x}px`);
    root.style.setProperty("--vt-y", `${y}px`);
    root.style.setProperty("--vt-r", `${r}px`);
    root.classList.add("theme-vt");

    const transition = document.startViewTransition(() => {
      // klasę ustawiamy od razu, żeby nowy zrzut miał już nowy motyw
      root.classList.toggle("dark", next === "dark");
      root.style.colorScheme = next;
      setTheme(next);
    });
    transition.finished.finally(() => root.classList.remove("theme-vt"));
  };

  return (
    <button
      type="button"
      onClick={toggle}
      className="grid h-11 w-11 cursor-pointer place-items-center rounded-xl text-white hover:text-orange"
      aria-label={label}
      title={label}
    >
      <Moon className="h-5 w-5 dark:hidden" />
      <Sun className="hidden h-5 w-5 dark:block" />
    </button>
  );
}
