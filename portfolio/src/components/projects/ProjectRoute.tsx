import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Container from "@/components/layout/Container";
import { journeys, upcoming } from "@/data/journey";
import { projects } from "@/data/projects";
import type { Locale } from "@/i18n/locales";
import { cn } from "@/lib/cn";

/**
 * Stopka podstrony projektu w motywie kolejki: projekty to stacje na jednej linie,
 * wagonik stoi na bieżącym, a pod spodem jest podsumowanie całej trasy.
 * Trasa ma początek i koniec, bez zapętlania.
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

  const technologies = new Set(projects.flatMap((p) => p.stack)).size;
  // ostatnia stacja to zapowiedź projektu w budowie
  const stops = projects.length + 1;

  return (
    <>
      <nav
        aria-label={t("Trasa projektów", "Project route")}
        className="mt-20 bg-sky py-14 text-white lg:mt-28 lg:py-20"
      >
        <Container>
          <p className="font-mono text-[0.875rem] font-bold uppercase tracking-wider text-orange">
            {t("Trasa projektów", "Project route")}
          </p>
          <p className="display mt-2 text-3xl sm:text-4xl">
            {t(
              `Stacja ${index + 1} z ${projects.length}`,
              `Stop ${index + 1} of ${projects.length}`,
            )}
          </p>

          {/* lina ze stacjami; wagonik wisi przy bieżącym projekcie */}
          <ol
            className="relative mt-10 grid"
            style={{ gridTemplateColumns: `repeat(${stops}, minmax(0, 1fr))` }}
          >
            {/* svg nie rozciąga się przez left/right, więc rozciąga go otaczający div */}
            <div
              aria-hidden="true"
              className="absolute top-1 h-6"
              style={{ left: `${50 / stops}%`, right: `${50 / stops}%` }}
            >
            <svg
              viewBox="0 0 300 24"
              preserveAspectRatio="none"
              className="h-full w-full overflow-visible"
            >
              {Array.from({ length: stops - 1 }, (_, i) => {
                const step = 300 / (stops - 1);
                const building = i === stops - 2;
                return (
                  <path
                    key={i}
                    d={`M${step * i} 2Q${step * i + step / 2} 22 ${step * (i + 1)} 2`}
                    fill="none"
                    stroke="#fff"
                    strokeOpacity={building ? 0.4 : 0.6}
                    strokeWidth="2"
                    strokeDasharray={building ? "6 6" : undefined}
                    vectorEffect="non-scaling-stroke"
                  />
                );
              })}
            </svg>
            </div>

            {projects.map((p, i) => {
              const current = i === index;
              return (
                <li key={p.id} className="relative flex flex-col items-center text-center">
                  <span
                    aria-hidden="true"
                    className={cn(
                      "relative z-10 h-3 w-3 rounded-full",
                      current ? "bg-orange" : "bg-white",
                    )}
                  />
                  {current ? (
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 22 24"
                      className="gondola -mt-0.5 h-9 w-8"
                    >
                      <path d="M11 0v7" stroke="#fff" strokeWidth="2" />
                      <rect x="1" y="6" width="20" height="17" rx="5" fill="#ff9233" />
                      <path
                        d="M4 11.5a2.5 2.5 0 0 1 2.5-2.5H10v7H4zM12 9h3.500a2.500 2.500 0 0 1 2.500 2.500V16h-6z"
                        fill="#1c1030"
                      />
                    </svg>
                  ) : (
                    <span aria-hidden="true" className="h-[2.125rem]" />
                  )}
                  <Link
                    href={href(p.id)}
                    aria-current={current ? "page" : undefined}
                    className={cn(
                      "mt-3 px-1 text-[0.8125rem] font-bold leading-tight sm:text-base",
                      current
                        ? "text-orange"
                        : "text-white/80 underline decoration-white/30 underline-offset-4 hover:text-white hover:decoration-orange",
                    )}
                  >
                    {current ? (
                      p.title
                    ) : (
                      <>
                        <span className="sm:hidden" aria-hidden="true">
                          {i + 1}
                        </span>
                        <span className="sr-only sm:not-sr-only">{p.title}</span>
                      </>
                    )}
                  </Link>
                </li>
              );
            })}
            <li className="relative flex flex-col items-center text-center">
              <span
                aria-hidden="true"
                className="relative z-10 h-3 w-3 rounded-full border-2 border-dashed border-white/70 bg-sky"
              />
              <span aria-hidden="true" className="h-[2.125rem]" />
              <span className="mt-3 px-1 text-[0.8125rem] font-bold leading-tight text-white/60 sm:text-base">
                <span className="sm:hidden" aria-hidden="true">
                  {stops}
                </span>
                <span className="sr-only sm:not-sr-only">{upcoming.title}</span>
                <span className="hidden text-sm font-normal sm:block">
                  {t("w budowie", "in progress")}
                </span>
              </span>
            </li>
          </ol>

          {/* poprzednia / następna stacja; na końcach trasy zamiast pętli jest napis */}
          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            {prev ? (
              <Link
                href={href(prev.id)}
                className="group flex items-center gap-4 rounded-2xl border-2 border-white/25 p-5 transition-colors hover:border-white hover:bg-white hover:text-coal"
              >
                <ArrowLeft className="h-6 w-6 shrink-0 text-orange transition-transform group-hover:-translate-x-1" />
                <span>
                  <span className="block text-sm opacity-75">
                    {t("Poprzednia stacja", "Previous stop")}
                  </span>
                  <span className="display block text-2xl">{prev.title}</span>
                </span>
              </Link>
            ) : (
              <p className="flex items-center rounded-2xl border-2 border-dashed border-white/20 p-5 text-white/70">
                {t("Początek trasy", "Start of the route")}
              </p>
            )}
            {next ? (
              <Link
                href={href(next.id)}
                className="group flex items-center justify-end gap-4 rounded-2xl border-2 border-white/25 p-5 text-right transition-colors hover:border-white hover:bg-white hover:text-coal"
              >
                <span>
                  <span className="block text-sm opacity-75">
                    {t("Następna stacja", "Next stop")}
                  </span>
                  <span className="display block text-2xl">{next.title}</span>
                </span>
                <ArrowRight className="h-6 w-6 shrink-0 text-orange transition-transform group-hover:translate-x-1" />
              </Link>
            ) : (
              <p className="flex items-center justify-end rounded-2xl border-2 border-dashed border-white/20 p-5 text-right text-white/70">
                {t(
                  `Dalej tor jeszcze w budowie: ${upcoming.title}. Podsumowanie poniżej.`,
                  `The track beyond is still being built: ${upcoming.title}. Summary below.`,
                )}
              </p>
            )}
          </div>
        </Container>
      </nav>

      <section aria-labelledby="route-summary" className="bg-panel py-14 lg:py-20">
        <Container>
          <h2 id="route-summary" className="display text-4xl sm:text-5xl">
            {t("Podsumowanie trasy", "Route summary")}
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-soft">
            {t(
              `${projects.length} projekty, ${technologies} technologii. Przy każdym: po co powstał i co mi dał.`,
              `${projects.length} projects, ${technologies} technologies. For each: why it exists and what it gave me.`,
            )}
          </p>

          <ol className="mt-10 grid gap-5 lg:grid-cols-2">
            {projects.map((p, i) => {
              const journey = journeys[p.id];
              const current = p.id === currentId;
              return (
                <li
                  key={p.id}
                  className={cn(
                    "flex flex-col overflow-hidden rounded-[1.5rem] border-2 bg-paper",
                    current ? "border-orange" : "border-line",
                  )}
                >
                  <span
                    aria-hidden="true"
                    className="h-2"
                    style={{ background: journey?.color }}
                  />
                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-[0.875rem] font-bold text-soft">
                        {t("Stacja", "Stop")} {String(i + 1).padStart(2, "0")}
                      </span>
                      {current && (
                        <span className="rounded-full bg-orange px-3 py-0.5 text-sm font-bold text-coal">
                          {t("Jesteś tutaj", "You are here")}
                        </span>
                      )}
                    </div>
                    <h3 className="display mt-2 text-3xl">
                      <Link
                        href={href(p.id)}
                        className="underline decoration-orange decoration-[0.1em] underline-offset-[0.16em] hover:text-link"
                      >
                        {p.title}
                      </Link>
                    </h3>
                    <p className="mt-2 text-soft">{p.short[locale]}</p>

                    {journey?.why && (
                      <div className="mt-5">
                        <h4 className="text-sm font-bold uppercase tracking-wider text-soft">
                          {t("Dlaczego", "Why")}
                        </h4>
                        <p className="mt-1.5">{journey.why[locale]}</p>
                      </div>
                    )}

                    {journey && (
                      <div className="mt-5">
                        <h4 className="text-sm font-bold uppercase tracking-wider text-soft">
                          {t("Co mi dał", "What it gave me")}
                        </h4>
                        <ul className="mt-2 list-disc space-y-1.5 pl-5 marker:text-orange">
                          {journey.gave[locale].map((g) => (
                            <li key={g}>{g}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <ul className="mt-auto flex flex-wrap gap-2 pt-6">
                      {p.stack.slice(0, 5).map((s) => (
                        <li
                          key={s}
                          className="rounded-lg border border-line px-2.5 py-1 text-[0.875rem] leading-tight"
                        >
                          {s}
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              );
            })}

            <li className="flex flex-col rounded-[1.5rem] border-2 border-dashed border-soft/50 p-6 sm:p-7 lg:col-span-2">
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-[0.875rem] font-bold text-soft">
                  {t("Stacja", "Stop")} {String(stops).padStart(2, "0")}
                </span>
                <span className="rounded-full border-2 border-dashed border-orange px-3 py-0.5 text-sm font-bold">
                  {t("W budowie", "In progress")}
                </span>
              </div>
              <h3 className="display mt-2 text-3xl">{upcoming.title}</h3>
              <p className="mt-2 max-w-3xl text-soft">{upcoming.short[locale]}</p>
              <div className="mt-5 max-w-3xl">
                <h4 className="text-sm font-bold uppercase tracking-wider text-soft">
                  {t("Mały sekret", "A small secret")}
                </h4>
                <p className="mt-1.5">{upcoming.secret[locale]}</p>
              </div>
              <p className="mt-5 font-bold">{upcoming.later[locale]}</p>
            </li>
          </ol>
        </Container>
      </section>
    </>
  );
}
