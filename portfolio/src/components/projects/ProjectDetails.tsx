import type { ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import Container from "@/components/layout/Container";
import { projectVideoUrl, type Project } from "@/data/projects";
import type { Locale } from "@/i18n/locales";
import ProjectVideo from "../helpers/ProjectVideo";
import MiroEmbed from "./MiroEmbed";
import ProjectVisual from "./visuals";

function youtubeId(url: string | null): string | null {
  if (!url) return null;
  const u = new URL(url);
  return u.hostname === "youtu.be"
    ? u.pathname.slice(1)
    : u.searchParams.get("v");
}

export default function ProjectDetails({
  project,
  next,
  locale,
}: Readonly<{ project: Project; next: Project; locale: Locale }>) {
  const t = (pl: string, en: string) => (locale === "pl" ? pl : en);

  const videoUrl = projectVideoUrl(project);
  const videoId = youtubeId(videoUrl);
  const { about, highlights, process, learnings, resources } = project;

  const links = [
    { label: "GitHub", href: project.links.github },
    { label: "Demo", href: project.links.demo },
    { label: t("Wideo", "Video"), href: videoUrl },
    { label: t("Tablica Miro", "Miro board"), href: resources?.miro },
  ].filter((l) => l.href);

  return (
    <article>
      <header className="bg-sky pb-40 pt-8 text-white sm:pb-56 lg:pt-12">
        <Container>
          <Link
            href={`/${locale}#projects`}
            className="inline-flex min-h-11 items-center gap-2 font-bold hover:text-orange"
          >
            <ArrowLeft className="h-5 w-5" />
            {t("Wszystkie projekty", "All projects")}
          </Link>
          <h1 className="display mt-6 text-[clamp(2.75rem,8vw,6.5rem)]">
            {project.title}
          </h1>
          <p className="mt-5 max-w-3xl text-xl text-white/90">
            {project.short[locale]}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href ?? undefined}
                target="_blank"
                rel="noreferrer"
                className="btn-sky"
              >
                {l.label}
              </a>
            ))}
          </div>
        </Container>
      </header>

      <Container className="-mt-28 sm:-mt-40">
        <div className="overflow-hidden rounded-[28px] shadow-[0_0_0_8px_var(--paper)] lg:h-[500px]">
          {project.image ? (
            <Image
              src={project.image}
              alt={project.title}
              width={1600}
              height={1000}
              className="h-full w-full object-cover object-top"
              priority
            />
          ) : (
            <ProjectVisual id={project.id} locale={locale} />
          )}
        </div>

        {about && (
          <Part title={t("O projekcie", "About")}>
            <p className="max-w-3xl text-xl">{about.intro[locale]}</p>
            <p className="mt-5 max-w-3xl text-soft">
              <span className="font-bold text-ink">Stack: </span>
              {project.stack.join(", ")}
            </p>
            <div className="mt-10 grid gap-10 md:grid-cols-2">
              <List
                title={t("Główne funkcje", "Key features")}
                items={about.features[locale]}
              />
              <List
                title={t("Architektura", "Architecture")}
                items={about.architecture[locale]}
              />
            </div>
          </Part>
        )}

        {videoId && (
          <Part title={t("Wideo", "Video")}>
            <ProjectVideo
              youtubeId={videoId}
              title={`${project.title}: ${t("wideo", "video")}`}
            />
          </Part>
        )}

        {highlights && (
          <Part title={highlights[locale].title}>
            <ul className="grid gap-x-10 md:grid-cols-2">
              {highlights[locale].items.map((x) => (
                <li
                  key={x}
                  className="border-t-2 border-line py-5 text-lg font-bold leading-snug"
                >
                  {x}
                </li>
              ))}
            </ul>
          </Part>
        )}

        {process && process.length > 0 && (
          <Part title={t("Jak to powstawało", "How I built it")}>
            <ol className="relative ml-2 border-l-4 border-link">
              {process.map((step) => (
                <li
                  key={step.title.pl}
                  className="relative pb-10 pl-8 last:pb-0 sm:pl-10"
                >
                  <span
                    aria-hidden="true"
                    className="absolute -left-3 top-1.5 h-5 w-5 rounded-full border-4 border-paper bg-orange"
                  />
                  <h3 className="text-xl font-bold leading-snug">
                    {step.title[locale]}
                  </h3>
                  {step.date && (
                    <p className="text-[15px] text-soft">{step.date}</p>
                  )}
                  <p className="mt-2 max-w-2xl">{step.text[locale]}</p>
                  {step.link && (
                    <p className="mt-2">
                      <a
                        href={step.link.href}
                        target="_blank"
                        rel="noreferrer"
                        className="link"
                      >
                        {step.link.label}
                      </a>
                    </p>
                  )}
                </li>
              ))}
            </ol>
          </Part>
        )}

        {/* na telefonie wystarczy przycisk „Tablica Miro” w nagłówku */}
        {resources?.miroEmbed && (
          <div className="hidden lg:block">
            <Part title={t("Plan i diagramy", "Plan and diagrams")}>
              <MiroEmbed
                embedUrl={resources.miroEmbed}
                title={`${project.title}: Miro`}
              />
            </Part>
          </div>
        )}

        {learnings && learnings.length > 0 && (
          <Part title={t("Czego się nauczyłem", "What I learned")}>
            <div className="grid gap-10 md:grid-cols-2">
              {learnings.map((g) => (
                <List
                  key={g.title.pl}
                  title={g.title[locale]}
                  items={g.items[locale]}
                />
              ))}
            </div>
          </Part>
        )}
      </Container>

      <Link
        href={`/${locale}/projects/${next.id}`}
        className="group mt-20 block bg-panel py-14 lg:mt-28 lg:py-20"
      >
        <Container>
          <span className="text-lg text-soft">
            {t("Następny projekt", "Next project")}
          </span>
          <span className="display mt-2 block text-5xl decoration-orange decoration-4 underline-offset-8 group-hover:underline sm:text-6xl">
            {next.title}
          </span>
        </Container>
      </Link>
    </article>
  );
}

function Part({
  title,
  children,
}: Readonly<{ title: string; children: ReactNode }>) {
  return (
    <section className="mt-16 grid gap-x-12 gap-y-6 lg:mt-24 lg:grid-cols-[260px_minmax(0,1fr)]">
      <h2 className="display text-4xl">{title}</h2>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

function List({
  title,
  items,
}: Readonly<{ title: string; items: string[] }>) {
  return (
    <div>
      <h3 className="text-xl font-bold">{title}</h3>
      <ul className="mt-3 list-disc space-y-2 pl-5 marker:text-orange">
        {items.map((x) => (
          <li key={x}>{x}</li>
        ))}
      </ul>
    </div>
  );
}
