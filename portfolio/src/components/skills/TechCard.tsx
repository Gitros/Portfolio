"use client";

import type { Skill } from "@/data/skills";
import {
  Code2,
  Braces,
  FileCode2,
  Hash,
  Database,
  Globe,
  Layers3,
  Atom,
  Triangle,
  Wind,
  TestTube2,
  GitBranch,
  Box,
  Cloud,
  ShieldCheck,
  Palette,
  Layout,
  PanelsTopLeft,
  Workflow,
  Wrench,
  Terminal,
} from "lucide-react";

type Locale = "pl" | "en";

function pickMeta(skill: Skill, locale: Locale) {
  const facts = skill.facts?.slice(0, 2).map((f) => f.text[locale]) ?? [];
  return facts.join(" • ");
}

// Ikony per skill.id (Twoje ID z skills.ts)
const skillIcons: Record<string, React.ElementType> = {
  // languages
  ts: FileCode2,
  js: Braces,
  cs: Hash,
  sql: Database,
  htmlcss: Globe,

  // frameworks
  dotnet: Layers3,
  ef: Database,
  react: Atom,
  next: Triangle,
  tailwind: Wind,
  xunit: TestTube2,
  mediatR: Workflow,

  // design
  figma: Layout,
  miro: PanelsTopLeft,
  ux: Palette,
  responsive: Layout,

  // tools
  git: GitBranch,
  vscode: Terminal,
  docker: Box,
  vercel: Cloud,
  azure: ShieldCheck,
};

export default function TechCard({
  skill,
  locale,
}: Readonly<{
  skill: Skill;
  locale: Locale;
}>) {
  const meta = pickMeta(skill, locale);
  const Icon = skillIcons[skill.id] ?? Code2;

  return (
    <div className="rounded-3xl border border-accent-100 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-accent-200 hover:shadow-md dark:border-stone-800 dark:bg-stone-900 dark:hover:border-accent-400/40">
      <div className="flex items-start gap-4">
        <div
          className="grid h-12 w-12 place-items-center rounded-2xl bg-accent-50 text-accent-700 dark:bg-accent-500/10 dark:text-accent-300"
          aria-hidden="true"
        >
          <Icon className="h-6 w-6" />
        </div>

        <div className="min-w-0">
          <h3 className="truncate text-lg font-extrabold text-stone-900 dark:text-stone-100">
            {skill.name}
          </h3>

          {meta ? (
            <p className="mt-1 text-sm font-semibold text-accent-700 dark:text-accent-300">
              {meta}
            </p>
          ) : (
            <p className="mt-1 text-sm text-stone-500 dark:text-stone-400">
              {locale === "pl" ? "W moim stacku" : "In my stack"}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
