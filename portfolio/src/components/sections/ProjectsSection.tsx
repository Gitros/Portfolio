import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Container from "@/components/layout/Container";
import SectionHead from "@/components/layout/SectionHead";
import ProjectVisual from "@/components/projects/visuals";
import { projects, projectVideoUrl, type Project } from "@/data/projects";
import type { Locale } from "@/i18n/locales";
import { cn } from "@/lib/cn";

export default function ProjectsSection({
  locale,
}: Readonly<{ locale: Locale }>) {
  return (
    <section id="projects" className="pt-24 lg:pt-36">
      <Container>
        <SectionHead
          title={locale === "pl" ? "Projekty" : "Projects"}
          subtitle={
            locale === "pl"
              ? "Przy każdym jest mały schemat do klikania, a na podstronie opis, jak powstawał."
              : "Each one has a small clickable diagram here and a page about how I built it."
          }
        />

        <div className="mt-12 space-y-16 lg:mt-16 lg:space-y-24">
          {projects.map((p, i) => (
            <ProjectRow
              key={p.id}
              project={p}
              locale={locale}
              flip={i % 2 === 1}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}

function ProjectRow({
  project,
  locale,
  flip,
}: Readonly<{ project: Project; locale: Locale; flip: boolean }>) {
  const t = (pl: string, en: string) => (locale === "pl" ? pl : en);
  const videoUrl = projectVideoUrl(project);

  // na telefonie nazwa i jedno zdanie idą przed schematem, żeby było wiadomo, czego dotyczy
  const heading = (
    <>
      <h3 className="display text-4xl sm:text-5xl">
        {/* podkreślenie i strzałka: od razu widać, że nazwa prowadzi do opisu projektu */}
        <Link
          href={`/${locale}/projects/${project.id}`}
          className="group/title underline decoration-orange decoration-[0.12em] underline-offset-[0.16em] transition-colors hover:text-link"
        >
          {project.title}
          <ArrowRight
            aria-hidden="true"
            className="ml-2 inline-block h-[0.7em] w-[0.7em] align-[0.02em] text-orange transition-transform group-hover/title:translate-x-1"
          />
        </Link>
      </h3>
      <p className="mt-4 text-lg font-bold leading-snug">
        {project.short[locale]}
      </p>
    </>
  );

  return (
    <article
      id={`project-${project.id}`}
      className={cn(
        "grid gap-x-14 gap-y-7 lg:items-center",
        // na telefonie linia oddziela projekty, żeby schemat nie mieszał się z sąsiednim opisem
        "border-t-2 border-line pt-12 first:border-t-0 first:pt-0 lg:border-t-0 lg:pt-0",
        flip
          ? "lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
          : "lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]",
      )}
    >
      <div className="lg:hidden">{heading}</div>

      <div
        className={cn(
          "frame grid grid-cols-[minmax(0,1fr)] overflow-hidden lg:min-h-[28.75rem]",
          flip && "lg:order-2",
        )}
      >
        <ProjectVisual id={project.id} locale={locale} />
      </div>

      <div>
        <div className="hidden lg:block">{heading}</div>
        <p className="text-soft lg:mt-3">{project.description[locale]}</p>
        <p className="mt-4 text-[0.9375rem] text-soft">
          <span className="font-bold text-ink">Stack: </span>
          {project.stack.slice(0, 8).join(", ")}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
          <Link
            href={`/${locale}/projects/${project.id}`}
            className="btn bg-link text-paper hover:bg-ink"
          >
            {t("Jak to zbudowałem", "How I built it")}
            <ArrowRight className="h-5 w-5" />
            <span className="sr-only">: {project.title}</span>
          </Link>
          {project.links.github && (
            <a
              href={project.links.github}
              target="_blank"
              rel="noreferrer"
              className="link py-2"
            >
              GitHub
            </a>
          )}
          {videoUrl && (
            <a
              href={videoUrl}
              target="_blank"
              rel="noreferrer"
              className="link py-2"
            >
              {t("Wideo", "Video")}
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
