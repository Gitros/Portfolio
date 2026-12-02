"use client";

import type { Project } from "@/data/projects";

export default function ProjectCard({
  project,
  locale,
  onOpen,
}: Readonly<{
  project: Project;
  locale: "pl" | "en";
  onOpen: () => void;
}>) {
  return (
    <button
      onClick={onOpen}
      className="group relative rounded-2xl border border-stone-200 bg-white p-6 text-left transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-xl hover:shadow-accent-100/60 hover:border-accent-300 focus:outline-none focus:ring-4 focus:ring-accent-200/60 dark:border-stone-800 dark:bg-stone-900 dark:hover:border-accent-500/40 dark:hover:shadow-accent-500/10 dark:focus:ring-accent-500/20"
    >
      <h3 className="text-lg font-semibold text-stone-900 transition-colors group-hover:text-accent-700 dark:text-stone-100 dark:group-hover:text-accent-300">
        {project.title}
      </h3>
      <p className="mt-2 text-sm muted">{project.short[locale]}</p>

      <div className="mt-4 flex flex-wrap gap-2">
        {project.stack.slice(0, 4).map((t) => (
          <span
            key={t}
            className="rounded-full bg-stone-100 px-2 py-0.5 text-xs text-stone-800 dark:bg-stone-800 dark:text-stone-200"
          >
            {t}
          </span>
        ))}
        {project.stack.length > 4 && (
          <span className="text-xs muted">+{project.stack.length - 4}</span>
        )}
      </div>
    </button>
  );
}
