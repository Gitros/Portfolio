import type { Locale } from "@/i18n/locales";
import { projects } from "./projects";

type Text = Record<Locale, string>;

export type Skill = {
  id: string;
  name: string;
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

export const skillGroups: SkillGroup[] = [
  {
    id: "backend",
    label: { pl: "Backend", en: "Backend" },
    items: [
      { id: "cs", name: "C#", daily: true },
      { id: "dotnet", name: ".NET / ASP.NET Core", daily: true, aliases: [".NET", ".NET 8"] },
      { id: "ef", name: "EF Core", daily: true },
      { id: "rest", name: "REST API", daily: true, extraProjects: ["restaurant-ordering-app", "activityguard"] },
      { id: "cqrs", name: "CQRS / MediatR", extraProjects: ["restaurant-ordering-app"] },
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
      { id: "react", name: "React" },
      { id: "next", name: "Next.js" },
      { id: "tailwind", name: "Tailwind CSS", aliases: ["Tailwind"] },
    ],
  },
  {
    id: "devops",
    label: { pl: "DevOps i chmura", en: "DevOps & cloud" },
    items: [
      { id: "docker", name: "Docker", daily: true },
      { id: "k8s", name: "Kubernetes", daily: true },
      { id: "gitlab", name: "GitLab CI", daily: true },
      { id: "git", name: "Git", daily: true },
      { id: "grafana", name: "Grafana", daily: true },
      { id: "postman", name: "Postman", daily: true },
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
];

/** Projekty z portfolio, w których użyto danej technologii. */
export function projectsForSkill(skill: Skill) {
  const names = skill.aliases ?? [skill.name];
  return projects.filter(
    (p) =>
      p.stack.some((s) => names.includes(s)) ||
      skill.extraProjects?.includes(p.id),
  );
}
