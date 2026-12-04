"use client";

import type { Project } from "@/data/projects";
import Image from "next/image";
import { ArrowRight, GithubIcon, Video } from "lucide-react";

export default function FeaturedProject({
  project,
  locale,
  onOpen,
}: Readonly<{
  project: Project;
  locale: "pl" | "en";
  onOpen: () => void;
}>) {
  const t = (pl: string, en: string) => (locale === "pl" ? pl : en);

  const videoHref =
    project.links.video && project.links.video.trim() !== ""
      ? project.links.video.startsWith("http")
        ? project.links.video
        : `https://www.youtube.com/watch?v=${project.links.video}`
      : null;

  const links = (
    <>
      {project.links.github && (
        <a
          href={project.links.github}
          target="_blank"
          rel="noreferrer"
          onClick={(e) => e.stopPropagation()}
          className={[
            "inline-flex items-center gap-2 rounded-2xl border px-4 py-2 text-sm font-semibold transition",
            "border-stone-200 bg-white text-stone-800 hover:border-accent-200 hover:text-accent-700 hover:shadow-sm hover:scale-[1.03]",
            "focus:outline-none focus:ring-2 focus:ring-accent-200/60",
            "dark:border-white/10 dark:bg-black/20 dark:text-stone-100 dark:hover:bg-white/10 dark:focus:ring-accent-300/40",
          ].join(" ")}
        >
          <GithubIcon className="h-4 w-4" />
          GitHub
        </a>
      )}

      {videoHref && (
        <a
          href={videoHref}
          target="_blank"
          rel="noreferrer"
          onClick={(e) => e.stopPropagation()}
          className={[
            "inline-flex items-center gap-2 rounded-2xl border px-4 py-2 text-sm font-semibold transition",
            "border-stone-200 bg-white text-stone-800 hover:border-accent-200 hover:text-accent-700 hover:shadow-sm hover:scale-[1.03]",
            "focus:outline-none focus:ring-2 focus:ring-accent-200/60",
            "dark:border-white/10 dark:bg-black/20 dark:text-stone-100 dark:hover:bg-white/10 dark:focus:ring-accent-300/40",
          ].join(" ")}
        >
          <Video className="h-4 w-4" />
          Video
        </a>
      )}
    </>
  );

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onOpen}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpen();
        }
      }}
      className={[
        "group relative w-full cursor-pointer overflow-hidden rounded-3xl border p-8 text-left transition",
        "hover:-translate-y-0.5 focus:outline-none focus:ring-4",

        // ✅ LIGHT
        "border-stone-200 bg-gradient-to-br from-accent-50 via-white to-stone-50 shadow-sm",
        "hover:border-accent-200 hover:shadow-lg hover:shadow-accent-100/60",
        "focus:ring-accent-200/60",

        // ✅ DARK
        "dark:border-accent-400/20",
        "dark:bg-gradient-to-br dark:from-accent-950/70 dark:via-stone-950/60 dark:to-stone-950/40",
        "dark:shadow-xl dark:shadow-accent-500/10",
        "dark:hover:border-accent-300/60 dark:hover:shadow-accent-500/20",
        "dark:focus:ring-accent-300/30",
      ].join(" ")}
      aria-label={t("Otwórz szczegóły projektu", "Open project details")}
    >
      {/* glow */}
      <div
        className={[
          "pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full blur-3xl",
          "bg-accent-200/70",
          "dark:bg-accent-500/20",
        ].join(" ")}
      />

      <div className="relative grid gap-8 lg:grid-cols-[1.3fr_0.7fr] lg:items-center">
        {/* left */}
        <div className="space-y-4">
          <div
            className={[
              "inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-bold",
              "bg-accent-100 text-accent-700",
              "dark:bg-accent-500/15 dark:text-accent-200",
            ].join(" ")}
          >
            {t("Wyróżniony", "Featured")}
          </div>

          <h3 className="text-3xl font-extrabold tracking-tight text-stone-900 dark:text-white">
            {project.title}
          </h3>

          <p className="max-w-2xl text-sm leading-relaxed text-stone-600 dark:text-stone-200/90">
            {project.short[locale]}
          </p>

          <div className="flex flex-wrap gap-2 pt-2">
            {project.stack.slice(0, 8).map((s) => (
              <span
                key={s}
                className={[
                  "rounded-full px-3 py-1 text-xs font-semibold",
                  "bg-stone-900/5 text-stone-700",
                  "dark:bg-white/10 dark:text-stone-100",
                ].join(" ")}
              >
                {s}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <span
              className={[
                "inline-flex items-center gap-2 rounded-2xl px-5 py-3 text-sm font-bold transition",
                "bg-accent-600 text-white group-hover:bg-accent-700 group-hover:scale-[1.02]",
                "dark:bg-accent-500 dark:group-hover:bg-accent-400",
              ].join(" ")}
            >
              {t("Otwórz szczegóły", "Open details")}
              <ArrowRight className="h-4 w-4" />
            </span>
            {/* z miniaturą linki idą tutaj, bo prawa kolumna jest zajęta */}
            {project.image && links}
          </div>
        </div>

        {/* right: miniatura, a bez niej szybkie linki */}
        {project.image ? (
          <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-stone-200 shadow-sm dark:border-white/10">
            <Image
              src={project.image}
              alt={project.title}
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover object-top transition duration-500 group-hover:scale-[1.02]"
            />
          </div>
        ) : (
          <div
            className={[
              "rounded-3xl border p-6",
              "border-stone-200 bg-white/70",
              "dark:border-white/10 dark:bg-white/5",
            ].join(" ")}
          >
            <p className="text-xs font-semibold uppercase tracking-wide text-stone-500 dark:text-stone-200/70">
              {t("Szybkie linki", "Quick links")}
            </p>

            <div className="mt-4 flex flex-wrap gap-3">{links}</div>

            <div className="mt-5 text-sm text-stone-500 dark:text-stone-200/80">
              {t(
                "Kliknij kafelek, żeby zobaczyć opis, proces i materiały.",
                "Click the tile to see description, process and resources.",
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
