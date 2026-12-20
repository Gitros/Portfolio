"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Container from "@/components/layout/Container";
import SectionHead from "@/components/layout/SectionHead";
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
  legend: {
    pl: "Pomarańczowa kropka przy nazwie: używam tego na co dzień w pracy w Ideo.",
    en: "Orange dot next to a name: I use it daily at work at Ideo.",
  },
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
    <section id="skills" className="pt-24 lg:pt-36">
      <Container>
        <SectionHead title={t.title[locale]} subtitle={t.subtitle[locale]} />

        <p className="mt-6 flex items-center gap-3 text-[0.9375rem]">
          <span aria-hidden="true" className="h-3.5 w-3.5 shrink-0 rounded-full border-2 border-coal bg-orange" />
          {t.legend[locale]}
        </p>

        <div className="mt-8 grid gap-x-14 gap-y-8 lg:grid-cols-[minmax(0,1fr)_22.5rem] lg:items-start">
          <div onMouseLeave={() => setHoverId(null)}>
            {skillGroups.map((group) => (
              <div
                key={group.id}
                className="grid gap-x-8 gap-y-2 border-t-2 border-line py-6 sm:grid-cols-[10rem_minmax(0,1fr)]"
              >
                <h3 className="pt-2 font-bold text-soft">
                  {group.label[locale]}
                </h3>
                <div className="flex flex-wrap gap-x-6 gap-y-1">
                  {group.items.map((skill) => (
                    <SkillButton
                      key={skill.id}
                      name={skillName(skill, locale)}
                      daily={skill.daily}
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

          {/* szczegóły: obok na desktopie, na telefonie po wyborze przyklejone do dołu ekranu */}
          <aside
            aria-live="polite"
            className={cn(
              "relative rounded-[2rem] border-4 border-coal bg-white p-6 text-coal shadow-[8px_8px_0_var(--drop)] lg:sticky lg:bottom-auto lg:top-28 lg:min-h-[17.5rem] lg:p-7",
              active ? "max-lg:sticky max-lg:bottom-4" : undefined,
            )}
          >
            {/* ogonek dymka w stronę listy technologii */}
            <svg
              aria-hidden="true"
              viewBox="0 0 40 48"
              className="absolute -left-[2.2rem] top-12 hidden h-12 w-10 lg:block"
            >
              <path d="M33 8L4 40L33 34" fill="#fff" stroke="#1c1030" strokeWidth="4" strokeLinejoin="round" />
              <path d="M30.500 13H37V32H30.500z" fill="#fff" />
            </svg>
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
                <p className="display text-3xl">{t.pickTitle[locale]}</p>
                <p className="mt-3">{t.hint[locale]}</p>
              </>
            )}
          </aside>
        </div>
      </Container>
    </section>
  );
}

function SkillButton({
  name,
  daily,
  isActive,
  isPinned,
  isDimmed,
  onHover,
  onPin,
}: Readonly<{
  name: string;
  daily?: boolean;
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
        "flex min-h-11 cursor-pointer items-center gap-2 text-left text-xl font-bold transition-opacity sm:text-2xl",
        // zaznaczenie jak zakreślaczem
        isActive && "bg-orange text-coal shadow-[0_0_0_0.35rem_var(--orange)]",
        isDimmed && "opacity-50",
      )}
    >
      {daily && (
        <span
          aria-hidden="true"
          className="h-3 w-3 shrink-0 rounded-full border-2 border-coal bg-orange"
        />
      )}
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
    <div>
      <div className="flex items-start justify-between gap-3">
        <p className="display text-3xl">{skillName(skill, locale)}</p>
        {onUnpin && (
          <button
            type="button"
            onClick={onUnpin}
            aria-label={t.unpin[locale]}
            title={t.unpin[locale]}
            className="-mr-3 -mt-2 grid h-11 w-11 shrink-0 cursor-pointer place-items-center hover:bg-orange"
          >
            <X className="h-5 w-5" />
          </button>
        )}
      </div>
      {skill.daily && <p className="mt-2 font-bold">{t.daily[locale]}</p>}
      {skill.note && <p className="mt-2">{skill.note[locale]}</p>}

      {(used.length > 0 || !skill.note) && (
        <div className="mt-4">
          <p className="text-[0.9375rem]">
            {used.length > 0 ? t.inProjects[locale] : t.noProjects[locale]}
          </p>
          <ul className="flex flex-wrap gap-x-5 lg:block">
            {used.map((p) => (
              <li key={p.id}>
                <Link
                  href={`/${locale}/projects/${p.id}`}
                  className="link inline-block py-1 !text-[#5b21b6]"
                >
                  {p.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
