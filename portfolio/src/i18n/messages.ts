import type { Locale } from "./locales";

export type Messages = {
  nav: {
    projects: string;
    experience: string;
    skills: string;
    about: string;
    contact: string;
  };
  hero: {
    badge: string;
    title1: string;
    title2: string;
    subtitle: string;
    ctaProjects: string;
    ctaCv: string;
  };
};

const pl: Messages = {
  nav: {
    projects: "Projekty",
    experience: "Doświadczenie",
    skills: "Umiejętności",
    about: "O mnie",
    contact: "Kontakt",
  },
  hero: {
    badge: "Cześć, jestem Jakub",
    title1: "Full-stack",
    title2: "Developer",
    subtitle:
      "Z naciskiem na .NET. Tworzę aplikacje webowe w software housie Ideo. Mam certyfikat Azure AZ-104 i rozwijam się w stronę Cloud/DevOps.",
    ctaProjects: "Zobacz projekty",
    ctaCv: "Pobierz CV",
  },
};

const en: Messages = {
  nav: {
    projects: "Projects",
    experience: "Experience",
    skills: "Skills",
    about: "About",
    contact: "Contact",
  },
  hero: {
    badge: "Hi, I'm Jakub",
    title1: "Full-stack",
    title2: "Developer",
    subtitle:
      "With a focus on .NET. I build web applications at the Ideo software house. Azure AZ-104 certified and growing towards Cloud/DevOps.",
    ctaProjects: "See projects",
    ctaCv: "Download CV",
  },
};

export function getMessages(locale: Locale): Messages {
  return locale === "en" ? en : pl;
}
