import { existsSync } from "node:fs";
import { join } from "node:path";
import type { Locale } from "@/i18n/locales";

/** adres strony: do linków w podglądzie (Open Graph), sitemapy i hreflang */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://portfolio-rosy-iota-29.vercel.app"
).replace(/\/$/, "");

export const siteName = "Jakub Owczarek";

export const siteDescription: Record<Locale, string> = {
  pl: "Full-stack Developer (.NET). Tworzę aplikacje webowe w software housie Ideo, mam certyfikat Azure AZ-104. Projekty, doświadczenie i kontakt.",
  en: "Full-stack Developer (.NET). I build web applications at the Ideo software house and I'm Azure AZ-104 certified. Projects, experience and contact.",
};

/** obrazek podglądu linku (LinkedIn, Messenger itd.), generowany ze zdjęcia z hero */
export const ogImage = {
  url: "/og.jpg",
  width: 1200,
  height: 630,
  alt: "Jakub Owczarek, Full-stack Developer (.NET)",
};

/** canonical + hreflang dla ścieżki bez prefiksu języka, np. "" albo "/projects/x" */
export function localeAlternates(path: string, locale?: Locale) {
  return {
    ...(locale ? { canonical: `/${locale}${path}` } : {}),
    languages: {
      pl: `/pl${path}`,
      en: `/en${path}`,
      "x-default": `/pl${path}`,
    },
  };
}

/**
 * CV w PDF: wrzuć pliki do public/cv/ pod tymi nazwami,
 * a przycisk „Pobierz CV” pojawi się sam przy następnym buildzie.
 * Jeśli jest tylko jedna wersja językowa, użyjemy jej w obu.
 */
const cvFiles: Record<Locale, string> = {
  pl: "/cv/Jakub_Owczarek_CV_PL.pdf",
  en: "/cv/Jakub_Owczarek_CV_EN.pdf",
};

function publicFileExists(path: string) {
  return existsSync(join(process.cwd(), "public", path));
}

export function getCvHref(locale: Locale): string | null {
  const other: Locale = locale === "pl" ? "en" : "pl";
  if (publicFileExists(cvFiles[locale])) return cvFiles[locale];
  if (publicFileExists(cvFiles[other])) return cvFiles[other];
  return null;
}
