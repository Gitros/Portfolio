import type { Project } from "@/data/projects";
import {
  BookOpen,
  Workflow,
  ExternalLink,
  GithubIcon,
  Info,
} from "lucide-react";
import MiroEmbed from "./MiroEmbed";
import ProjectHighlights from "./ProjectHighlights";
import ProjectLearnings from "./ProjectLearnings";
import ProjectVideo from "../helpers/ProjectVideo";

export default function ProjectDetails({
  project,
  locale,
}: Readonly<{
  project: Project;
  locale: "pl" | "en";
}>) {
  const t = (pl: string, en: string) => (locale === "pl" ? pl : en);

  const youtubeRaw = project.links?.video?.trim();
  const youtubeIdOnly = (() => {
    if (!youtubeRaw) return null;
    try {
      const u = new URL(youtubeRaw);
      if (u.hostname.includes("youtube.com")) return u.searchParams.get("v");
      if (u.hostname === "youtu.be") return u.pathname.slice(1);
      return null;
    } catch {
      // not a URL → treat as an ID
      return youtubeRaw;
    }
  })();

  const hasVideo = Boolean(youtubeRaw);
  const videoHref =
    youtubeRaw && youtubeRaw !== ""
      ? youtubeRaw.startsWith("http")
        ? youtubeRaw
        : `https://www.youtube.com/watch?v=${youtubeRaw}`
      : null;

  return (
    <div className="space-y-10 mt-5">
      {/* header */}
      <header className="space-y-3">
        <h1 className="text-4xl font-extrabold tracking-tight text-stone-900 dark:text-stone-100">
          {project.title}
        </h1>
        <p className="text-stone-600 dark:text-stone-300">
          {project.short[locale]}
        </p>
        {project.status && (
          <p className="inline-flex items-start gap-2 rounded-2xl border border-stone-200 bg-stone-100/70 px-4 py-2 text-sm text-stone-700 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-300">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent-600 dark:text-accent-400" />
            {project.status[locale]}
          </p>
        )}

        <div className="flex flex-wrap gap-2">
          {project.stack.map((s) => (
            <span
              key={s}
              className="rounded-full bg-stone-100 px-3 py-1 text-xs font-semibold text-stone-700
                         dark:bg-stone-800 dark:text-stone-200"
            >
              {s}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap gap-3 pt-2">
          {project.links.github && (
            <a
              className={[
                "inline-flex items-center gap-2 rounded-2xl border px-4 py-2 text-sm font-semibold transition",
                "border-stone-200 bg-white text-stone-800 hover:border-accent-200 hover:text-accent-700 hover:shadow-sm hover:scale-[1.03]",
                "focus:outline-none focus:ring-2 focus:ring-accent-200/60",
                "dark:border-white/10 dark:bg-black/20 dark:text-stone-100 dark:hover:bg-white/10 dark:focus:ring-accent-300/40",
              ].join(" ")}
              href={project.links.github}
              target="_blank"
            >
              <GithubIcon className="h-4 w-4" />
              GitHub
            </a>
          )}
          {project.resources?.miro && (
            <a
              className={[
                "inline-flex items-center gap-2 rounded-2xl border px-4 py-2 text-sm font-semibold transition",
                "border-stone-200 bg-white text-stone-800 hover:border-accent-200 hover:text-accent-700 hover:shadow-sm hover:scale-[1.03]",
                "focus:outline-none focus:ring-2 focus:ring-accent-200/60",
                "dark:border-white/10 dark:bg-black/20 dark:text-stone-100 dark:hover:bg-white/10 dark:focus:ring-accent-300/40",
              ].join(" ")}
              href={project.resources.miro}
              target="_blank"
            >
              {t("Miro board", "Miro board")}{" "}
              <ExternalLink className="h-4 w-4" />
            </a>
          )}
        </div>
      </header>

      {/* O projekcie */}
      {project.about && (
        <section className="rounded-3xl border border-stone-200 bg-white p-8 shadow-sm dark:border-stone-800 dark:bg-stone-900">
          <div className="mb-6 flex items-center gap-3">
            <BookOpen className="h-5 w-5 text-accent-600 dark:text-accent-300" />
            <h2 className="text-2xl font-bold">{t("O projekcie", "About")}</h2>
          </div>

          <div
            className={
              hasVideo
                ? "grid gap-8 lg:grid-cols-2 lg:items-stretch"
                : "grid gap-8"
            }
          >
            {/* LEWA STRONA – opis */}
            <div>
              <p className="text-stone-700 dark:text-stone-200">
                {project.about.intro[locale]}
              </p>

              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                <div>
                  <h3 className="font-semibold text-stone-900 dark:text-stone-100">
                    {t("Główne funkcje", "Key features")}
                  </h3>
                  <ul className="mt-3 list-disc space-y-2 pl-5 text-stone-700 dark:text-stone-200">
                    {project.about.features[locale].map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="font-semibold text-stone-900 dark:text-stone-100">
                    {t("Architektura", "Architecture")}
                  </h3>
                  <ul className="mt-3 list-disc space-y-2 pl-5 text-stone-700 dark:text-stone-200">
                    {project.about.architecture[locale].map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* PRAWA STRONA – video */}
            {hasVideo && (
              <div className="lg:self-stretch">
                <div className="hidden lg:block h-full">
                  {youtubeIdOnly ? (
                    <ProjectVideo youtubeId={youtubeIdOnly} fill />
                  ) : null}
                </div>

                <div className="lg:hidden">
                  <div className="rounded-2xl border border-stone-200 bg-white p-6 dark:border-stone-800 dark:bg-stone-900">
                    <p className="text-stone-700 dark:text-stone-200">
                      {t(
                        "Wideo nie jest osadzone na mniejszych ekranach. Otwórz na YouTube.",
                        "Video is not embedded on smaller screens. Open on YouTube.",
                      )}
                    </p>
                    {videoHref && (
                      <div className="mt-3">
                        <a
                          href={videoHref}
                          target="_blank"
                          rel="noreferrer"
                          className="text-sm font-semibold text-accent-700 hover:underline dark:text-accent-300"
                        >
                          {t("Otwórz w YouTube", "Open on YouTube")} →
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {project.highlights && (
        <ProjectHighlights
          title={project.highlights[locale].title}
          items={project.highlights[locale].items}
        />
      )}

      {/* Proces powstawania */}
      {project.process?.length ? (
        <section className="rounded-3xl border border-accent-100 bg-accent-50/50 p-8 dark:border-accent-400/20 dark:bg-accent-500/5">
          <div className="mb-6 flex items-center gap-3">
            <Workflow className="h-5 w-5 text-accent-600 dark:text-accent-300" />
            <h2 className="text-2xl font-bold">
              {t("Proces powstawania", "How I built it")}
            </h2>
          </div>

          <div className="space-y-4">
            {project.process.map((step, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm dark:border-stone-800 dark:bg-stone-900"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="text-lg font-bold text-stone-900 dark:text-stone-100">
                    {step.title[locale]}
                  </h3>
                  {step.date && (
                    <span className="text-sm text-stone-500 dark:text-stone-400">
                      {step.date}
                    </span>
                  )}
                </div>

                <p className="mt-2 text-stone-700 dark:text-stone-200">
                  {step.text[locale]}
                </p>

                {!!step.tags?.length && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {step.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-stone-100 px-3 py-1 text-xs font-semibold text-stone-700 dark:bg-stone-800 dark:text-stone-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                {step.link && (
                  <div className="mt-4">
                    <a
                      href={step.link.href}
                      target="_blank"
                      className="text-sm font-semibold text-accent-700 hover:underline dark:text-accent-300"
                    >
                      {step.link.label} →
                    </a>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {project.resources?.miroEmbed && (
        <>
          <div className="hidden lg:block">
            <MiroEmbed
              embedUrl={project.resources.miroEmbed}
              title="Miro – plan / diagramy"
            />
          </div>

          <div className="lg:hidden">
            <section className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm dark:border-stone-800 dark:bg-stone-900">
              <div className="mb-2 flex items-center justify-between gap-3">
                <h3 className="text-lg font-bold text-stone-900 dark:text-stone-100">
                  Miro – plan / diagramy
                </h3>
                <a
                  href={project.resources?.miro ?? project.resources?.miroEmbed}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm font-semibold text-accent-700 hover:underline dark:text-accent-300"
                >
                  {t("Otwórz w Miro", "Open in Miro")} →
                </a>
              </div>
              <p className="text-stone-700 dark:text-stone-200">
                {t(
                  "Interaktywny board nie jest osadzony na małych ekranach. Kliknij, aby otworzyć w nowej karcie.",
                  "Interactive board is not embedded on small screens. Click to open in a new tab.",
                )}
              </p>
            </section>
          </div>
        </>
      )}

      {project.learnings?.length ? (
        <ProjectLearnings locale={locale} learnings={project.learnings} />
      ) : null}
    </div>
  );
}
