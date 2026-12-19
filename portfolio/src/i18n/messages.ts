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
    title: "Cześć, tu Jakub. Oprowadzę Cię po moim doświadczeniu.",
    subtitle:
      "Jestem full-stack developerem .NET w software housie Ideo i mam certyfikat Azure Administrator (AZ-104). Po drodze zobaczysz miejsca, w których pracowałem, moje projekty i technologie, których używam.",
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
    title: "Hi, I'm Jakub. Let me show you around my work.",
    subtitle:
      "I'm a full-stack .NET developer at the Ideo software house and a certified Azure Administrator (AZ-104). Along the way you'll see the places I've worked, my projects and the technologies I use.",
    ctaProjects: "See projects",
    ctaCv: "Download CV",
  },
};

export function getMessages(locale: Locale): Messages {
  return locale === "en" ? en : pl;
}
