"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, type MouseEvent, type ReactNode } from "react";

/** Koniec przejścia: wołany, gdy nowa strona jest już wyrenderowana. */
let finishTransition: (() => void) | null = null;
/** Ostatnie przejście: przerwane przez kolejne nie może zdjąć mu klasy z <html>. */
let lastTransition: ViewTransition | null = null;

/** Kierunek jazdy po linie: następna stacja wjeżdża z prawej, poprzednia z lewej. */
export type RideDirection = "prev" | "next";

/**
 * Link między stacjami trasy: bieżąca strona odjeżdża w bok, a obok niej od razu
 * wjeżdża góra nowej. Powrót na górę chowa się w środku przejścia, więc całość
 * jest jednym ruchem (animacja w globals.css, `.page-vt`).
 * Bez obsługi View Transitions albo przy ograniczonym ruchu działa jak zwykły link.
 */
export default function RouteLink({
  href,
  direction,
  className,
  children,
  ...rest
}: Readonly<{
  href: string;
  direction: RideDirection;
  className?: string;
  children: ReactNode;
  "aria-current"?: "page";
}>) {
  const router = useRouter();
  const pathname = usePathname();

  // nowa strona wyrenderowana: ustawiamy ją od góry i puszczamy animację
  useEffect(() => {
    if (!finishTransition) return;
    // Next nie przewija, gdy początek strony mieści się w oknie; "instant" omija płynny scroll z CSS
    window.scrollTo({ top: 0, behavior: "instant" });
    finishTransition();
    finishTransition = null;
  }, [pathname]);

  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    if (href === pathname) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !document.startViewTransition) return; // zwykła nawigacja

    e.preventDefault();
    const root = document.documentElement;
    // szerokość bez paska przewijania i 1 px zakładki, żeby między stronami nie było szczeliny
    const width = root.clientWidth - 1;
    root.style.setProperty("--ride", `${direction === "next" ? width : -width}px`);
    root.style.setProperty("--ride-old-z", direction === "next" ? "0" : "1");
    root.classList.add("page-vt");

    const transition = document.startViewTransition(
      () =>
        new Promise<void>((resolve) => {
          finishTransition = resolve;
          router.push(href);
          // zabezpieczenie: strona nie może zostać zamrożona, gdyby nawigacja się nie udała
          window.setTimeout(resolve, 3000);
        }),
    );
    lastTransition = transition;
    // karta w tle albo kolejne przejście: przeglądarka pomija animację, nawigacja i tak działa
    transition.ready.catch(() => {});
    transition.finished.finally(() => {
      if (lastTransition === transition) root.classList.remove("page-vt");
    });
  };

  return (
    <Link href={href} onClick={onClick} className={className} {...rest}>
      {children}
    </Link>
  );
}
