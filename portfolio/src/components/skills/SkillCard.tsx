"use client";

import type { Skill } from "@/data/skills";
import { levelDots, levelLabel, levelProgress } from "@/data/skills";
import { Clock, Rocket, Award } from "lucide-react";

type Locale = "pl" | "en";

function FactIcon({ kind }: Readonly<{ kind?: "time" | "projects" | "cert" }>) {
  if (kind === "time") return <Clock className="h-4 w-4" />;
  if (kind === "projects") return <Rocket className="h-4 w-4" />;
  if (kind === "cert") return <Award className="h-4 w-4" />;
  return null;
}

export default function SkillCard({
  skill,
  locale,
}: Readonly<{
  skill: Skill;
  locale: Locale;
}>) {
  const dots = levelDots[skill.level];
  const progress = levelProgress[skill.level];

  return (
    <div className="group rounded-2xl border border-stone-200 bg-white p-6 text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-accent-300 hover:shadow-lg dark:border-stone-800 dark:bg-stone-900 dark:hover:border-accent-400/60">
      <div className="flex items-start justify-between gap-6">
        <div>
          <h3 className="text-lg font-bold text-stone-900 transition group-hover:text-accent-700 dark:text-stone-100 dark:group-hover:text-accent-300">
            {skill.name}
          </h3>
          <p className="mt-1 text-sm text-accent-700 dark:text-accent-300">
            {levelLabel[skill.level][locale]}
          </p>
        </div>

        <div className="flex gap-1.5 pt-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <span
              key={i}
              className={[
                "h-2.5 w-2.5 rounded-full",
                i < dots
                  ? "bg-accent-600 dark:bg-accent-400"
                  : "bg-stone-200 dark:bg-stone-700",
              ].join(" ")}
            />
          ))}
        </div>
      </div>

      <div className="mt-4 h-2 w-full rounded-full bg-stone-100 dark:bg-stone-800">
        <div
          className="h-2 rounded-full bg-accent-600 transition-[width] duration-500 dark:bg-accent-400"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* FACTS: rozpycha w dół na hover */}
      {!!skill.facts?.length && (
        <div className="mt-4 grid grid-rows-[0fr] transition-all duration-300 ease-out group-hover:grid-rows-[1fr]">
          <div className="overflow-hidden">
            <div className="flex flex-wrap gap-2 pt-1">
              {skill.facts.slice(0, 2).map((f, idx) => (
                <div
                  key={idx}
                  className="inline-flex items-center gap-2 rounded-xl border border-stone-200 bg-white px-3 py-2 text-sm font-semibold text-accent-700 shadow-sm dark:border-stone-700 dark:bg-stone-950/90 dark:text-accent-300"
                >
                  <FactIcon kind={f.icon} />
                  <span>{f.text[locale]}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
