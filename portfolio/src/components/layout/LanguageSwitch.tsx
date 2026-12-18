"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import type { Locale } from "@/i18n/locales";
import { locales } from "@/i18n/locales";

const STORAGE_KEY = "lang-switch-scroll";

/** Gdzie był użytkownik: sekcja na górze ekranu i ułamek jej wysokości. */
type SavedScroll = { path: string; id: string | null; ratio: number };

function replaceLocale(pathname: string, nextLocale: Locale) {
  const parts = pathname.split("/");
  // parts[0] = "" ; parts[1] = locale
  if (parts.length >= 2) parts[1] = nextLocale;
  return parts.join("/") || `/${nextLocale}`;
}

/**
 * Teksty w drugim języku mają inną długość, więc samo scrollY przesunęłoby widok.
 * Zapamiętujemy sekcję widoczną u góry i to, jak daleko w nią zjechano.
 */
function saveScroll(targetPath: string) {
  const y = window.scrollY;
  const sections = Array.from(document.querySelectorAll<HTMLElement>("section[id]"));
  const current = sections.findLast((s) => s.getBoundingClientRect().top <= 1);

  let saved: SavedScroll;
  if (current) {
    const top = current.getBoundingClientRect().top + y;
    saved = { path: targetPath, id: current.id, ratio: (y - top) / current.offsetHeight };
  } else {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    saved = { path: targetPath, id: null, ratio: max > 0 ? y / max : 0 };
  }
  sessionStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
}

function restoreScroll(pathname: string) {
  const raw = sessionStorage.getItem(STORAGE_KEY);
  if (!raw) return;
  sessionStorage.removeItem(STORAGE_KEY);

  let saved: SavedScroll;
  try {
    saved = JSON.parse(raw) as SavedScroll;
  } catch {
    return;
  }
  if (saved.path !== pathname) return;

  const section = saved.id ? document.getElementById(saved.id) : null;
  let y: number;
  if (section) {
    y = section.getBoundingClientRect().top + window.scrollY + saved.ratio * section.offsetHeight;
  } else {
    y = saved.ratio * (document.documentElement.scrollHeight - window.innerHeight);
  }
  window.scrollTo({ top: Math.round(y), behavior: "instant" });
}

export default function LanguageSwitch({
  locale,
}: Readonly<{ locale: Locale }>) {
  const pathname = usePathname() || `/${locale}`;
  const nextLocale = locale === "pl" ? "en" : "pl";
  const label = nextLocale.toUpperCase();
  const title = nextLocale === "pl" ? "Zmień na PL" : "Switch to EN";
  const href = replaceLocale(pathname, nextLocale as (typeof locales)[number]);

  // po zmianie języka wracamy w to samo miejsce strony
  useEffect(() => {
    const frame = requestAnimationFrame(() => restoreScroll(pathname));
    return () => cancelAnimationFrame(frame);
  }, [pathname]);

  return (
    <Link
      href={href}
      scroll={false}
      onClick={() => saveScroll(href)}
      className="grid h-11 w-11 place-items-center rounded-xl text-base font-bold text-white hover:text-orange"
      aria-label={title}
      title={title}
    >
      {label}
    </Link>
  );
}
