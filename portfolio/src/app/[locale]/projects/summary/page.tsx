import type { Metadata } from "next";
import RouteSummary from "@/components/projects/RouteSummary";
import type { Locale } from "@/i18n/locales";
import { isLocale } from "@/i18n/locales";
import { localeAlternates, ogImage, siteName } from "@/lib/site";

/* Stacja końcowa trasy projektów. Statyczny segment ma pierwszeństwo przed [id]. */

const copy = {
  pl: {
    title: "Podsumowanie trasy",
    description: "Wszystkie projekty na jednej stronie: po co powstały, co mi dały i jakie technologie wracały.",
  },
  en: {
    title: "Route summary",
    description: "All projects on one page: why they were built, what they gave me and which technologies kept coming back.",
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "pl";
  const { title, description } = copy[locale];

  return {
    title,
    description,
    alternates: localeAlternates("/projects/summary", locale),
    openGraph: {
      type: "website",
      siteName,
      title: `${title} | ${siteName}`,
      description,
      url: `/${locale}/projects/summary`,
      locale: locale === "pl" ? "pl_PL" : "en_US",
      images: [ogImage],
    },
  };
}

export default async function SummaryPage({
  params,
}: Readonly<{ params: Promise<{ locale: string }> }>) {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "pl";

  return (
    <main>
      <RouteSummary locale={locale} />
    </main>
  );
}
