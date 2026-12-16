import type { Locale } from "./locales";

export type Messages = {
  nav: {
    start: string;
    projects: string;
    experience: string;
    skills: string;
    about: string;
    contact: string;
  };
  hero: {
    title: string;
    subtitle: string;
    ctaProjects: string;
    ctaCv: string;
  };
};

const pl: Messages = {
  nav: {
    start: "Start",
    projects: "Projekty",
    experience: "Doświadczenie",
    skills: "Umiejętności",
    about: "O mnie",
    contact: "Kontakt",
  },
  hero: {
    title: "Cześć, jestem Jakub. Tworzę aplikacje w .NET i jadę w stronę chmury.",
    subtitle:
      "Full-stack Developer z naciskiem na backend. Pracuję w software housie Ideo, mam certyfikat Azure AZ-104 i rozwijam się w kierunku Cloud/DevOps.",
    ctaProjects: "Zobacz projekty",
    ctaCv: "Pobierz CV",
  },
};

const en: Messages = {
  nav: {
    start: "Start",
    projects: "Projects",
    experience: "Experience",
    skills: "Skills",
    about: "About",
    contact: "Contact",
  },
  hero: {
    title: "Hi, I'm Jakub. I build .NET apps and I'm heading for the cloud.",
    subtitle:
      "Full-stack Developer with a focus on the backend. I work at the Ideo software house, I'm Azure AZ-104 certified and growing towards Cloud/DevOps.",
    ctaProjects: "See projects",
    ctaCv: "Download CV",
  },
};

export function getMessages(locale: Locale): Messages {
  return locale === "en" ? en : pl;
}
