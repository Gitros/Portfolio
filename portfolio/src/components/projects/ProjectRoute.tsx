import { ArrowLeft, ArrowRight } from "lucide-react";
import Container from "@/components/layout/Container";
import { upcoming } from "@/data/journey";
import { projects } from "@/data/projects";
import type { Locale } from "@/i18n/locales";
import { cn } from "@/lib/cn";
import RouteLine from "./route/RouteLine";
import { routeStops, summaryHref } from "./route/stops";
import RouteLink, { type RideDirection } from "./route/RouteLink";

/**
 * Stopka podstrony projektu w motywie kolejki: lina ze wszystkimi stacjami
 * i przejście do poprzedniej / następnej. Za ostatnim projektem jest stacja
 * w budowie, a trasa kończy się stroną z podsumowaniem. Bez zapętlania.
 */
export default function ProjectRoute({
  currentId,
  locale,
}: Readonly<{ currentId: string; locale: Locale }>) {
  const t = (pl: string, en: string) => (locale === "pl" ? pl : en);
  const index = projects.findIndex((p) => p.id === currentId);
  const prev = index > 0 ? projects[index - 1] : null;
  const next = index < projects.length - 1 ? projects[index + 1] : null;
  const href = (id: string) => `/${locale}/projects/${id}`;
  const stopCount = routeStops(locale).length;

  return (
    <nav
      aria-label={t("Trasa projektów", "Project route")}
      className="relative isolate mt-20 border-t-4 border-coal bg-sky py-14 text-white lg:mt-28 lg:py-20"
    >
      <div aria-hidden="true" className="halftone absolute inset-0 -z-10" />
      <Container>
        <p className="caption">
          {t("Trasa projektów", "Project route")}
        </p>
        <p className="display mt-4 text-3xl sm:text-4xl">
          {t(`Stacja ${index + 1} z ${stopCount}`, `Stop ${index + 1} of ${stopCount}`)}
        </p>

        <RouteLine currentKey={currentId} locale={locale} className="mt-10" />

        {/* poprzednia / następna stacja; za ostatnim projektem czeka podsumowanie */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {prev ? (
            <StopCard
              href={href(prev.id)}
              label={t("Poprzednia stacja", "Previous stop")}
              title={prev.title}
              direction="prev"
            />
          ) : (
            <p className="flex items-center border-4 border-dashed border-white/40 p-5 text-white/80">
              {t("Początek trasy", "Start of the route")}
            </p>
          )}
          {next ? (
            <StopCard
              href={href(next.id)}
              label={t("Następna stacja", "Next stop")}
              title={next.title}
              direction="next"
            />
          ) : (
            <StopCard
              href={summaryHref(locale)}
              label={t(
                `${upcoming.title} jeszcze w budowie, więc dalej:`,
                `${upcoming.title} is still being built, so next:`,
              )}
              title={t("Podsumowanie trasy", "Route summary")}
              direction="next"
            />
          )}
        </div>
      </Container>
    </nav>
  );
}

function StopCard({
  href,
  label,
  title,
  direction,
}: Readonly<{ href: string; label: string; title: string; direction: RideDirection }>) {
  const next = direction === "next";
  return (
    <RouteLink
      href={href}
      direction={direction}
      className={cn(
        "btn group gap-4 bg-white !p-5 text-coal hover:bg-[#ffe3bf]",
        next ? "!justify-end text-right" : "!justify-start",
      )}
    >
      {!next && (
        <ArrowLeft className="h-6 w-6 shrink-0 text-orange transition-transform group-hover:-translate-x-1" />
      )}
      <span>
        <span className="block text-sm font-normal">{label}</span>
        <span className="display block text-2xl">{title}</span>
      </span>
      {next && (
        <ArrowRight className="h-6 w-6 shrink-0 text-orange transition-transform group-hover:translate-x-1" />
      )}
    </RouteLink>
  );
}
