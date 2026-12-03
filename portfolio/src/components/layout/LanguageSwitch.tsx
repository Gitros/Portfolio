"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Locale } from "@/i18n/locales";
import { locales } from "@/i18n/locales";

function replaceLocale(pathname: string, nextLocale: Locale) {
  const parts = pathname.split("/");
  // parts[0] = "" ; parts[1] = locale
  if (parts.length >= 2) parts[1] = nextLocale;
  return parts.join("/") || `/${nextLocale}`;
}

export default function LanguageSwitch({
  locale,
}: Readonly<{ locale: Locale }>) {
  const pathname = usePathname() || `/${locale}`;
  const nextLocale = locale === "pl" ? "en" : "pl";
  const label = nextLocale.toUpperCase();
  const title = nextLocale === "pl" ? "Zmień na PL" : "Switch to EN";

  return (
    <Link
      href={replaceLocale(pathname, nextLocale as (typeof locales)[number])}
      className="grid h-9 w-9 place-items-center rounded-xl border border-stone-200 bg-white text-[11px] font-extrabold tracking-widest text-stone-800 hover:border-accent-200 hover:text-accent-700 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-100 dark:hover:border-accent-400"
      aria-label={title}
      title={title}
    >
      {label}
    </Link>
  );
}
