import type { Localized } from "./story";

/**
 * Podsumowanie trasy na dole podstron: po co powstał projekt i co mi dał.
 * „why” wpisuję tylko tam, gdzie powód jest potwierdzony (np. w README repozytorium).
 */
export type ProjectJourney = {
  /** kolor schematu projektu na stronie głównej */
  color: string;
  why?: Localized;
  gave: { pl: string[]; en: string[] };
};

export const journeys: Record<string, ProjectJourney> = {
  "restaurant-ordering-app": {
    color: "#ff9233",
    // potwierdzone we wpisie o Piccolo w experience.ts
    why: {
      pl: "Pracując dla restauracji Piccolo, z własnej inicjatywy zaproponowałem wewnętrzną aplikację dla kelnerów i zebrałem do niej 5-osobowy zespół.",
      en: "While working for the Piccolo restaurant, I proposed an internal app for the waiting staff on my own initiative and put together a 5-person team to build it.",
    },
    gave: {
      pl: [
        "Prowadzenie 5-osobowego zespołu: spotkania 2 razy w tygodniu, podział zadań na Kanbanie",
        "Kontrakty API uzgadniane z frontendem i poprawki po feedbacku",
        "Code review z seniorem: czytelność, edge case'y i granice warstw",
      ],
      en: [
        "Leading a 5-person team: twice-weekly meetings, splitting work on a Kanban board",
        "API contracts agreed with the frontend and changes after feedback",
        "Code reviews with a senior: readability, edge cases and layer boundaries",
      ],
    },
  },
  "supplement-store": {
    color: "#7c3aed",
    gave: {
      pl: [
        "Reguły biznesowe w encjach zamiast w kontrolerach",
        "Optymistyczną współbieżność w praktyce: xmin i 409 zamiast nadpisania stanu",
        "Testy integracyjne na prawdziwym PostgreSQL (Testcontainers) i CI w GitHub Actions",
        "Aplikację mobilną w React Native z logowaniem JWT",
      ],
      en: [
        "Business rules in entities instead of controllers",
        "Optimistic concurrency in practice: xmin and a 409 instead of overwritten stock",
        "Integration tests on a real PostgreSQL (Testcontainers) and CI in GitHub Actions",
        "A React Native mobile app with JWT login",
      ],
    },
  },
  activityguard: {
    color: "#cdb6f7",
    why: {
      pl: "Chciałem pokazać w portfolio coś więcej niż CRUD: projektowanie systemu, audyt i obserwowalność.",
      en: "I wanted something in my portfolio beyond CRUD: system design, auditing and observability.",
    },
    gave: {
      pl: [
        "Middleware audytu, który zapisuje każde żądanie i nie psuje go, gdy zapis się nie uda",
        "Łączenie logów żądań ze zdarzeniami domenowymi przez correlationId",
        "Panel admina w React i TypeScript z filtrami i panelem szczegółów",
        "Uruchamianie całości jednym docker compose",
      ],
      en: [
        "Audit middleware that records every request and never breaks it when saving fails",
        "Linking request logs with domain events through a correlationId",
        "An admin panel in React and TypeScript with filters and a details panel",
        "Running everything with a single docker compose",
      ],
    },
  },
  dbmetatool: {
    color: "#2d0d63",
    gave: {
      pl: [
        "Projektowanie wygodnego CLI: build-db, export-scripts, update-db",
        "Bezpieczne, idempotentne aktualizacje schematu (CREATE OR ALTER, bez usuwania)",
        "Testy na tymczasowych bazach .fdb, bez ręcznego sprzątania",
      ],
      en: [
        "Designing a clear CLI: build-db, export-scripts, update-db",
        "Safe, idempotent schema updates (CREATE OR ALTER, no deletions)",
        "Tests on temporary .fdb databases, with no manual cleanup",
      ],
    },
  },
};

/** Zapowiedź projektu w budowie: bez planu, tylko jeden pomysł. */
export const upcoming = {
  title: "Poradnia",
  short: {
    pl: "Teraz buduję system dla poradni psychologicznej: od rejestracji pacjenta, przez terapię, po rozliczenia. Backend w .NET 10, frontend w Angularze.",
    en: "I'm now building a system for a psychology clinic: from patient registration, through therapy, to billing. Backend in .NET 10, frontend in Angular.",
  },
  secret: {
    pl: "Pacjent dostanie własną aplikację na telefon (PWA). Między sesjami zrobi w niej zadania od terapeuty i poprowadzi dzienniczek.",
    en: "Patients will get their own phone app (a PWA). Between sessions they will do tasks from their therapist and keep a journal in it.",
  },
  later: {
    pl: "Więcej opiszę tutaj, gdy dopracuję pierwszą wersję.",
    en: "I'll write more here once the first version is polished.",
  },
} satisfies {
  title: string;
  short: Localized;
  secret: Localized;
  later: Localized;
};
