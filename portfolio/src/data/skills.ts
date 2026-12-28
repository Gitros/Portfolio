import type { Locale } from "@/i18n/locales";
import { projects } from "./projects";

type Text = Record<Locale, string>;

export type Skill = {
  id: string;
  name: string;
  /** nazwa zależna od języka, gdy nie jest nazwą własną (np. „Sieci komputerowe”) */
  localName?: Text;
  /** używam na co dzień w pracy (Ideo) */
  daily?: boolean;
  /** nazwy ze `stack` projektów, które oznaczają tę technologię (domyślnie: name) */
  aliases?: string[];
  /** dodatkowe projekty (id), gdy technologii nie ma w `stack`, np. CQRS opisany w highlights */
  extraProjects?: string[];
  /** krótki dopisek zamiast / obok listy projektów */
  note?: Text;
};

export type SkillGroup = {
  id: string;
  label: Text;
  items: Skill[];
};

/** znane z pracy, ale bez oznaczenia „na co dzień” */
const fromWork: Text = {
  pl: "Znam z pracy w Ideo.",
  en: "I know it from my work at Ideo.",
};

export const skillGroups: SkillGroup[] = [
  {
    id: "backend",
    label: { pl: "Backend", en: "Backend" },
    items: [
      { id: "cs", name: "C#", daily: true },
      { id: "dotnet", name: ".NET / ASP.NET Core", daily: true, aliases: [".NET", ".NET 8", ".NET 10"] },
      { id: "ef", name: "EF Core", daily: true },
      { id: "rest", name: "REST API", daily: true, extraProjects: ["restaurant-ordering-app", "activityguard"] },
      { id: "cqrs", name: "CQRS / MediatR", aliases: ["MediatR"], extraProjects: ["restaurant-ordering-app"] },
      { id: "fluentvalidation", name: "FluentValidation", daily: true },
      { id: "tests", name: "xUnit / Moq", aliases: ["xUnit", "Moq"] },
      { id: "auth", name: "Keycloak / JWT", aliases: ["Keycloak", "JWT"] },
    ],
  },
  {
    id: "databases",
    label: { pl: "Bazy danych", en: "Databases" },
    items: [
      { id: "postgres", name: "PostgreSQL", daily: true },
      { id: "sqlserver", name: "SQL Server" },
      { id: "firebird", name: "Firebird", aliases: ["Firebird 5.0"] },
    ],
  },
  {
    id: "frontend",
    label: { pl: "Frontend", en: "Frontend" },
    items: [
      { id: "ts", name: "TypeScript", daily: true },
      { id: "vue", name: "Vue / Nuxt", daily: true },
      { id: "react", name: "React", aliases: ["React", "React Native"] },
      { id: "next", name: "Next.js" },
      { id: "tailwind", name: "Tailwind CSS", aliases: ["Tailwind"] },
    ],
  },
  {
    id: "devops",
    label: { pl: "DevOps i chmura", en: "DevOps & cloud" },
    items: [
      { id: "docker", name: "Docker", note: fromWork },
      { id: "k8s", name: "Kubernetes", note: fromWork },
      { id: "gitlab", name: "GitLab CI", note: fromWork },
      { id: "grafana", name: "Grafana", note: fromWork },
      {
        id: "azure",
        name: "Azure",
        note: {
          pl: "Certyfikat AZ-104, w trakcie nauki do AZ-305",
          en: "AZ-104 certified, studying for AZ-305",
        },
      },
    ],
  },
  {
    id: "tools",
    label: { pl: "Narzędzia", en: "Tools" },
    items: [
      { id: "git", name: "Git", daily: true },
      { id: "postman", name: "Postman", daily: true },
    ],
  },
  {
    id: "ai",
    label: { pl: "AI", en: "AI" },
    items: [
      {
        id: "agents",
        name: "Praca z agentami",
        localName: { pl: "Praca z agentami", en: "Working with agents" },
        note: {
          pl: "Ustalam z agentem plan, a on wprowadza zmiany małymi krokami. Czytam diff, uruchamiam testy i to ja odpowiadam za kod.",
          en: "I agree on a plan with the agent and it makes changes in small steps. I read the diff, run the tests and I'm responsible for the code.",
        },
      },
      {
        id: "claude",
        name: "Claude Code",
        note: {
          pl: "Agent, z którym rozwijam m.in. tę stronę.",
          en: "The agent I use for work such as developing this website.",
        },
      },
      {
        id: "codex",
        name: "Codex",
        note: { pl: "Używam go w pracy w Ideo.", en: "I use it at work at Ideo." },
      },
    ],
  },
  {
    id: "basics",
    label: { pl: "Podstawy", en: "Basics" },
    items: [
      {
        id: "php",
        name: "PHP / Laravel",
        note: {
          pl: "Projekty na studiach, m.in. aplikacja w Laravelu.",
          en: "University projects, including a Laravel app.",
        },
      },
      {
        id: "linux",
        name: "Linux",
        note: {
          pl: "Podstawy z technikum informatycznego (INF.02).",
          en: "Basics from IT technical school (INF.02).",
        },
      },
      {
        id: "networks",
        name: "Sieci komputerowe",
        localName: { pl: "Sieci komputerowe", en: "Computer networks" },
        note: {
          pl: "Podstawy z technikum informatycznego (INF.02).",
          en: "Basics from IT technical school (INF.02).",
        },
      },
    ],
  },
];

export function skillName(skill: Skill, locale: Locale) {
  return skill.localName?.[locale] ?? skill.name;
}

/** Projekty z portfolio, w których użyto danej technologii. */
export function projectsForSkill(skill: Skill) {
  const names = skill.aliases ?? [skill.name];
  return projects.filter(
    (p) =>
      p.stack.some((s) => names.includes(s)) ||
      skill.extraProjects?.includes(p.id),
  );
}
