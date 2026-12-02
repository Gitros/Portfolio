"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";

export default function ThemeToggle() {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => setMounted(true), []);

  if (!mounted) {
    // żeby uniknąć hydration mismatch
    return (
      <button
        type="button"
        className="h-9 w-9 rounded-xl border cursor-pointer border-stone-200 bg-white"
        aria-label="Toggle theme"
      />
    );
  }

  const isDark =
    theme === "dark" || (theme === "system" && resolvedTheme === "dark");

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="grid h-9 w-9 place-items-center rounded-xl cursor-pointer border border-stone-200 bg-white text-stone-800 hover:border-accent-200 hover:text-accent-700 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-100 dark:hover:border-accent-400"
      aria-label="Toggle theme"
      title={isDark ? "Light mode" : "Dark mode"}
    >
      {isDark ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
    </button>
  );
}
