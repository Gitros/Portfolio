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
      className="mt-20 bg-sky py-14 text-white lg:mt-28 lg:py-20"
    >
      <Container>
        <p className="font-mono text-[0.875rem] font-bold uppercase tracking-wider text-orange">
          {t("Trasa projektów", "Project route")}
        </p>
        <p className="display mt-2 text-3xl sm:text-4xl">
          {t(`Stacja ${index + 1} z ${stopCount}`, `Stop ${index + 1} of ${stopCount}`)}
        </p>

        <RouteLine currentKey={currentId} locale={locale} className="mt-10" />

        {/* poprzednia / następna stacja; za ostatnim projektem czeka podsumowanie */}
        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {prev ? (
            <StopCard
              href={href(prev.id)}
              label={t("Poprzednia stacja", "Previous stop")}
              title={prev.title}
              direction="prev"
            />
          ) : (
            <p className="flex items-center rounded-2xl border-2 border-dashed border-white/20 p-5 text-white/70">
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
        "group flex items-center gap-4 rounded-2xl border-2 border-white/25 p-5 transition-colors hover:border-white hover:bg-white hover:text-coal",
        next && "justify-end text-right",
      )}
    >
      {!next && (
        <ArrowLeft className="h-6 w-6 shrink-0 text-orange transition-transform group-hover:-translate-x-1" />
      )}
      <span>
        <span className="block text-sm opacity-75">{label}</span>
        <span className="display block text-2xl">{title}</span>
      </span>
      {next && (
        <ArrowRight className="h-6 w-6 shrink-0 text-orange transition-transform group-hover:translate-x-1" />
      )}
    </RouteLink>
  );
}
