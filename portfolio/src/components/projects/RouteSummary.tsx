import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Download } from "lucide-react";
import Container from "@/components/layout/Container";
import { journeys, upcoming } from "@/data/journey";
import { projects } from "@/data/projects";
import { storyFor } from "@/data/stories";
import type { Locale } from "@/i18n/locales";
import { getCvHref } from "@/lib/site";
import { cn } from "@/lib/cn";
import RouteLine from "./route/RouteLine";
import { SUMMARY_KEY } from "./route/stops";

/**
 * Stacja końcowa trasy: wszystkie projekty na jednej stronie, po co powstały, co dały,
 * jakie technologie wracały i co jest w budowie. Wszystko z danych projektów i wpisów.
 */
export default function RouteSummary({ locale }: Readonly<{ locale: Locale }>) {
  const t = (pl: string, en: string) => (locale === "pl" ? pl : en);
  const cvHref = getCvHref(locale);

  const stations = projects.map((project, i) => ({
    project,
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

      {/* ---------- stacje ---------- */}
      <section aria-labelledby="stations" className="py-20 lg:py-28">
        <Container>
          <h2 id="stations" className="sr-only">
            {t("Stacje", "Stops")}
          </h2>
          <ol className="space-y-20 lg:space-y-28">
            {stations.map(({ project, number, journey, story }, i) => {
              const image = project.gallery?.images[0];
              const href = `/${locale}/projects/${project.id}`;
              return (
                <li
                  key={project.id}
                  className="grid items-start gap-8 lg:grid-cols-2 lg:gap-16"
                >
                  {/* zrzut z aplikacji albo kolorowa plansza, na przemian z lewej i prawej */}
                  <Link
                    href={href}
                    className={cn(
                      "group block overflow-hidden rounded-[1.75rem] border-2 border-line bg-panel transition-colors hover:border-orange",
                      i % 2 === 1 && "lg:order-2",
                    )}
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
                        sizes="(min-width: 1024px) 40rem, 100vw"
                        className="aspect-[4/3] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                      />
                    ) : (
                      <span className="flex aspect-[4/3] flex-col justify-end bg-coal p-8 text-white sm:p-10">
                        <span className="display text-[clamp(4rem,12vw,8rem)] leading-none text-orange">
                          {number}
                        </span>
                        <span className="display mt-4 text-3xl sm:text-4xl">{project.title}</span>
                        {story && (
                          <span className="mt-2 text-lg text-white/75">{story.headline[locale]}</span>
                        )}
                      </span>
                    )}
                  </Link>

                  <div className={cn(i % 2 === 1 && "lg:order-1")}>
                    <p className="font-mono text-[0.875rem] font-bold text-soft">
                      {t("Stacja", "Stop")} {number}
                      {story && ` · ${story.year} · ${story.role[locale]}`}
                    </p>
                    <h3 className="display mt-2 text-[clamp(2.25rem,4.5vw,3.25rem)]">
                      <Link
                        href={href}
                        className="underline decoration-orange decoration-[0.1em] underline-offset-[0.16em] hover:text-link"
                      >
                        {project.title}
                      </Link>
                    </h3>
                    <p className="mt-3 text-lg text-soft">{project.short[locale]}</p>

                    {journey?.why && (
                      <div className="mt-7 border-l-4 pl-5" style={{ borderColor: journey.color }}>
                        <h4 className="text-sm font-bold uppercase tracking-wider text-soft">
                          {t("Dlaczego", "Why")}
                        </h4>
                        <p className="mt-1.5 text-lg">{journey.why[locale]}</p>
                      </div>
                    )}

                    {journey && (
                      <div className="mt-7">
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

                    <ul className="mt-7 flex flex-wrap gap-2">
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
                      <Link
                        href={href}
                        className="group mt-8 inline-flex items-center gap-3 rounded-2xl border-2 border-line p-4 pr-5 transition-colors hover:border-orange"
                      >
                        <span>
                          <span className="block text-sm text-soft">{t("Czytaj wpis", "Read the post")}</span>
                          <span className="block font-bold">{story.headline[locale]}</span>
                        </span>
                        <ArrowRight className="h-5 w-5 shrink-0 text-orange transition-transform group-hover:translate-x-1" />
                      </Link>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
        </Container>
      </section>

      {/* ---------- technologie, które wracały ---------- */}
      <section aria-labelledby="repeated" className="bg-panel py-20 lg:py-28">
        <Container>
          <h2 id="repeated" className="display text-4xl sm:text-5xl">
            {t("Co wracało na trasie", "What kept coming back")}
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-soft">
            {t(
              "Technologie, których użyłem w więcej niż jednym projekcie. Kropki pokazują, w których.",
              "Technologies I used in more than one project. The dots show which ones.",
            )}
          </p>

          <ul className="mt-10 flex flex-wrap gap-x-3 gap-y-2.5 text-sm">
            {projects.map((p) => (
              <li key={p.id} className="flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="h-3 w-3 rounded-full"
                  style={{ background: journeys[p.id]?.color }}
                />
                {p.title}
              </li>
            ))}
          </ul>

          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {repeated.map(([tech, ids]) => (
              <li
                key={tech}
                className="flex items-center justify-between gap-4 rounded-2xl border-2 border-line bg-paper px-5 py-4"
              >
                <span className="text-lg font-bold">{tech}</span>
                <span className="flex items-center gap-1.5">
                  <span className="sr-only">
                    {t(`w ${ids.length} projektach`, `in ${ids.length} projects`)}
                  </span>
                  {projects.map((p) => (
                    <span
                      key={p.id}
                      aria-hidden="true"
                      className={cn("h-3 w-3 rounded-full", !ids.includes(p.id) && "opacity-15")}
                      style={{ background: journeys[p.id]?.color ?? "currentColor" }}
                    />
                  ))}
                </span>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* ---------- odcinek w budowie ---------- */}
      <section aria-labelledby="upcoming" className="py-20 lg:py-28">
        <Container>
          <div className="rounded-[1.75rem] border-2 border-dashed border-soft/50 p-7 sm:p-10 lg:p-14">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-[0.875rem] font-bold text-soft">
                {t("Następny odcinek toru", "Next stretch of track")}
              </span>
              <span className="rounded-full border-2 border-dashed border-orange px-3 py-0.5 text-sm font-bold">
                {t("W budowie", "In progress")}
              </span>
            </div>
            <h2 id="upcoming" className="display mt-4 text-4xl sm:text-5xl">
              {upcoming.title}
            </h2>
            <p className="mt-4 max-w-3xl text-lg text-soft">{upcoming.short[locale]}</p>
            <div className="mt-8 max-w-3xl">
              <h3 className="text-sm font-bold uppercase tracking-wider text-soft">
                {t("Mały sekret", "A small secret")}
              </h3>
              <p className="mt-1.5 text-lg">{upcoming.secret[locale]}</p>
            </div>
            <p className="mt-8 font-bold">{upcoming.later[locale]}</p>
          </div>
        </Container>
      </section>

      {/* ---------- koniec trasy ---------- */}
      <section aria-labelledby="end" className="bg-sky py-20 text-white lg:py-28">
        <Container>
          <h2 id="end" className="display max-w-3xl text-[clamp(2.5rem,6vw,4.5rem)]">
            {t("Koniec trasy. Dziękuję za przejażdżkę.", "End of the line. Thanks for the ride.")}
          </h2>
          <p className="mt-5 max-w-2xl text-xl text-white/90">
            {t(
              "Jeśli chcesz porozmawiać o którymś z projektów, napisz do mnie.",
              "If you'd like to talk about any of these projects, get in touch.",
            )}
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href={`/${locale}#contact`} className="btn-orange">
              {t("Kontakt", "Contact")}
              <ArrowRight className="h-5 w-5" />
            </Link>
            {cvHref && (
              <a href={cvHref} download className="btn-sky">
                <Download className="h-5 w-5" />
                {t("Pobierz CV", "Download CV")}
              </a>
            )}
            <Link href={`/${locale}`} className="btn-sky">
              {t("Wróć na start", "Back to the start")}
            </Link>
          </div>
        </Container>
      </section>
    </article>
  );
}
