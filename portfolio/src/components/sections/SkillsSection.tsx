"use client";

import { useMemo, useState } from "react";
import Container from "@/components/layout/Container";
import { skills, type SkillCategoryId } from "@/data/skills";
import { Code2, Layers3, Palette, Wrench } from "lucide-react";
import TechCard from "../skills/TechCard";

type Locale = "pl" | "en";

const tabIcons: Record<SkillCategoryId, React.ElementType> = {
  languages: Code2,
  frameworks: Layers3,
  design: Palette,
  tools: Wrench,
};

const tabBase =
  "inline-flex items-center justify-center gap-2 rounded-2xl border px-5 py-3 text-sm font-semibold transition " +
  "focus:outline-none focus:ring-2 focus:ring-accent-300/60";

const tabActive =
  "bg-accent-600 text-white border-accent-600 shadow-sm " +
  "dark:bg-accent-500 dark:border-accent-500 dark:text-white";

const tabInactive =
  "bg-white text-stone-900 border-stone-200 cursor-pointer hover:border-accent-200 hover:text-accent-700 " +
  "dark:bg-stone-900 dark:text-stone-100 dark:border-stone-800 dark:hover:border-accent-400 dark:hover:text-accent-300";

export default function SkillsSection({
  locale,
}: Readonly<{ locale: Locale }>) {
  const [active, setActive] = useState<SkillCategoryId>("languages");

  const activeCategory = useMemo(
    () => skills.find((c) => c.id === active) ?? skills[0],
    [active],
  );

  const title = locale === "pl" ? "Umiejętności" : "Skills";
  const subtitle =
    locale === "pl"
      ? "Technologie i narzędzia, z którymi pracuję na co dzień"
      : "Technologies and tools I use day-to-day";

  return (
    <section id="skills" className="py-20">
      <Container>
        {/* header */}
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="mt-4 text-4xl font-extrabold tracking-tight text-stone-900 dark:text-stone-100">
            {title}
          </h2>
          <p className="mt-3 text-stone-600 dark:text-stone-300">{subtitle}</p>
        </div>

        {/* tabs */}
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {skills.map((c) => {
            const Icon = tabIcons[c.id];
            const isActive = c.id === active;

            return (
              <button
                key={c.id}
                type="button"
                onClick={() => setActive(c.id)}
                className={`${tabBase} ${isActive ? tabActive : tabInactive}`}
              >
                <Icon className="h-4 w-4" />
                {c.label[locale]}
              </button>
            );
          })}
        </div>

        {/* cards */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {activeCategory.items.map((s) => (
            <TechCard key={s.id} skill={s} locale={locale} />
          ))}
        </div>

        {/* all tags (opcjonalnie) */}
        <div className="mt-12 rounded-3xl border border-stone-200 bg-white p-6 shadow-sm dark:border-stone-800 dark:bg-stone-900">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-sm font-semibold text-stone-700 dark:text-stone-200">
              {locale === "pl" ? "Wszystkie technologie:" : "All technologies:"}
            </span>

            <div className="flex flex-wrap gap-2">
              {skills
                .flatMap((c) => c.items)
                .map((x) => x.name)
                .map((t) => (
                  <span
                    key={t}
                    className="rounded-lg border border-stone-200 bg-stone-50 px-3 py-1 text-xs font-semibold text-stone-700 dark:border-stone-800 dark:bg-stone-950 dark:text-stone-200"
                  >
                    {t}
                  </span>
                ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

function LegendItem({
  label,
  dots,
}: Readonly<{ label: string; dots: number }>) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex gap-1.5">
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
      <span>{label}</span>
    </div>
  );
}
