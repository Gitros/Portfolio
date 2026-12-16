import type { Metadata } from "next";
import { Cabin, Red_Hat_Mono } from "next/font/google";
import "../globals.css";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import ThemeProvider from "@/components/providers/ThemeProvider";
import type { Locale } from "@/i18n/locales";
import { isLocale, locales } from "@/i18n/locales";
import {
  localeAlternates,
  ogImage,
  siteDescription,
  siteName,
  siteUrl,
} from "@/lib/site";
import { ReactNode } from "react";

// Cabin: krój z rodziny Johnstona, czyli liter londyńskiego transportu
const cabin = Cabin({
  subsets: ["latin", "latin-ext"],
  axes: ["wdth"],
  variable: "--font-cabin",
});

const redHatMono = Red_Hat_Mono({
  subsets: ["latin", "latin-ext"],
  variable: "--font-red-hat-mono",
});

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "pl";
  const title = `${siteName} | Full-stack Developer (.NET)`;

  return {
    metadataBase: new URL(siteUrl),
    title: { default: title, template: `%s | ${siteName}` },
    description: siteDescription[locale],
    alternates: localeAlternates("", locale),
    openGraph: {
      type: "website",
      siteName,
      title,
      description: siteDescription[locale],
      url: `/${locale}`,
      locale: locale === "pl" ? "pl_PL" : "en_US",
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: siteDescription[locale],
      images: [ogImage.url],
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "pl";

  return (
    <html
      lang={locale}
      data-scroll-behavior="smooth"
      className={`${cabin.variable} ${redHatMono.variable}`}
      suppressHydrationWarning
    >
      <body className="font-sans">
        <ThemeProvider>
          <Navbar locale={locale} />
          {children}
          <Footer locale={locale} />
        </ThemeProvider>
      </body>
    </html>
  );
}
