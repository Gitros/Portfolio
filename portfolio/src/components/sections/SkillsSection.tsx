"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Container from "@/components/layout/Container";
import type { Locale } from "@/i18n/locales";
import { X } from "lucide-react";
import {
  projectsForSkill,
  skillGroups,
  skillName,
  type Skill,
} from "@/data/skills";
import { cn } from "@/lib/cn";

const t = {
  title: { pl: "Umiejętności", en: "Skills" },
  subtitle: {
    pl: "Technologie, z którymi pracuję. Kliknij którąś, żeby zobaczyć, gdzie jej używam.",
    en: "The technologies I work with. Click one to see where I use it.",
  },
  pickTitle: { pl: "Wybierz technologię", en: "Pick a technology" },
  hint: {
    pl: "Najedź, żeby podejrzeć, albo kliknij, żeby przypiąć (ponowne kliknięcie odpina). Zobaczysz, czy używam jej w pracy i w których projektach.",
    en: "Hover to preview or click to pin (click again to unpin). You'll see whether I use it at work and in which projects.",
  },
  daily: { pl: "Na co dzień w pracy w Ideo", en: "Daily at work at Ideo" },
  unpin: { pl: "Odepnij", en: "Unpin" },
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

  // Esc odpina
  useEffect(() => {
    if (!pinnedId) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPinnedId(null);
    };
    globalThis.addEventListener("keydown", onKey);
    return () => globalThis.removeEventListener("keydown", onKey);
  }, [pinnedId]);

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
                      name={skillName(skill, locale)}
                      isActive={activeId === skill.id}
                      isPinned={pinnedId === skill.id}
                      isDimmed={activeId !== null && activeId !== skill.id}
                      onHover={() => setHoverId(skill.id)}
                      onPin={() => {
                        // drugie kliknięcie w przypiętą odpina
                        setPinnedId((prev) =>
                          prev === skill.id ? null : skill.id,
                        );
                        setHoverId(null);
                      }}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* szczegóły: obok na desktopie, pod spodem na telefonie */}
          <aside
            aria-live="polite"
            className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm dark:border-stone-800 dark:bg-stone-900"
          >
            <div className="min-h-[150px]">
              {active ? (
                <SkillDetails
                  skill={active}
                  locale={locale}
                  onUnpin={
                    pinnedId === active.id && !hoverId
                      ? () => setPinnedId(null)
                      : undefined
                  }
                />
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
  name,
  isActive,
  isPinned,
  isDimmed,
  onHover,
  onPin,
}: Readonly<{
  name: string;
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
        isActive
          ? "border-accent-500 bg-accent-50 text-accent-800 ring-1 ring-accent-500 dark:border-accent-400 dark:bg-accent-500/10 dark:text-accent-200 dark:ring-accent-400"
          : "border-stone-200 bg-stone-50 text-stone-800 hover:border-accent-400 dark:border-stone-700 dark:bg-stone-950 dark:text-stone-100",
        isDimmed && "opacity-45",
      )}
    >
      {name}
    </button>
  );
}

function SkillDetails({
  skill,
  locale,
  onUnpin,
}: Readonly<{ skill: Skill; locale: Locale; onUnpin?: () => void }>) {
  const used = projectsForSkill(skill);

  return (
    <div className="space-y-4 text-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-lg font-bold text-stone-900 dark:text-stone-100">
            {skillName(skill, locale)}
          </p>
          {skill.daily && (
            <p className="mt-1 font-semibold text-accent-700 dark:text-accent-300">
              {t.daily[locale]}
            </p>
          )}
        </div>
        {onUnpin && (
          <button
            type="button"
            onClick={onUnpin}
            aria-label={t.unpin[locale]}
            title={t.unpin[locale]}
            className="-mr-2 -mt-1 grid h-8 w-8 shrink-0 place-items-center rounded-lg text-stone-500 hover:bg-stone-100 hover:text-stone-900 dark:text-stone-400 dark:hover:bg-stone-800 dark:hover:text-stone-100"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {skill.note && (
        <p className="leading-relaxed text-stone-700 dark:text-stone-300">
          {skill.note[locale]}
        </p>
      )}

      {(used.length > 0 || !skill.note) && (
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
      )}
    </div>
  );
}
