import type { Locale } from "@/i18n/locales";
import { cn } from "@/lib/cn";
import Gondola from "./Gondola";
import { isDashedSegment, routeStops } from "./stops";
import RouteLink from "./RouteLink";

/**
 * Pionowa lina trasy z boku wpisu (tylko na szerokim ekranie): wszystkie stacje
 * pod ręką, wagonik wisi przy bieżącym projekcie.
 */
export default function RouteRail({
  currentKey,
  locale,
}: Readonly<{ currentKey: string; locale: Locale }>) {
  const t = (pl: string, en: string) => (locale === "pl" ? pl : en);
  const stops = routeStops(locale);
  const currentIndex = stops.findIndex((s) => s.key === currentKey);

  return (
    <nav aria-label={t("Trasa projektów (boczna)", "Project route (side)")}>
      <p className="text-sm font-bold uppercase tracking-wider text-soft">
        {t("Trasa projektów", "Project route")}
      </p>

      <ol className="mt-5">
        {stops.map((stop, i) => {
          const current = stop.key === currentKey;
          const last = i === stops.length - 1;
          return (
            <li key={stop.key} className="relative pb-7 pl-8 last:pb-0">
              {/* odcinek liny do następnej stacji */}
              {!last && (
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute left-[0.3125rem] top-3 h-full border-l-2",
                    isDashedSegment(stops, i) ? "border-dashed border-soft/50" : "border-line",
                  )}
                />
              )}
              <span
                aria-hidden="true"
                className={cn(
                  "absolute left-0 top-[0.4375rem] z-10 h-3 w-3 rounded-full ring-4 ring-paper",
                  current && "bg-orange",
                  !current && stop.kind === "building" && "border-2 border-dashed border-soft bg-paper",
                  !current && stop.kind === "end" && "bg-ink",
                  !current && stop.kind === "project" && "bg-soft",
                )}
              />

              <span className="block font-mono text-[0.75rem] font-bold text-soft">
                {stop.kind === "end"
                  ? t("Stacja końcowa", "Final stop")
                  : `${t("Stacja", "Stop")} ${String(i + 1).padStart(2, "0")}`}
              </span>

              {stop.href ? (
                <RouteLink
                  href={stop.href}
                  direction={i < currentIndex ? "prev" : "next"}
                  aria-current={current ? "page" : undefined}
                  className={cn(
                    "mt-0.5 inline-flex items-center gap-2 font-bold leading-tight",
                    current
                      ? "text-orange"
                      : "underline decoration-line decoration-2 underline-offset-4 hover:text-link hover:decoration-orange",
                  )}
                >
                  {stop.title}
                  {current && <Gondola hanger="currentColor" className="h-6 w-5 text-soft" />}
                </RouteLink>
              ) : (
                <span className="mt-0.5 block font-bold leading-tight text-soft">
                  {stop.title}
                  <span className="block text-sm font-normal">{t("w budowie", "in progress")}</span>
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
