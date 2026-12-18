import type { Locale } from "@/i18n/locales";

type Text = Record<Locale, string>;

export type TimelineEntry = {
  id: string;
  date: Text;
  title: Text;
  org: Text;
  /** drobny dopisek pod nazwą firmy, np. formalne stanowisko */
  note?: Text;
  description: Text;
  bullets?: Record<Locale, string[]>;
  tags?: string[];
  /** ścieżka bez locale, np. "/projects/restaurant-ordering-app" */
  link?: { href: string; label: Text };
  current?: boolean;
};

export type Certificate = {
  id: string;
  /** wyróżniony dużą kartą */
  main?: boolean;
  /** skrót pokazywany dużym drukiem, np. "AZ-104" */
  code: string;
  name: Text;
  date: Text;
  inProgress?: boolean;
};

export const experience: TimelineEntry[] = [
  {
    id: "ideo",
    current: true,
    date: { pl: "03.2026 - obecnie", en: "Mar 2026 - present" },
    title: { pl: "Full-stack Developer (.NET)", en: "Full-stack Developer (.NET)" },
    org: {
      pl: "Ideo · software house, Rzeszów",
      en: "Ideo · software house, Rzeszów, Poland",
    },
    note: { pl: "stanowisko: Webdeveloper", en: "job title: Webdeveloper" },
    description: {
      pl: "Tworzę aplikacje webowe dla klientów i pracuję z nimi bezpośrednio: analizujemy razem zadania, wyceniam je i proponuję usprawnienia. Technicznie głównie backend w .NET, a także panel administracyjny w Nuxt/Vue.",
      en: "I build web applications for clients and work with them directly: we analyse tasks together, I estimate them and propose improvements. On the technical side mostly the .NET backend, plus the admin panel in Nuxt/Vue.",
    },
    bullets: {
      pl: [
        "Bezpośredni kontakt z klientem, udział w analizie zadań i wycenach",
        "Proponuję klientom własne rozwiązania i usprawnienia",
        "Backend w .NET: API, modele danych, migracje baz danych",
        "Panel administracyjny w Nuxt/Vue",
        "Migracje projektów i treści ze starszych systemów na nową platformę",
      ],
      en: [
        "Direct client contact, taking part in task analysis and estimates",
        "Proposing my own solutions and improvements to clients",
        ".NET backend: APIs, data models, database migrations",
        "Admin panel in Nuxt/Vue",
        "Migrating projects and content from legacy systems to a new platform",
      ],
    },
    tags: [
      "C#",
      ".NET",
      "EF Core",
      "PostgreSQL",
      "REST API",
      "Nuxt",
      "Vue",
      "TypeScript",
      "Docker",
      "Kubernetes",
      "GitLab CI",
      "Grafana",
      "Postman",
    ],
  },
  {
    id: "piccolo",
    date: { pl: "2023-2026", en: "2023-2026" },
    title: { pl: "Administrator strony internetowej", en: "Website Administrator" },
    org: { pl: "Piccolo · restauracja", en: "Piccolo · restaurant" },
    description: {
      pl: "Prowadziłem stronę internetową restauracji. Z własnej inicjatywy zaproponowałem wewnętrzną aplikację dla kelnerów, zebrałem 5-osobowy zespół i koordynowałem jego pracę nad aplikacją.",
      en: "I ran the restaurant's website. On my own initiative I proposed an internal app for the waiting staff, put together a 5-person team and coordinated its work on the app.",
    },
    link: {
      href: "/projects/restaurant-ordering-app",
      label: { pl: "Zobacz projekt OrderingApp", en: "See the OrderingApp project" },
    },
  },
  {
    id: "esports",
    date: { pl: "2020-2023", en: "2020-2023" },
    title: {
      pl: "Organizator turniejów esportowych",
      en: "Esports tournament organizer",
    },
    org: { pl: "Ezsat · projekt społecznościowy", en: "Ezsat · community project" },
    description: {
      pl: "Organizowałem turnieje dla społeczności graczy: planowanie, zapisy, przebieg rozgrywek i kontakt z uczestnikami.",
      en: "I organized tournaments for a gaming community: planning, sign-ups, running the matches and staying in touch with players.",
    },
  },
];

export const education: TimelineEntry[] = [
  {
    id: "uni",
    current: true,
    date: { pl: "2023-2027 (planowane)", en: "2023-2027 (expected)" },
    title: {
      pl: "Informatyka · studia inżynierskie (zaoczne)",
      en: "Computer Science · BEng (part-time)",
    },
    org: {
      pl: "Wyższa Szkoła Biznesu - National Louis University",
      en: "WSB - National Louis University",
    },
    description: {
      pl: "Specjalizacja: Programista Aplikacji Biznesowych.",
      en: "Specialization: Business Application Developer.",
    },
  },
  {
    id: "tech",
    date: { pl: "2019-2023", en: "2019-2023" },
    title: { pl: "Technik informatyk", en: "IT Technician" },
    org: {
      pl: "Zespół Szkół Agro-Technicznych w Ropczycach",
      en: "Zespół Szkół Agro-Technicznych, Ropczyce",
    },
    description: {
      pl: "Kwalifikacje zawodowe INF.02 i INF.03, certyfikat grafika.",
      en: "Vocational qualifications INF.02 and INF.03, graphic design certificate.",
    },
  },
];

export const certificates: Certificate[] = [
  {
    id: "az104",
    main: true,
    code: "AZ-104",
    name: {
      pl: "Microsoft Certified: Azure Administrator Associate",
      en: "Microsoft Certified: Azure Administrator Associate",
    },
    date: { pl: "uzyskany 08.2026 · ważny do 08.2027", en: "earned Aug 2026 · valid until Aug 2027" },
  },
  {
    id: "az305",
    code: "AZ-305",
    name: {
      pl: "Microsoft Certified: Azure Solutions Architect Expert",
      en: "Microsoft Certified: Azure Solutions Architect Expert",
    },
    date: { pl: "w trakcie nauki", en: "in progress" },
    inProgress: true,
  },
  {
    id: "inf03",
    code: "INF.03",
    name: {
      pl: "Tworzenie i administrowanie stronami i aplikacjami internetowymi oraz bazami danych",
      en: "Creating and administering websites, web applications and databases (Polish vocational qualification)",
    },
    date: { pl: "uzyskany 2023", en: "earned 2023" },
  },
  {
    id: "inf02",
    code: "INF.02",
    name: {
      pl: "Administracja i eksploatacja systemów komputerowych, urządzeń peryferyjnych i lokalnych sieci komputerowych",
      en: "Administering and operating computer systems, peripherals and local networks (Polish vocational qualification)",
    },
    date: { pl: "uzyskany 2022", en: "earned 2022" },
  },
];
