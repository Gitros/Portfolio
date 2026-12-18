import { Flag } from "lucide-react";
import type { Locale } from "@/i18n/locales";
import { cn } from "@/lib/cn";
import Gondola from "./Gondola";
import { isDashedSegment, routeStops } from "./stops";
import RouteLink from "./RouteLink";

/**
 * Pozioma lina ze wszystkimi stacjami trasy, na ciemnym tle (bg-sky).
 * Wagonik wisi przy bieżącej stacji. Na telefonie zamiast nazw są numery,
 * a pełną nazwę ma tylko bieżąca stacja.
 */
export default function RouteLine({
  currentKey,
  locale,
  className,
}: Readonly<{ currentKey: string; locale: Locale; className?: string }>) {
  const t = (pl: string, en: string) => (locale === "pl" ? pl : en);
  const stops = routeStops(locale);
  const currentIndex = stops.findIndex((s) => s.key === currentKey);
  const count = stops.length;

  return (
    <ol
      className={cn("relative grid", className)}
      style={{ gridTemplateColumns: `repeat(${count}, minmax(0, 1fr))` }}
    >
      {/* svg nie rozciąga się przez left/right, więc rozciąga go otaczający div */}
      <div
        aria-hidden="true"
        className="absolute top-1 h-6"
        style={{ left: `${50 / count}%`, right: `${50 / count}%` }}
      >
        <svg viewBox="0 0 300 24" preserveAspectRatio="none" className="h-full w-full overflow-visible">
          {Array.from({ length: count - 1 }, (_, i) => {
            const step = 300 / (count - 1);
            const dashed = isDashedSegment(stops, i);
            return (
              <path
                key={i}
                d={`M${step * i} 2Q${step * i + step / 2} 22 ${step * (i + 1)} 2`}
                fill="none"
                stroke="#fff"
                strokeOpacity={dashed ? 0.4 : 0.6}
                strokeWidth="2"
                strokeDasharray={dashed ? "6 6" : undefined}
                vectorEffect="non-scaling-stroke"
              />
            );
          })}
        </svg>
      </div>

      {stops.map((stop, i) => {
        const current = stop.key === currentKey;
        const number = String(i + 1);
        return (
          <li key={stop.key} className="relative flex flex-col items-center text-center">
            <span
              aria-hidden="true"
              className={cn(
                "relative z-10 h-3 w-3 rounded-full",
                current && "bg-orange",
                !current && stop.kind === "building" && "border-2 border-dashed border-white/70 bg-sky",
                !current && stop.kind !== "building" && "bg-white",
              )}
            />
            {current ? (
              <Gondola className="-mt-0.5 h-9 w-8" />
            ) : stop.kind === "end" ? (
              <Flag aria-hidden="true" className="mt-1.5 h-5 w-5 text-white/80" />
            ) : (
              <span aria-hidden="true" className="h-[2.125rem]" />
            )}
            {stop.kind === "end" && !current && <span aria-hidden="true" className="h-2" />}

            {stop.href ? (
              <RouteLink
                href={stop.href}
                direction={i < currentIndex ? "prev" : "next"}
                aria-current={current ? "page" : undefined}
                className={cn(
                  "mt-3 px-1 text-[0.8125rem] font-bold leading-tight sm:text-base",
                  current
                    ? "text-orange"
                    : "text-white/80 underline decoration-white/30 underline-offset-4 hover:text-white hover:decoration-orange",
                )}
              >
                {current ? (
                  stop.title
                ) : (
                  <>
                    <span className="sm:hidden" aria-hidden="true">
                      {number}
                    </span>
                    <span className="sr-only sm:not-sr-only">{stop.title}</span>
                  </>
                )}
              </RouteLink>
            ) : (
              <span className="mt-3 px-1 text-[0.8125rem] font-bold leading-tight text-white/60 sm:text-base">
                <span className="sm:hidden" aria-hidden="true">
                  {number}
                </span>
                <span className="sr-only sm:not-sr-only">{stop.title}</span>
                <span className="hidden text-sm font-normal sm:block">
                  {t("w budowie", "in progress")}
                </span>
              </span>
            )}
          </li>
        );
      })}
    </ol>
  );
}
