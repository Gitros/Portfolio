"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, type MouseEvent } from "react";
import type { Locale } from "@/i18n/locales";
import { locales } from "@/i18n/locales";

const STORAGE_KEY = "lang-switch-scroll";

/** Gdzie był użytkownik: sekcja na górze ekranu i ułamek jej wysokości. */
type SavedScroll = { path: string; id: string | null; ratio: number };

/**
 * Koniec przejścia między językami. Zmienna modułu, a nie ref: po zmianie języka
 * cały layout renderuje się od nowa i komponent może zostać zamontowany ponownie.
 */
let finishTransition: (() => void) | null = null;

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

function targetY(saved: SavedScroll): number {
  const section = saved.id ? document.getElementById(saved.id) : null;
  if (section) {
    return section.getBoundingClientRect().top + window.scrollY + saved.ratio * section.offsetHeight;
  }
  return saved.ratio * (document.documentElement.scrollHeight - window.innerHeight);
}

/**
 * Przywraca miejsce na stronie po zmianie języka. Zwraca funkcję sprzątającą.
 * Pozycję ustawiamy od razu i jeszcze kilka razy w pierwszej sekundzie, bo przy pierwszej
 * zmianie (bez danych w pamięci podręcznej) strona może się jeszcze dokładać i przesuwać.
 */
function restoreScroll(pathname: string): () => void {
  const raw = sessionStorage.getItem(STORAGE_KEY);
  if (!raw) return () => {};

  let saved: SavedScroll;
  try {
    saved = JSON.parse(raw) as SavedScroll;
  } catch {
    sessionStorage.removeItem(STORAGE_KEY);
    return () => {};
  }
  if (saved.path !== pathname) return () => {};
  sessionStorage.removeItem(STORAGE_KEY);

  let stopped = false;
  const stop = () => (stopped = true);
  const apply = () => {
    if (!stopped) window.scrollTo({ top: Math.round(targetY(saved)), behavior: "instant" });
  };

  apply();
  const frame = requestAnimationFrame(apply);
  const timers = [120, 350, 700].map((ms) => window.setTimeout(apply, ms));
  const events = ["wheel", "touchstart", "keydown"] as const;
  events.forEach((ev) => window.addEventListener(ev, stop, { passive: true }));

  return () => {
    cancelAnimationFrame(frame);
    timers.forEach((t) => window.clearTimeout(t));
    events.forEach((ev) => window.removeEventListener(ev, stop));
  };
}

export default function LanguageSwitch({
  locale,
}: Readonly<{ locale: Locale }>) {
  const router = useRouter();
  const pathname = usePathname() || `/${locale}`;
  const nextLocale = locale === "pl" ? "en" : "pl";
  const label = nextLocale.toUpperCase();
  const title = nextLocale === "pl" ? "Zmień na PL" : "Switch to EN";
  const href = replaceLocale(pathname, nextLocale as (typeof locales)[number]);

  // druga wersja językowa pobrana zawczasu, żeby przejście nie czekało na sieć
  useEffect(() => {
    router.prefetch(href);
  }, [router, href]);

  // po zmianie języka wracamy w to samo miejsce strony i kończymy przejście
  useEffect(() => {
    const cleanup = restoreScroll(pathname);
    if (finishTransition) {
      // nowy język to nowy layout: React czyści atrybuty <html>, więc klasa przejścia znika
      document.documentElement.classList.add("lang-vt");
      finishTransition();
      finishTransition = null;
    }
    return cleanup;
  }, [pathname]);

  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    saveScroll(href);
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!document.startViewTransition || reduced) return; // zwykły Link bez animacji

    e.preventDefault();
    const root = document.documentElement;
    root.classList.add("lang-vt");
    const transition = document.startViewTransition(
      () =>
        new Promise<void>((resolve) => {
          finishTransition = resolve;
          router.push(href, { scroll: false });
          // zabezpieczenie: strona nie może zostać zamrożona, gdyby nawigacja się nie udała
          window.setTimeout(resolve, 3000);
        }),
    );
    transition.finished.finally(() => root.classList.remove("lang-vt"));
  };

  return (
    <Link
      href={href}
      scroll={false}
      onClick={onClick}
      className="grid h-11 w-11 place-items-center rounded-xl text-base font-bold text-white hover:text-orange"
      aria-label={title}
      title={title}
    >
      {label}
    </Link>
  );
}
