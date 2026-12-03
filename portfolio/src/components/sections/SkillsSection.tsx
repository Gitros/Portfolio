"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Briefcase, FolderGit2, MousePointerClick } from "lucide-react";
import Container from "@/components/layout/Container";
import type { Locale } from "@/i18n/locales";
import { projectsForSkill, skillGroups, type Skill } from "@/data/skills";
import { cn } from "@/lib/cn";

const t = {
  title: { pl: "Umiejętności", en: "Skills" },
  subtitle: {
    pl: "Technologie, z którymi pracuję. Kliknij którąś, żeby zobaczyć, gdzie jej używam.",
    en: "The technologies I work with. Click one to see where I use it.",
  },
  legendDaily: { pl: "używam na co dzień w pracy", en: "I use it daily at work" },
  hint: {
    pl: "Najedź na technologię, żeby podejrzeć, albo kliknij, żeby przypiąć szczegóły.",
    en: "Hover over a technology to preview it, or click to pin the details.",
  },
  daily: { pl: "Na co dzień w pracy w Ideo", en: "Daily at work at Ideo" },
  inProjects: { pl: "W projektach:", en: "In projects:" },
};

export default function SkillsSection({
  locale,
}: Readonly<{ locale: Locale }>) {
  // najechanie = podgląd, kliknięcie = przypięcie (zostaje po zjechaniu myszką,
  // więc można przejść do panelu i kliknąć link do projektu)
  const [hoverId, setHoverId] = useState<string | null>(null);
  const [pinnedId, setPinnedId] = useState<string | null>(null);
  const activeId = hoverId ?? pinnedId;

  const active = useMemo(
    () =>
      skillGroups.flatMap((g) => g.items).find((s) => s.id === activeId) ??
      null,
    [activeId],
  );

  return (
    <section id="skills" className="scroll-mt-[84px] py-20">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-4xl font-extrabold tracking-tight text-stone-900 dark:text-stone-100">
            {t.title[locale]}
          </h2>
          <p className="mt-3 text-stone-600 dark:text-stone-300">
            {t.subtitle[locale]}
          </p>
        </div>

        <div
          className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
          onMouseLeave={() => setHoverId(null)}
        >
          {skillGroups.map((group) => (
            <div
              key={group.id}
              className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm dark:border-stone-800 dark:bg-stone-900"
            >
              <h3 className="text-sm font-bold uppercase tracking-wide text-stone-500 dark:text-stone-400">
                {group.label[locale]}
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <SkillChip
                    key={skill.id}
                    skill={skill}
                    isActive={activeId === skill.id}
                    isPinned={pinnedId === skill.id}
                    isDimmed={activeId !== null && activeId !== skill.id}
                    onHover={() => setHoverId(skill.id)}
                    onPin={() => {
                      setPinnedId(skill.id);
                      setHoverId(null);
                    }}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* legenda */}
        <div className="mt-5 flex items-center justify-center gap-2 text-sm text-stone-500 dark:text-stone-400">
          <span className="h-2 w-2 rounded-full bg-accent-500" aria-hidden="true" />
          {t.legendDaily[locale]}
        </div>

        {/* szczegóły: stała wysokość, żeby strona nie skakała */}
        <div
          aria-live="polite"
          className="mx-auto mt-6 flex min-h-[132px] max-w-3xl items-center rounded-3xl border border-dashed border-stone-300 px-6 py-5 dark:border-stone-700"
        >
          {active ? (
            <SkillDetails skill={active} locale={locale} />
          ) : (
            <p className="flex w-full items-center justify-center gap-2 text-center text-sm text-stone-500 dark:text-stone-400">
              <MousePointerClick className="h-4 w-4 shrink-0" />
              {t.hint[locale]}
            </p>
          )}
        </div>
      </Container>
    </section>
  );
}

function SkillChip({
  skill,
  isActive,
  isPinned,
  isDimmed,
  onHover,
  onPin,
}: Readonly<{
  skill: Skill;
  isActive: boolean;
  isPinned: boolean;
  isDimmed: boolean;
  onHover: () => void;
  onPin: () => void;
}>) {
  return (
    <button
      type="button"
      onMouseEnter={onHover}
      onClick={onPin}
      aria-pressed={isPinned}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-sm font-semibold transition",
        "focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-400/60",
        isActive
          ? "border-accent-500 bg-accent-50 text-accent-800 dark:border-accent-400 dark:bg-accent-500/15 dark:text-accent-200"
          : "border-stone-200 bg-stone-50 text-stone-800 hover:border-accent-300 dark:border-stone-700 dark:bg-stone-950 dark:text-stone-100",
        isDimmed && "opacity-50",
      )}
    >
      {skill.daily && (
        <span className="h-1.5 w-1.5 rounded-full bg-accent-500" aria-hidden="true" />
      )}
      {skill.name}
    </button>
  );
}

function SkillDetails({
  skill,
  locale,
}: Readonly<{ skill: Skill; locale: Locale }>) {
  const used = projectsForSkill(skill);

  return (
    <div className="w-full space-y-2 text-sm">
      <p className="text-base font-bold text-stone-900 dark:text-stone-100">
        {skill.name}
      </p>

      {skill.daily && (
        <p className="flex items-center gap-2 text-stone-700 dark:text-stone-200">
          <Briefcase className="h-4 w-4 shrink-0 text-accent-600 dark:text-accent-400" />
          {t.daily[locale]}
        </p>
      )}

      {skill.note && (
        <p className="text-stone-700 dark:text-stone-200">{skill.note[locale]}</p>
      )}

      {used.length > 0 && (
        <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-stone-700 dark:text-stone-200">
          <FolderGit2 className="h-4 w-4 shrink-0 text-accent-600 dark:text-accent-400" />
          <span>{t.inProjects[locale]}</span>
          {used.map((p, i) => (
            <span key={p.id}>
              <Link
                href={`/${locale}/projects/${p.id}`}
                className="font-semibold text-accent-700 hover:underline dark:text-accent-300"
              >
                {p.title}
              </Link>
              {i < used.length - 1 && ","}
            </span>
          ))}
        </p>
      )}
    </div>
  );
}
