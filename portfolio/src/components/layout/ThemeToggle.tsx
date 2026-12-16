"use client";

import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import type { Locale } from "@/i18n/locales";

/** Obie ikony są w HTML-u, a CSS pokazuje właściwą, więc nie ma hydration mismatch. */
export default function ThemeToggle({ locale }: Readonly<{ locale: Locale }>) {
  const { resolvedTheme, setTheme } = useTheme();
  const label = locale === "pl" ? "Dzień / noc" : "Day / night";

  return (
    <button
      type="button"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className="grid h-11 w-11 cursor-pointer place-items-center rounded-xl text-white hover:text-orange"
      aria-label={label}
      title={label}
    >
      <Moon className="h-5 w-5 dark:hidden" />
      <Sun className="hidden h-5 w-5 dark:block" />
    </button>
  );
}
