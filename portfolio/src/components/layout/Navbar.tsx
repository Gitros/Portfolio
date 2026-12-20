"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import Container from "./Container";
import LanguageSwitch from "./LanguageSwitch";
import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";
import type { Locale } from "@/i18n/locales";
import { getMessages } from "@/i18n/messages";
import { cn } from "@/lib/cn";

const STATIONS = [
  "start",
  "experience",
  "projects",
  "skills",
  "about",
  "contact",
] as const;

const PROJECTS = STATIONS.indexOf("projects");

/** o ile px lina zwisa między stacjami */
const SAG = 7;

/**
 * Pozycja wagonika wg scrolla: 0 = start, 1 = doświadczenie, 1.5 = w połowie drogi do kolejnej.
 * Przez większość sekcji wagonik stoi na stacji i rusza dopiero pod jej koniec.
 */
function readPosition(): number | null {
  // 404: wagonik utknął w kadrze na stronie, więc w menu go nie ma
  if (document.querySelector("[data-not-found]")) return null;

  const tops = STATIONS.map(
    (id) =>
      document.getElementById(id)?.getBoundingClientRect().top ?? Number.NaN,
  );
  // podstrona projektu: nie ma tu sekcji, więc wagonik czeka na stacji „Projekty”
  if (tops.some(Number.isNaN)) return PROJECTS;

  const root = document.documentElement;
  if (window.scrollY + window.innerHeight >= root.scrollHeight - 4) {
    return STATIONS.length - 1;
  }

  const eye = window.innerHeight * 0.4;
  const i = Math.max(0, tops.findLastIndex((top) => top <= eye));
  if (i === STATIONS.length - 1) return i;

  // przejazd trwa pół ekranu scrolla, bez względu na długość sekcji
  const distance = Math.min(window.innerHeight / 2, tops[i + 1] - tops[i]);
  const ride = Math.max(0, 1 - (tops[i + 1] - eye) / distance);
  return i + ride * ride * (3 - 2 * ride);
}

/**
 * Next nie przewija, gdy adres ma już ten sam #hash, więc drugie kliknięcie
 * w tę samą stację nic by nie zrobiło. Na stronie głównej przewijamy sami.
 */
function goTo(e: MouseEvent, id: string, onJump?: (station: number) => void) {
  const section = document.getElementById(id);
  if (!section || e.ctrlKey || e.metaKey || e.shiftKey) return;
  e.preventDefault();
  onJump?.(STATIONS.indexOf(id as (typeof STATIONS)[number]));
  section.scrollIntoView();
  if (window.location.hash !== `#${id}`) {
    window.history.pushState(null, "", `#${id}`);
  }
}

export default function Navbar({ locale }: Readonly<{ locale: Locale }>) {
  const m = getMessages(locale);
  const [open, setOpen] = useState(false);
  // na podstronie projektu od razu świeci się stacja „Projekty”
  const pathname = usePathname();
  const [active, setActive] = useState(pathname.includes("/projects/") ? PROJECTS : 0);

  const trackRef = useRef<HTMLDivElement>(null);
  const ropeRef = useRef<SVGPathElement>(null);
  const cabinRef = useRef<SVGSVGElement>(null);
  /** przy skoku z menu wagonik jedzie prosto do celu, zamiast skakać razem ze scrollem */
  const jumpRef = useRef<{ station: number; until: number } | null>(null);
  const jumpTo = useRef<(station: number) => void>(() => {});

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let xs: number[] = [];
    let frame = 0;

    const moveCabin = () => {
      frame = 0;
      const jump = jumpRef.current;
      if (jump && performance.now() > jump.until) endJump();
      const pos = jumpRef.current ? jumpRef.current.station : readPosition();
      if (pos === null) {
        if (cabinRef.current) cabinRef.current.style.opacity = "0";
        setActive(-1);
        return;
      }
      const i = Math.min(Math.floor(pos), xs.length - 2);
      const t = pos - i;
      const x = xs[i] + (xs[i + 1] - xs[i]) * t;
      const y = 4 * SAG * t * (1 - t);
      if (cabinRef.current) {
        cabinRef.current.style.transform = `translate(${x}px, ${y}px)`;
        cabinRef.current.style.opacity = "1";
      }
      setActive(Math.round(pos));
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(moveCabin);
    };

    let jumpTimer = 0;
    function endJump() {
      jumpRef.current = null;
      if (cabinRef.current) cabinRef.current.style.transition = "";
    }
    jumpTo.current = (station) => {
      if (station < 0) return;
      jumpRef.current = { station, until: performance.now() + 1200 };
      if (cabinRef.current) {
        cabinRef.current.style.transition = "transform 700ms cubic-bezier(0.4, 0, 0.2, 1)";
      }
      setActive(station);
      schedule();
      window.clearTimeout(jumpTimer);
      jumpTimer = window.setTimeout(() => {
        endJump();
        schedule();
      }, 1250);
    };
    const onScrollEnd = () => {
      if (!jumpRef.current) return;
      // wagonik musi zdążyć dojechać, zanim znów pójdzie za scrollem
      window.setTimeout(() => {
        endJump();
        schedule();
      }, 250);
    };

    const measure = () => {
      const left = track.getBoundingClientRect().left;
      xs = [...track.querySelectorAll("[data-station]")].map((el) => {
        const r = el.getBoundingClientRect();
        return r.left + r.width / 2 - left;
      });
      // parabola między stacjami, ta sama co w moveCabin
      const spans = xs
        .slice(1)
        .map((x, i) => `Q${(xs[i] + x) / 2} ${1 + 2 * SAG} ${x} 1`)
        .join("");
      ropeRef.current?.setAttribute("d", `M${xs[0]} 1${spans}`);
      schedule();
    };

    const ro = new ResizeObserver(measure);
    ro.observe(track);
    ro.observe(document.body);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("scrollend", onScrollEnd);
    return () => {
      ro.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("scrollend", onScrollEnd);
      window.clearTimeout(jumpTimer);
      cancelAnimationFrame(frame);
    };
  }, [locale, pathname]);

  return (
    <header
      data-site-header
      className="sticky top-0 z-50 border-b-4 border-coal bg-sky pt-[env(safe-area-inset-top)] text-white">
      <Container className="relative flex h-[5.25rem] items-start justify-between gap-6 pt-2.5 lg:h-20 lg:items-center lg:pt-0">
        <Logo href={`/${locale}`} />

        {/* trasa: lina ze stacjami, wagonik jedzie razem ze scrollem */}
        <nav
          aria-label={locale === "pl" ? "Sekcje strony" : "Page sections"}
          className="absolute inset-x-5 bottom-1 pointer-events-none sm:inset-x-8 lg:pointer-events-auto lg:static lg:max-w-[45rem] lg:flex-1"
        >
          <div ref={trackRef} className="relative pb-5">
            <ul className="flex justify-between">
              {STATIONS.map((id, i) => (
                <li
                  key={id}
                  className="relative flex w-2 justify-center lg:w-auto"
                >
                  <Link
                    href={`/${locale}#${id}`}
                    onClick={(e) => goTo(e, id, jumpTo.current)}
                    aria-current={active === i ? "location" : undefined}
                    className={cn(
                      "pointer-events-auto text-[0.9375rem] font-bold transition-colors",
                      // telefon: niewidoczne pole 44 px na kropce stacji
                      "absolute left-1/2 top-full z-10 h-11 w-11 -translate-x-1/2 -translate-y-1/2",
                      "lg:static lg:h-auto lg:w-auto lg:translate-x-0 lg:translate-y-0 lg:px-2 lg:py-2 lg:hover:text-orange",
                      active === i ? "lg:text-orange" : "lg:text-white",
                    )}
                  >
                    <span className="sr-only lg:not-sr-only">{m.nav[id]}</span>
                  </Link>
                  <span
                    data-station
                    aria-hidden="true"
                    className={cn(
                      "absolute left-1/2 top-full h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full",
                      active === i ? "bg-orange" : "bg-white",
                    )}
                  />
                </li>
              ))}
            </ul>

            <svg
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 left-0 h-5 w-full overflow-visible"
            >
              <path
                ref={ropeRef}
                fill="none"
                stroke="#fff"
                strokeOpacity="0.6"
                strokeWidth="1.5"
              />
            </svg>

            <svg
              ref={cabinRef}
              aria-hidden="true"
              viewBox="0 0 22 24"
              className="pointer-events-none absolute bottom-0 left-0 -mb-1 -ml-[11px] h-6 w-[22px] opacity-0"
            >
              <path d="M11 0v7" stroke="#fff" strokeWidth="2" />
              <rect x="1" y="6" width="20" height="17" rx="5" fill="#ff9233" />
              <path
                d="M4 11.5a2.5 2.5 0 0 1 2.5-2.5H10v7H4zM12 9h3.500a2.500 2.500 0 0 1 2.500 2.500V16h-6z"
                fill="#1c1030"
              />
            </svg>
          </div>
        </nav>

        <div className="flex items-center gap-1">
          <LanguageSwitch locale={locale} />
          <ThemeToggle locale={locale} />
          <button
            type="button"
            className="min-h-11 rounded-xl px-3 text-base font-bold hover:text-orange lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? (locale === "pl" ? "Zamknij" : "Close") : "Menu"}
          </button>
        </div>
      </Container>

      {/* menu zawsze jest w DOM, żeby mogło się wysuwać; zamknięte jest inert */}
      <div
        id="mobile-menu"
        inert={!open}
        className={cn(
          "absolute inset-x-0 top-full origin-top bg-sky pb-8 shadow-[0_1.5rem_2rem_-1rem_rgb(20_8_40/0.5)] transition-[opacity,transform,visibility] duration-300 ease-out lg:hidden",
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-3 opacity-0",
        )}
      >
        <Container>
          <ul>
            {STATIONS.slice(1).map((id, i) => (
              <li
                key={id}
                className={cn(
                  "border-t border-white/20 transition-[opacity,transform] duration-300 ease-out",
                  open ? "translate-x-0 opacity-100" : "-translate-x-4 opacity-0",
                )}
                style={{ transitionDelay: open ? `${60 + i * 45}ms` : "0ms" }}
              >
                <Link
                  href={`/${locale}#${id}`}
                  onClick={(e) => {
                    setOpen(false);
                    goTo(e, id, jumpTo.current);
                  }}
                  className="display block py-4 text-3xl hover:text-orange"
                >
                  {m.nav[id]}
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </div>
    </header>
  );
}
