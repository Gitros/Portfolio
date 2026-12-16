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
      className="grid h-11 w-11 place-items-center rounded-xl text-base font-bold text-white hover:text-orange"
      aria-label={title}
      title={title}
    >
      {label}
    </Link>
  );
}
