import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Download } from "lucide-react";
import Container from "@/components/layout/Container";
import CopyEmail from "@/components/sections/CopyEmail";
import { contact } from "@/data/contact";
import { journeys, upcoming } from "@/data/journey";
import { projects } from "@/data/projects";
import { storyFor } from "@/data/stories";
import type { Locale } from "@/i18n/locales";
import { getCvHref } from "@/lib/site";
import { cn } from "@/lib/cn";
import Toc from "./article/Toc";
import RouteLine from "./route/RouteLine";
import RouteLink from "./route/RouteLink";
import RouteRail from "./route/RouteRail";
import { SUMMARY_KEY } from "./route/stops";

/**
 * Stacja końcowa trasy: wszystkie projekty na jednej stronie, po co powstały i co dały,
 * co jest w budowie i jak się skontaktować. Układ jak we wpisie: lina trasy po lewej,
 * spis treści i technologie, które wracały, po prawej. Wszystko z danych projektów i wpisów.
 */
export default function RouteSummary({ locale }: Readonly<{ locale: Locale }>) {
  const t = (pl: string, en: string) => (locale === "pl" ? pl : en);
  const cvHref = getCvHref(locale);
  const [emailUser, emailDomain] = contact.email.split("@");

  const stations = projects.map((project, i) => ({
    project,
    anchor: `stop-${project.id}`,
    number: String(i + 1).padStart(2, "0"),
    journey: journeys[project.id],
    story: storyFor(project.id),
  }));

  // lata z wpisów, np. "2024-2026" i "2025"
  const years = stations
    .flatMap((s) => s.story?.year.split("-") ?? [])
    .map(Number)
    .filter(Boolean);
  const span = years.length ? `${Math.min(...years)}-${Math.max(...years)}` : "";

  const technologies = new Set(projects.flatMap((p) => p.stack)).size;

  // technologie, które pojawiły się w więcej niż jednym projekcie
  const repeated = Object.entries(
    projects
      .flatMap((p) => p.stack.map((tech) => [tech, p.id] as const))
      .reduce<Record<string, string[]>>((acc, [tech, id]) => {
        (acc[tech] ??= []).push(id);
        return acc;
      }, {}),
  )
    .filter(([, ids]) => ids.length > 1)
    .sort((a, b) => b[1].length - a[1].length);

  const stats = [
    { value: String(projects.length), label: t("projekty na trasie", "projects on the route") },
    { value: String(technologies), label: t("technologii", "technologies") },
    { value: "1", label: t("projekt w budowie", "project in progress") },
    // najszerszy, więc na końcu: na telefonie zajmuje cały wiersz
    { value: span, label: t("lata pracy nad nimi", "years of work") },
  ];

  const toc = [
    ...stations.map((s) => ({ id: s.anchor, label: s.project.title })),
    { id: "stop-upcoming", label: upcoming.title },
    { id: "summary-contact", label: t("Kontakt", "Contact") },
  ];

  return (
    <article>
      {/* ---------- nagłówek ---------- */}
      <header className="bg-sky pb-14 pt-8 text-white lg:pb-20 lg:pt-12">
        <Container>
          <Link
            href={`/${locale}#projects`}
            className="inline-flex min-h-11 items-center gap-2 font-bold hover:text-orange"
          >
            <ArrowLeft className="h-5 w-5" />
            {t("Wszystkie projekty", "All projects")}
          </Link>

          <p className="mt-8 font-mono text-[0.9375rem] font-bold uppercase tracking-wider text-orange">
            {t("Stacja końcowa", "Final stop")}
          </p>
          <h1 className="display mt-3 text-[clamp(2.75rem,7vw,5.75rem)]">
            {t("Podsumowanie trasy", "Route summary")}
          </h1>
          <p className="mt-6 max-w-3xl text-xl text-white/90">
            {t(
              `${projects.length} projekty z lat ${span}. Przy każdym: po co powstał, co mi dał i gdzie przeczytać więcej.`,
              `${projects.length} projects from ${span}. For each: why it was built, what it gave me and where to read more.`,
            )}
          </p>

          <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-white/20 pt-8 lg:grid-cols-4">
            {stats.map((s, i) => (
              <div key={s.label} className={cn(i === stats.length - 1 && "col-span-2 lg:col-span-1")}>
                <dt className="sr-only">{s.label}</dt>
                <dd>
                  <span className="display block whitespace-nowrap text-5xl text-orange sm:text-6xl">
                    {s.value}
                  </span>
                  <span className="mt-1 block text-white/80">{s.label}</span>
                </dd>
              </div>
            ))}
          </dl>

          <RouteLine currentKey={SUMMARY_KEY} locale={locale} className="mt-14" />
        </Container>
      </header>

      {/* ---------- stacje: lina po lewej, treść, spis treści po prawej ---------- */}
      <Container className="py-16 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_15rem] xl:grid-cols-[10.5rem_minmax(0,1fr)_15rem] xl:gap-14 2xl:grid-cols-[11.5rem_minmax(0,1fr)_16rem]">
          <aside className="hidden xl:block">
            <div className="sticky top-28">
              <RouteRail currentKey={SUMMARY_KEY} locale={locale} />
            </div>
          </aside>

          <div className="min-w-0">
            <h2 className="sr-only">{t("Stacje", "Stops")}</h2>
            <ol className="space-y-20 lg:space-y-24">
              {stations.map(({ project, anchor, number, journey, story }) => {
                const image = project.gallery?.images[0];
                const href = `/${locale}/projects/${project.id}`;
                return (
                  <li key={project.id} id={anchor}>
                    {/* zrzut z aplikacji albo kolorowa plansza */}
                    <RouteLink
                      href={href}
                      direction="prev"
                      className="group block overflow-hidden rounded-[1.75rem] border-2 border-line bg-panel transition-colors hover:border-orange"
                    >
                      <span
                        aria-hidden="true"
                        className="block h-2.5"
                        style={{ background: journey?.color }}
                      />
                      {image ? (
                        <Image
                          src={image.src}
                          width={image.width}
                          height={image.height}
                          alt={image.alt[locale]}
                          sizes="(min-width: 1024px) 48rem, 100vw"
                          className="aspect-[16/9] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                        />
                      ) : (
                        <span className="flex aspect-[16/9] flex-col justify-end bg-coal p-7 text-white sm:p-10">
                          <span className="display text-[clamp(3.5rem,10vw,7rem)] leading-none text-orange">
                            {number}
                          </span>
                          <span className="display mt-3 text-3xl sm:text-4xl">{project.title}</span>
                          {story && (
                            <span className="mt-1.5 text-lg text-white/75">{story.headline[locale]}</span>
                          )}
                        </span>
                      )}
                    </RouteLink>

                    <p className="mt-8 font-mono text-[0.875rem] font-bold text-soft">
                      {t("Stacja", "Stop")} {number}
                      {story && ` · ${story.year} · ${story.role[locale]}`}
                    </p>
                    <h3 className="display mt-2 text-[clamp(2.25rem,4.5vw,3.25rem)]">
                      <RouteLink
                        href={href}
                        direction="prev"
                        className="underline decoration-orange decoration-[0.1em] underline-offset-[0.16em] hover:text-link"
                      >
                        {project.title}
                      </RouteLink>
                    </h3>
                    <p className="mt-3 text-lg text-soft">{project.short[locale]}</p>

                    <div className="mt-7 grid gap-7 md:grid-cols-2 md:gap-10">
                      {journey?.why && (
                        <div className="border-l-4 pl-5" style={{ borderColor: journey.color }}>
                          <h4 className="text-sm font-bold uppercase tracking-wider text-soft">
                            {t("Dlaczego", "Why")}
                          </h4>
                          <p className="mt-1.5 text-lg">{journey.why[locale]}</p>
                        </div>
                      )}
                      {journey && (
                        <div className={cn(!journey.why && "md:col-span-2")}>
                          <h4 className="text-sm font-bold uppercase tracking-wider text-soft">
                            {t("Co mi dał", "What it gave me")}
                          </h4>
                          <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-lg marker:text-orange">
                            {journey.gave[locale].map((g) => (
                              <li key={g}>{g}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>

                    <div className="mt-8 flex flex-wrap items-end justify-between gap-6">
                      <ul className="flex flex-wrap gap-2">
                        {project.stack.slice(0, 6).map((s) => (
                          <li
                            key={s}
                            className="rounded-lg border border-line px-2.5 py-1 text-[0.875rem] leading-tight"
                          >
                            {s}
                          </li>
                        ))}
                      </ul>
                      {story && (
                        <RouteLink
                          href={href}
                          direction="prev"
                          className="group inline-flex items-center gap-3 rounded-2xl border-2 border-line p-4 pr-5 transition-colors hover:border-orange"
                        >
                          <span>
                            <span className="block text-sm text-soft">
                              {t("Czytaj wpis", "Read the post")}
                            </span>
                            <span className="block font-bold">{story.headline[locale]}</span>
                          </span>
                          <ArrowRight className="h-5 w-5 shrink-0 text-orange transition-transform group-hover:translate-x-1" />
                        </RouteLink>
                      )}
                    </div>
                  </li>
                );
              })}

              {/* odcinek w budowie */}
              <li id="stop-upcoming">
                <div className="rounded-[1.75rem] border-2 border-dashed border-soft/50 p-7 sm:p-10">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-mono text-[0.875rem] font-bold text-soft">
                      {t("Stacja", "Stop")} {String(projects.length + 1).padStart(2, "0")}
                    </span>
                    <span className="rounded-full border-2 border-dashed border-orange px-3 py-0.5 text-sm font-bold">
                      {t("W budowie", "In progress")}
                    </span>
                  </div>
                  <h3 className="display mt-4 text-4xl sm:text-5xl">{upcoming.title}</h3>
                  <p className="mt-4 text-lg text-soft">{upcoming.short[locale]}</p>
                  <div className="mt-8">
                    <h4 className="text-sm font-bold uppercase tracking-wider text-soft">
                      {t("Mały sekret", "A small secret")}
                    </h4>
                    <p className="mt-1.5 text-lg">{upcoming.secret[locale]}</p>
                  </div>
                  <p className="mt-8 font-bold">{upcoming.later[locale]}</p>
                </div>
              </li>
            </ol>
          </div>

          <aside className="hidden lg:block">
            <div className="sticky top-28 space-y-10">
              <Toc title={t("Na tej stronie", "On this page")} items={toc} />

              {/* technologie z więcej niż jednego projektu; kropki pokazują, z których */}
              <div>
                <p className="text-sm font-bold uppercase tracking-wider text-soft">
                  {t("Co wracało", "What kept coming back")}
                </p>
                <ul className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-[0.8125rem] text-soft">
                  {projects.map((p) => (
                    <li key={p.id} className="flex items-center gap-1.5">
                      <span
                        aria-hidden="true"
                        className="h-2 w-2 rounded-full"
                        style={{ background: journeys[p.id]?.color }}
                      />
                      {p.title}
                    </li>
                  ))}
                </ul>
                <ul className="mt-3 divide-y divide-line border-y border-line">
                  {repeated.map(([tech, ids]) => (
                    <li key={tech} className="flex items-center justify-between gap-3 py-1.5 text-[0.9375rem]">
                      <span>{tech}</span>
                      <span className="flex items-center gap-1">
                        <span className="sr-only">
                          {t(`w ${ids.length} projektach`, `in ${ids.length} projects`)}
                        </span>
                        {projects.map((p) => (
                          <span
                            key={p.id}
                            aria-hidden="true"
                            className={cn("h-2 w-2 rounded-full", !ids.includes(p.id) && "opacity-15")}
                            style={{ background: journeys[p.id]?.color ?? "currentColor" }}
                          />
                        ))}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </Container>

      {/* ---------- koniec trasy: kontakt od razu tutaj, bez przeskoku na stronę główną ---------- */}
      <section id="summary-contact" aria-labelledby="end" className="bg-sky py-20 text-white lg:py-28">
        <Container>
          <p className="font-mono text-[0.9375rem] font-bold uppercase tracking-wider text-orange">
            {t("Koniec trasy", "End of the line")}
          </p>
          <h2 id="end" className="display mt-3 max-w-3xl text-[clamp(2.5rem,6vw,4.5rem)]">
            {t("Dziękuję za przejażdżkę.", "Thanks for the ride.")}
          </h2>
          <p className="mt-5 max-w-2xl text-xl text-white/90">
            {t(
              "Jeśli chcesz porozmawiać o którymś z projektów, napisz do mnie.",
              "If you'd like to talk about any of these projects, get in touch.",
            )}
          </p>

          <a
            href={`mailto:${contact.email}`}
            className="display mt-10 inline-block text-[clamp(1.75rem,5.2vw,4rem)] underline decoration-orange decoration-4 underline-offset-8 hover:text-orange"
          >
            {emailUser}
            <wbr />@{emailDomain}
          </a>

          <div className="mt-10 flex flex-wrap gap-3">
            <CopyEmail email={contact.email} locale={locale} />
            <a href={contact.linkedinUrl} target="_blank" rel="noreferrer" className="btn-sky">
              LinkedIn
            </a>
            <a href={contact.githubUrl} target="_blank" rel="noreferrer" className="btn-sky">
              GitHub
            </a>
            {cvHref && (
              <a href={cvHref} download className="btn-sky">
                <Download className="h-5 w-5" />
                {t("Pobierz CV", "Download CV")}
              </a>
            )}
          </div>

          <Link
            href={`/${locale}`}
            className="mt-10 inline-flex min-h-11 items-center gap-2 font-bold hover:text-orange"
          >
            <ArrowLeft className="h-5 w-5" />
            {t("Wróć na start", "Back to the start")}
          </Link>
        </Container>
      </section>
    </article>
  );
}
