"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, type MouseEvent, type ReactNode } from "react";

/** Koniec przejścia: wołany, gdy nowa strona jest już na ekranie. */
let finishTransition: (() => void) | null = null;

const SCROLL_MS = 450;

/** Przewija na górę w stałym czasie, więc nawet z końca długiego wpisu trwa to chwilę. */
function scrollToTop(): Promise<void> {
  const start = window.scrollY;
  if (start < 80) return Promise.resolve();

  return new Promise((resolve) => {
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      window.scrollTo({ top: 0, behavior: "instant" });
      resolve();
    };
    // w karcie w tle klatki animacji stoją, więc po czasie animacji kończymy i tak
    const fallback = window.setTimeout(finish, SCROLL_MS + 150);

    const t0 = performance.now();
    const step = (now: number) => {
      if (done) return;
      const p = Math.min(1, (now - t0) / SCROLL_MS);
      const eased = p < 0.5 ? 4 * p * p * p : 1 - (-2 * p + 2) ** 3 / 2;
      window.scrollTo({ top: Math.round(start * (1 - eased)), behavior: "instant" });
      if (p < 1) requestAnimationFrame(step);
      else {
        window.clearTimeout(fallback);
        finish();
      }
    };
    requestAnimationFrame(step);
  });
}

/**
 * Link między stacjami trasy: zamiast przeskoku strona płynnie wraca na górę,
 * a potem stary wpis przenika w nowy. Bez obsługi View Transitions albo przy
 * ograniczonym ruchu działa jak zwykły link.
 */
export default function RouteLink({
  href,
  className,
  children,
  ...rest
}: Readonly<{
  href: string;
  className?: string;
  children: ReactNode;
  "aria-current"?: "page";
}>) {
  const router = useRouter();
  const pathname = usePathname();

  // nowa strona wyrenderowana: kończymy przejście
  useEffect(() => {
    finishTransition?.();
    finishTransition = null;
  }, [pathname]);

  const onClick = async (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    if (href === pathname) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !document.startViewTransition) return; // zwykła nawigacja

    e.preventDefault();
    router.prefetch(href);
    await scrollToTop();

    const root = document.documentElement;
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
    transition.finished.finally(() => root.classList.remove("page-vt"));
  };

  return (
    <Link href={href} onClick={onClick} className={className} {...rest}>
      {children}
    </Link>
  );
}
