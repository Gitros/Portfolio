"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Award, BriefcaseBusiness, GraduationCap } from "lucide-react";
import Container from "@/components/layout/Container";
import type { Locale } from "@/i18n/locales";
import {
  certificates,
  education,
  experience,
  type TimelineEntry,
} from "@/data/experience";
import { cn } from "@/lib/cn";

type Tab = "experience" | "education";

const t = {
  title: { pl: "Doświadczenie i edukacja", en: "Experience & education" },
  subtitle: {
    pl: "Gdzie pracuję, czego się nauczyłem i w którą stronę idę.",
    en: "Where I work, what I've learned and where I'm heading.",
  },
  experience: { pl: "Doświadczenie", en: "Experience" },
  education: { pl: "Edukacja", en: "Education" },
  certificates: { pl: "Certyfikaty", en: "Certificates" },
};

export default function ExperienceSection({
  locale,
}: Readonly<{ locale: Locale }>) {
  const [tab, setTab] = useState<Tab>("experience");

  return (
    <section id="experience" className="scroll-mt-[84px] py-20">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-4xl font-extrabold tracking-tight text-stone-900 dark:text-stone-100">
            {t.title[locale]}
          </h2>
          <p className="mt-3 text-stone-600 dark:text-stone-300">
            {t.subtitle[locale]}
          </p>
        </div>

        {/* mobile: przełącznik kolumn */}
        <div
          role="tablist"
          className="mx-auto mt-10 grid max-w-sm grid-cols-2 gap-1 rounded-2xl border border-stone-200 bg-white p-1 lg:hidden dark:border-stone-800 dark:bg-stone-900"
        >
          {(["experience", "education"] as const).map((id) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={tab === id}
              onClick={() => setTab(id)}
              className={cn(
                "rounded-xl px-4 py-2 text-sm font-semibold transition",
                tab === id
                  ? "bg-accent-600 text-white dark:bg-accent-500"
                  : "text-stone-700 hover:text-accent-700 dark:text-stone-200 dark:hover:text-accent-300",
              )}
            >
              {t[id][locale]}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-12 lg:mt-14 lg:grid-cols-2 lg:gap-16">
          <div className={cn(tab !== "experience" && "hidden lg:block")}>
            <ColumnHeader
              icon={<BriefcaseBusiness className="h-5 w-5" />}
              label={t.experience[locale]}
            />
            <Timeline entries={experience} locale={locale} />
          </div>

          <div className={cn(tab !== "education" && "hidden lg:block")}>
            <ColumnHeader
              icon={<GraduationCap className="h-5 w-5" />}
              label={t.education[locale]}
            />
            <Timeline entries={education} locale={locale} />

            <div className="mt-10">
              <ColumnHeader
                icon={<Award className="h-5 w-5" />}
                label={t.certificates[locale]}
              />
              <ul className="space-y-3">
                {certificates.map((c) => (
                  <li
                    key={c.id}
                    className={cn(
                      "flex flex-col gap-1 rounded-2xl border px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4",
                      c.inProgress
                        ? "border-dashed border-stone-300 dark:border-stone-700"
                        : "border-stone-200 bg-white dark:border-stone-800 dark:bg-stone-900",
                    )}
                  >
                    <span className="text-sm font-semibold text-stone-900 dark:text-stone-100">
                      {c.name}
                    </span>
                    <span
                      className={cn(
                        "shrink-0 text-sm",
                        c.inProgress
                          ? "text-stone-500 dark:text-stone-400"
                          : "font-semibold text-accent-700 dark:text-accent-300",
                      )}
                    >
                      {c.date[locale]}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

function ColumnHeader({
  icon,
  label,
}: Readonly<{ icon: React.ReactNode; label: string }>) {
  return (
    <div className="mb-6 flex items-center gap-3">
      <span className="grid h-10 w-10 place-items-center rounded-2xl bg-accent-50 text-accent-700 dark:bg-accent-500/10 dark:text-accent-300">
        {icon}
      </span>
      <h3 className="text-xl font-bold text-stone-900 dark:text-stone-100">
        {label}
      </h3>
    </div>
  );
}

function Timeline({
  entries,
  locale,
}: Readonly<{ entries: TimelineEntry[]; locale: Locale }>) {
  return (
    <ol className="relative ml-5 border-l border-stone-200 dark:border-stone-800">
      {entries.map((e) => (
        <li key={e.id} className="relative pb-10 pl-8 last:pb-0">
          <span
            aria-hidden="true"
            className={cn(
              "absolute -left-[7px] top-1.5 h-3.5 w-3.5 rounded-full border-2",
              e.current
                ? "border-accent-500 bg-accent-500 shadow-[0_0_0_5px_rgba(212,108,44,0.18)]"
                : "border-stone-300 bg-stone-50 dark:border-stone-600 dark:bg-stone-950",
            )}
          />

          <p className="text-sm font-semibold text-accent-700 dark:text-accent-300">
            {e.date[locale]}
          </p>
          <h4 className="mt-1 text-lg font-bold text-stone-900 dark:text-stone-100">
            {e.title[locale]}
          </h4>
          <p className="text-sm font-medium text-stone-600 dark:text-stone-300">
            {e.org[locale]}
          </p>
          {e.note && (
            <p className="text-xs text-stone-500 dark:text-stone-400">
              {e.note[locale]}
            </p>
          )}

          <p className="mt-3 leading-relaxed text-stone-700 dark:text-stone-200">
            {e.description[locale]}
          </p>

          {e.bullets && (
            <ul className="mt-3 space-y-1.5 text-sm text-stone-600 dark:text-stone-300">
              {e.bullets[locale].map((b) => (
                <li key={b} className="flex gap-2">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-500"
                  />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          )}

          {e.tags && (
            <div className="mt-4 flex flex-wrap gap-1.5">
              {e.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-lg bg-stone-100 px-2 py-0.5 text-xs font-semibold text-stone-700 dark:bg-stone-800 dark:text-stone-200"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          {e.link && (
            <Link
              href={`/${locale}${e.link.href}`}
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-accent-700 hover:underline dark:text-accent-300"
            >
              {e.link.label[locale]}
              <ArrowRight className="h-4 w-4" />
            </Link>
          )}
        </li>
      ))}
    </ol>
  );
}
