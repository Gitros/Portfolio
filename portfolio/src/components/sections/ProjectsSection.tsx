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
    <section id="projects" className="pt-20 lg:pt-28">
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

  return (
    <article
      className={cn(
        "grid gap-x-14 gap-y-7 lg:items-center",
        flip
          ? "lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
          : "lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]",
      )}
    >
      <div
        className={cn(
          "overflow-hidden rounded-[1.75rem] lg:h-[28.75rem]",
          flip && "lg:order-2",
        )}
      >
        <ProjectVisual id={project.id} locale={locale} />
      </div>

      <div>
        <h3 className="display text-4xl sm:text-5xl">
          <Link
            href={`/${locale}/projects/${project.id}`}
            className="hover:text-link"
          >
            {project.title}
          </Link>
        </h3>
        <p className="mt-4 text-lg font-bold leading-snug">
          {project.short[locale]}
        </p>
        <p className="mt-3 text-soft">{project.description[locale]}</p>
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
