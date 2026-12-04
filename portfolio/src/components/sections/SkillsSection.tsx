"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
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
  legendDaily: { pl: "na co dzień w pracy", en: "daily at work" },
  legendOther: { pl: "w projektach i nauce", en: "in projects and learning" },
  pickTitle: { pl: "Wybierz technologię", en: "Pick a technology" },
  hint: {
    pl: "Najedź, żeby podejrzeć, albo kliknij, żeby przypiąć. Zobaczysz, czy używam jej w pracy i w których projektach.",
    en: "Hover to preview or click to pin. You'll see whether I use it at work and in which projects.",
  },
  daily: { pl: "Na co dzień w pracy w Ideo", en: "Daily at work at Ideo" },
  notDaily: { pl: "Poza codzienną pracą", en: "Outside my daily work" },
  inProjects: { pl: "W projektach", en: "In projects" },
  noProjects: {
    pl: "Nie ma jej jeszcze w projektach na tej stronie.",
    en: "Not used in the projects on this page yet.",
  },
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

        <div className="mx-auto mt-12 grid max-w-6xl gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
          {/* grupy: jeden wiersz na grupę */}
          <div
            className="rounded-3xl border border-stone-200 bg-white shadow-sm dark:border-stone-800 dark:bg-stone-900"
            onMouseLeave={() => setHoverId(null)}
          >
            {skillGroups.map((group) => (
              <div
                key={group.id}
                className="grid gap-3 border-b border-stone-200 px-6 py-5 last:border-b-0 sm:grid-cols-[150px_1fr] sm:items-baseline sm:gap-6 dark:border-stone-800"
              >
                <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-stone-500 dark:text-stone-400">
                  {group.label[locale]}
                </h3>
                <div className="flex flex-wrap gap-2">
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

            {/* legenda */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 rounded-b-3xl bg-stone-50 px-6 py-3 text-xs text-stone-500 dark:bg-stone-950/40 dark:text-stone-400">
              <span className="inline-flex items-center gap-2">
                <span className="h-3 w-5 rounded border border-accent-300 bg-accent-100 dark:border-accent-400/40 dark:bg-accent-500/20" />
                {t.legendDaily[locale]}
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-3 w-5 rounded border border-stone-300 dark:border-stone-700" />
                {t.legendOther[locale]}
              </span>
            </div>
          </div>

          {/* szczegóły: obok na desktopie, pod spodem na telefonie */}
          <aside
            aria-live="polite"
            className="rounded-3xl border border-stone-200 bg-stone-100/60 p-6 lg:sticky lg:top-24 lg:self-start dark:border-stone-800 dark:bg-stone-900/50"
          >
            <div className="min-h-[150px]">
              {active ? (
                <SkillDetails skill={active} locale={locale} />
              ) : (
                <>
                  <p className="text-lg font-bold text-stone-900 dark:text-stone-100">
                    {t.pickTitle[locale]}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
                    {t.hint[locale]}
                  </p>
                </>
              )}
            </div>
          </aside>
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
        "rounded-lg border px-3 py-1.5 text-sm font-semibold transition",
        "focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-400/60",
        skill.daily
          ? "border-accent-200 bg-accent-50 text-accent-800 dark:border-accent-400/30 dark:bg-accent-500/10 dark:text-accent-200"
          : "border-stone-200 bg-transparent text-stone-700 dark:border-stone-700 dark:text-stone-200",
        isActive &&
          "border-accent-500 ring-1 ring-accent-500 dark:border-accent-400 dark:ring-accent-400",
        !isActive && "hover:border-accent-400",
        isDimmed && "opacity-45",
      )}
    >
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
    <div className="space-y-4 text-sm">
      <div>
        <p className="text-lg font-bold text-stone-900 dark:text-stone-100">
          {skill.name}
        </p>
        <p
          className={cn(
            "mt-1 font-semibold",
            skill.daily
              ? "text-accent-700 dark:text-accent-300"
              : "text-stone-500 dark:text-stone-400",
          )}
        >
          {skill.daily ? t.daily[locale] : t.notDaily[locale]}
        </p>
      </div>

      {skill.note && (
        <p className="leading-relaxed text-stone-700 dark:text-stone-300">
          {skill.note[locale]}
        </p>
      )}

      <div>
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-stone-500 dark:text-stone-400">
          {t.inProjects[locale]}
        </p>
        {used.length > 0 ? (
          <ul className="mt-2 space-y-1">
            {used.map((p) => (
              <li key={p.id}>
                <Link
                  href={`/${locale}/projects/${p.id}`}
                  className="font-semibold text-stone-900 underline decoration-accent-400/60 underline-offset-4 hover:text-accent-700 hover:decoration-accent-600 dark:text-stone-100 dark:hover:text-accent-300"
                >
                  {p.title} →
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-2 text-stone-500 dark:text-stone-400">
            {t.noProjects[locale]}
          </p>
        )}
      </div>
    </div>
  );
}
