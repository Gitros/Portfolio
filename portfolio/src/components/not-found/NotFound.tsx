"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useParams, usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import Container from "@/components/layout/Container";
import type { Locale } from "@/i18n/locales";
import { cn } from "@/lib/cn";
import StuckCabin from "./StuckCabin";

/** tyle trwa odjazd wagonika z kadru (.cabin-away w globals.css) */
const DEPARTURE_MS = 800;

function readable(pathname: string) {
  try {
    return decodeURIComponent(pathname);
  } catch {
    return pathname; // adres z uszkodzonym kodowaniem, np. /pl/%E0
  }
}

/**
 * Strona 404 jako kadr komiksu: wagonik utknął między stacjami, a obok leży
 * zgłoszenie z pytaniem, dokąd go wysłać. Po wyborze wagonik rusza i zmienia się strona.
 * not-found nie dostaje params, więc język bierzemy z adresu po stronie klienta.
 */
export default function NotFound() {
  const locale: Locale = useParams().locale === "en" ? "en" : "pl";
  const t = (pl: string, en: string) => (locale === "pl" ? pl : en);
  const pathname = usePathname();
  const router = useRouter();
  const [departing, setDeparting] = useState(false);
  const timer = useRef(0);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const depart = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    e.preventDefault();
    setDeparting(true);
    // kolejne kliknięcie w trakcie odjazdu tylko zmienia cel
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => router.push(href), DEPARTURE_MS);
  };

  const stops = [
    {
      href: `/${locale}`,
      title: t("Na start", "To the start"),
      note: t("strona główna", "home page"),
    },
    {
      href: `/${locale}#projects`,
      title: t("Do projektów", "To the projects"),
      note: t("co i jak zbudowałem", "what I built and how"),
    },
    {
      href: `/${locale}#contact`,
      title: t("Do kontaktu", "To contact"),
      note: t("e-mail, GitHub, LinkedIn", "email, GitHub, LinkedIn"),
    },
  ];

  return (
    <main
      data-not-found
      className="relative isolate overflow-hidden bg-sky lg:min-h-[calc(100svh-5rem)]"
    >
      <div aria-hidden="true" className="halftone absolute inset-0 -z-10" />

      <Container className="grid items-center py-6 sm:py-10 lg:min-h-[inherit] lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]">
        <div aria-hidden="true" className="relative">
          <StuckCabin departing={departing} className="block w-full" />

          <p className="absolute left-[5%] top-[5%] hidden -rotate-1 border-[3px] border-coal bg-[#ffe3bf] px-3 py-1 font-bold text-coal sm:block lg:text-[0.875rem] xl:text-base">
            {t("Tymczasem gdzieś nad Tamizą…", "Meanwhile, somewhere over the Thames…")}
          </p>

          <p className="absolute left-[61%] top-[21%] w-max max-w-[29%] rounded-[1.25rem] border-[3px] border-coal bg-white px-3 py-1.5 text-center text-[0.875rem] font-bold leading-tight text-coal sm:px-4 sm:py-2.5 sm:text-lg sm:leading-tight lg:text-base lg:leading-tight xl:text-lg xl:leading-tight">
            {departing
              ? t("No to jedziemy!", "Here we go!")
              : t("Halo? Tu miała być stacja!", "Hello? There was meant to be a stop!")}
            {/* ogonek dymka: bez górnej kreski, żeby łączył się z dymkiem */}
            <svg viewBox="0 0 30 26" className="absolute -bottom-[1.35rem] left-4 h-6 w-7">
              <path d="M6 0L2 23L25 0" fill="#fff" stroke="#1c1030" strokeWidth="3" strokeLinejoin="round" />
              <path d="M7.500 -2H23V2H7z" fill="#fff" />
            </svg>
          </p>
        </div>

        <div className="relative z-10 mt-4 border-[5px] border-coal bg-white text-coal shadow-[0_0_0_5px_#fff,14px_14px_0_5px_#1c1030] max-lg:mx-1.5 max-lg:mb-5 lg:-ml-9 lg:mt-0 xl:-ml-14 lg:rotate-1">
          <p className="flex flex-wrap items-baseline justify-between gap-x-4 border-b-[5px] border-coal bg-[#ff9233] px-5 py-2.5 font-bold sm:px-7">
            <span>{t("Zgłoszenie nr 404", "Call no. 404")}</span>
            <span className="max-w-full truncate font-mono text-[0.875rem]">
              {readable(pathname)}
            </span>
          </p>

          <div className="px-5 py-6 sm:px-7 sm:py-8">
            <h1 className="display text-[clamp(2.25rem,4vw,3.5rem)]">
              {t("Nie ma takiej stacji.", "There's no such stop.")}
            </h1>
            <p className="mt-4 text-pretty">
              {t(
                "Link jest nieaktualny albo w adres wkradła się literówka, więc wagonik utknął w trasie. Dokąd go wysłać?",
                "The link is out of date or the address has a typo, so the cabin got stuck on the way. Where should it go?",
              )}
            </p>

            <ul className="mt-6 space-y-3.5">
              {stops.map(({ href, title, note }) => (
                <li key={href}>
                  <Link
                    href={href}
                    onClick={(e) => depart(e, href)}
                    className={cn(
                      "group flex min-h-14 items-center justify-between gap-4 border-[3px] border-coal bg-[#f3edfb] px-4 py-2",
                      "shadow-[5px_5px_0_#1c1030] transition-[transform,box-shadow,background-color] duration-150",
                      "hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#ff9233] hover:shadow-[7px_7px_0_#1c1030]",
                      "active:translate-x-1 active:translate-y-1 active:shadow-[1px_1px_0_#1c1030]",
                      "focus-visible:outline-[#5b21b6]",
                    )}
                  >
                    <span className="leading-tight">
                      <span className="block text-lg font-bold leading-tight">{title}</span>
                      <span className="text-[0.9375rem]">{note}</span>
                    </span>
                    <ArrowRight
                      aria-hidden="true"
                      strokeWidth={3}
                      className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </main>
  );
}
