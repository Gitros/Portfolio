export type ProjectProcessStep = {
  title: { pl: string; en: string };
  text: { pl: string; en: string };
  date?: string; // opcjonalnie: "2024-03"
  tags?: string[];
  image?: string; // np. "/images/projects/ordering/miro-1.png"
  link?: { label: string; href: string };
};

export type ProjectLearningGroup = {
  title: { pl: string; en: string };
  items: { pl: string[]; en: string[] };
};

export type Project = {
  id: string;
  featured?: boolean;
  title: string;
  short: { pl: string; en: string };
  description: { pl: string; en: string };
  stack: string[];
  links: { github?: string; demo?: string; video?: string };
  learnings?: ProjectLearningGroup[];

  // NOWE
  about?: {
    intro: { pl: string; en: string };
    features: { pl: string[]; en: string[] };
    architecture: { pl: string[]; en: string[] };
  };

  process?: ProjectProcessStep[];

  resources?: {
    miro?: string;
    miroEmbed?: string;
    figmaV1?: string;
    figmaV2?: string;
    obsidian?: string; // jeśli kiedyś dasz publiczne
  };

  highlights?: {
    pl: { title: string; items: string[] };
    en: { title: string; items: string[] };
  };

  /** prawdziwe zrzuty na podstronie projektu; bez nich podstrona pokazuje schemat */
  gallery?: {
    caption: { pl: string; en: string };
    images: {
      src: string;
      width: number;
      height: number;
      alt: { pl: string; en: string };
    }[];
  };
};

export const projects: Project[] = [
  {
    id: "restaurant-ordering-app",
    gallery: {
      caption: {
        pl: "Ekrany z aplikacji na tablecie kelnera: sala z rachunkami stolika, ekran główny i karta dań. Zamówienia i rezerwacje są przykładowe.",
        en: "Screens from the waiter's tablet app: the dining room with a table's bills, the main screen and the menu. Orders and reservations are sample data.",
      },
      images: [
        {
          src: "/images/projects/ordering-tables.webp",
          width: 1600,
          height: 1200,
          alt: {
            pl: "Widok sali: stoliki i dwa rachunki przy stoliku L1",
            en: "Dining room view: tables and two bills at table L1",
          },
        },
        {
          src: "/images/projects/ordering-main.webp",
          width: 1600,
          height: 1200,
          alt: {
            pl: "Ekran główny: rezerwacje, zamówienia, dowozy i odbiory",
            en: "Main screen: reservations, orders, deliveries and pickups",
          },
        },
        {
          src: "/images/projects/ordering-menu.webp",
          width: 1600,
          height: 1200,
          alt: {
            pl: "Karta dań z kategoriami i cenami",
            en: "Menu with categories and prices",
          },
        },
      ],
    },
    featured: true,
    title: "OrderingApp",
    short: {
      pl: "System obsługi kelnerskiej: zamówienia na sali i na wynos.",
      en: "Waiter assistance system: dine-in & takeaway.",
    },
    description: {
      pl: "Aplikacja do obsługi zamówień przypisanych do stolików, rozliczeń oraz pracy zespołowej (backend .NET + frontend Next.js). Projekt rozwijany w zespole 5-osobowym, w którym pełniłem rolę Project Lead / Backend Developera (koordynacja prac, planowanie, decyzje architektoniczne, code review z seniorem).",
      en: "System for table orders, billing, and team workflow (backend .NET + frontend Next.js). Built by a 5-person team where I worked as Project Lead / Backend Developer (coordination, planning, architecture decisions, senior code reviews).",
    },
    stack: [
      ".NET 8",
      "C#",
      "EF Core",
      "FluentValidation",
      "AutoMapper",
      "SQL Server",
      "Keycloak",
      "xUnit",
      "Moq",
      "FluentAssertions",
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind",
      "TanStack Query",
      "Zod",
    ],
    links: {
      github: "https://github.com/OrderingApp/RestaurantOrderingAppSolution",
      // video: "YOUTUBE_ID", // dodaj, gdy nagrasz wideo do tego projektu
    },

    learnings: [
      {
        title: { pl: "Praca zespołowa i dowożenie", en: "Teamwork & delivery" },
        items: {
          pl: [
            "Koordynacja pracy 5-osobowego zespołu (2× spotkania tygodniowo, priorytety, podział zadań).",
            "Tablica Kanban połączona z Discordem przez webhooki i konkretnie opisane zadania (endpointy, DTO, checklisty).",
            "Współpraca backend ↔ frontend ↔ UI: kontrakty API i iteracje po feedbacku.",
          ],
          en: [
            "Coordinated a 5-person team (2× weekly syncs, priorities, task breakdown).",
            "Kanban board connected to Discord via webhooks, with concrete task descriptions (endpoints, DTOs, checklists).",
            "Backend ↔ frontend ↔ UI collaboration: API contracts and feedback iterations.",
          ],
        },
      },
      {
        title: {
          pl: "Jakość kodu i architektura",
          en: "Code quality & architecture",
        },
        items: {
          pl: [
            "Praca pod code review z seniorem: czytelność, spójność, edge-case’y, dług techniczny.",
            "Lepsze granice odpowiedzialności: warstwy, DTO, mapowanie, testowalność serwisów.",
            "Wybór kompromisów: co robić teraz vs. co zostawić na później.",
          ],
          en: [
            "Senior code reviews: readability, consistency, edge cases, reduced technical debt.",
            "Clearer responsibility boundaries: layers, DTOs, mapping, testable services.",
            "Trade-offs: what to build now vs. what to postpone.",
          ],
        },
      },
    ],
    resources: {
      miro: "https://miro.com/app/board/uXjVLLVqTYI=/?share_link_id=864116254262",
      miroEmbed:
        "https://miro.com/app/live-embed/uXjVLLVqTYI=/?embedMode=view_only_without_ui&moveToViewport=-29142,-7899,137235,65544&embedId=36672110714",
      figmaV1: "",
      figmaV2: "",
    },
    highlights: {
      pl: {
        title: "Backend i architektura",
        items: [
          "Clean Architecture (Domain / Application / Infrastructure / API) + CQRS",
          "Autoryzacja i uwierzytelnianie przez Keycloak (role, tokeny, zabezpieczenia endpointów)",
          "Event store do śledzenia zmian zamówień i płatności",
          "Testy jednostkowe serwisów (xUnit + Moq + FluentAssertions)",
          "EF Core: konfiguracje encji, seedy, relacje, walidacje i mapowanie DTO (AutoMapper)",
        ],
      },
      en: {
        title: "Backend & architecture",
        items: [
          "Clean Architecture (Domain / Application / Infrastructure / API) + CQRS",
          "Keycloak auth (roles, tokens, secured endpoints)",
          "Event store tracking changes to orders and payments",
          "Unit tests for services (xUnit + Moq + FluentAssertions)",
          "EF Core: entity configs, seeding, relations, DTO mapping (AutoMapper)",
        ],
      },
    },
    about: {
      intro: {
        pl: "System obsługi kelnerskiej (Waiter Assistance System) stworzony w C# .NET oraz Next.js. Kelner prowadzi zamówienia przypisane do stolików i na wynos, wysyła je do kuchni i rozlicza gości, także osobno przy jednym stole.",
        en: "Waiter assistance system built with C# .NET and Next.js. Waiters handle dine-in table orders and takeaway, send them to the kitchen and settle bills, including splitting the bill per guest.",
      },
      features: {
        pl: [
          "Tworzenie i zarządzanie zamówieniami przypisanymi do stolików",
          "Dodawanie pozycji z menu oraz składników",
          "Historia zamówień i rachunków",
          "Wydruki dla kuchni na drukarce sieciowej",
          "Szybkie rozliczanie pojedynczych osób przy stole",
          "Rezerwacje",
          "Podsumowanie dnia",
        ],
        en: [
          "Create and manage table orders",
          "Add menu items and ingredients",
          "Order & bill history",
          "Kitchen printouts on a network printer",
          "Split bills per guest",
          "Reservations",
          "End-of-day summary",
        ],
      },
      architecture: {
        pl: [
          "Domain: encje i logika biznesowa",
          "Infrastructure: EF Core i seedy",
          "Application: logika, DTO, mapowanie",
          "API: REST API dla frontendu",
        ],
        en: [
          "Domain: entities and business logic",
          "Infrastructure: EF Core and seed data",
          "Application: logic, DTOs, mapping",
          "API: REST API for the frontend",
        ],
      },
    },
    process: [
      {
        title: { pl: "Start w Miro", en: "Kickoff in Miro" },
        text: {
          pl: "Rozpisałem bazę, endpointy i przepływy zamówień. Zrobiłem mapę funkcji i zależności.",
          en: "I mapped out the database, endpoints and order flows, plus a map of features and their dependencies.",
        },
        tags: ["Miro", "Flow", "DB"],
        link: {
          label: "Board Miro",
          href: "https://miro.com/app/board/uXjVLLVqTYI=/?share_link_id=864116254262",
        },
      },
      {
        title: { pl: "Dokumentacja w Obsidian", en: "Docs in Obsidian" },
        text: {
          pl: "Opisałem założenia, decyzje i TODO, żeby nie gubić kontekstu.",
          en: "I documented assumptions, decisions and TODOs so no context got lost.",
        },
        tags: ["Docs"],
      },
      {
        title: { pl: "POC i pierwsza wersja", en: "POC and first version" },
        text: {
          pl: "Zrobiłem szybki prototyp, żeby sprawdzić kierunek i ryzyka.",
          en: "I built a quick prototype to validate the direction and the risks.",
        },
        tags: ["POC"],
      },
      {
        title: { pl: "Rebuild po 5 miesiącach", en: "Rebuild after 5 months" },
        text: {
          pl: "Wróciłem do projektu i zbudowałem go ponownie z lepszą strukturą i podejściem.",
          en: "I came back to the project and rebuilt it with a better structure and approach.",
        },
        tags: ["Refactor", "Architecture"],
      },
      {
        title: { pl: "Zespół i Code Review", en: "Team & Code Review" },
        text: {
          pl: "Dobrałem 2 frontendowców, pracowałem pod okiem seniora (review + feedback). Grafik przeszedł z Adobe XD do Figmy.",
          en: "I brought in 2 frontend developers and worked under a senior's guidance (reviews + feedback). Our designer moved from Adobe XD to Figma.",
        },
        tags: ["Team", "Review", "Figma", "Adobe XD"],
      },
      {
        title: { pl: "Komunikacja i taski", en: "Comms & tasks" },
        text: {
          pl: "Zadania prowadziliśmy na tablicy Kanban z etykietami dla backendu, frontendu, dokumentacji i grafiki (ok. 50 zadań, ponad 35 zamkniętych). Tablica była połączona z Discordem przez webhooki, więc nowe zadania i zmiany statusów trafiały same na kanały zespołu. Prowadziłem spotkania 2x w tygodniu i dzieliłem pracę między backend, frontend i grafikę.",
          en: "We ran tasks on a Kanban board with labels for backend, frontend, documentation and design (about 50 tasks, over 35 closed). The board was connected to Discord via webhooks, so new tasks and status changes showed up on the team channels automatically. I ran syncs twice a week and split the work between backend, frontend and design.",
        },
        tags: ["Kanban", "Discord", "Webhooks", "Process"],
      },
      {
        title: { pl: "Review i refaktor backendu", en: "Backend review & refactor" },
        text: {
          pl: "Po czasie przejrzałem backend i poprawiłem liczenie rabatów i sum zamówień, reguły stanów zamówień i stolików oraz podwójne liczenie przychodu w zdarzeniach. Obsługę błędów przeniosłem do jednego middleware i dopisałem testy regresyjne.",
          en: "Later I reviewed the backend and fixed discount and order total calculations, order and table state rules, and revenue being counted twice in events. I moved error handling into a single middleware and added regression tests.",
        },
        tags: ["Refactor", "Tests"],
      },
    ],
  },
  {
    id: "supplement-store",
    gallery: {
      caption: {
        pl: "Dokumentacja API (Scalar) ze wszystkimi zasobami sklepu i endpointem składania zamówienia.",
        en: "API documentation (Scalar) with all the store's resources and the endpoint for placing an order.",
      },
      images: [
        {
          src: "/images/projects/supplement-api.webp",
          width: 1600,
          height: 1000,
          alt: {
            pl: "Dokumentacja endpointu POST /api/Orders w Scalarze",
            en: "Documentation of the POST /api/Orders endpoint in Scalar",
          },
        },
      ],
    },
    title: "Supplement Store",
    short: {
      pl: "Sklep z suplementami: API w .NET 10 z regułami magazynu, zamówień i ról + aplikacja w React Native.",
      en: "Supplement store: .NET 10 API with stock, order and role rules + a React Native app.",
    },
    description: {
      pl: "REST API w Clean Architecture z CQRS (MediatR) i PostgreSQL oraz aplikacja mobilna w React Native. Poza CRUD-em katalogu API pilnuje stanu magazynu, cyklu życia zamówienia i uprawnień użytkowników, a testy jednostkowe i integracyjne uruchamia CI.",
      en: "Clean Architecture REST API with CQRS (MediatR) and PostgreSQL, plus a React Native mobile app. Beyond catalog CRUD, the API enforces stock levels, the order lifecycle and user permissions, with unit and integration tests running in CI.",
    },
    stack: [
      ".NET 10",
      "C#",
      "EF Core",
      "PostgreSQL",
      "MediatR",
      "FluentValidation",
      "JWT",
      "xUnit",
      "Testcontainers",
      "Docker",
      "GitHub Actions",
      "React Native",
      "TypeScript",
      "TanStack Query",
      "Zod",
    ],
    links: {
      github: "https://github.com/Gitros/supplement-store",
    },

    about: {
      intro: {
        pl: "Sklep z suplementami: backend w .NET 10 i aplikacja mobilna w React Native, która z niego korzysta. Projekt zaczął się jako CRUD, a potem rozbudowałem go o reguły biznesowe, logowanie z rolami i testy.",
        en: "A supplement store: a .NET 10 backend and a React Native mobile app that uses it. It started as a CRUD app, and I then extended it with business rules, role-based login and tests.",
      },
      features: {
        pl: [
          "Katalog produktów z kategoriami, markami, tagami i opiniami",
          "Składanie zamówień z kontrolą stanu magazynu i zwrotem towaru przy anulowaniu",
          "Statusy zamówienia z dozwolonymi przejściami, anulowanie tylko przed wysyłką",
          "Rejestracja i logowanie (JWT) z rolami Admin i Customer",
          "Aplikacja mobilna z widokami zależnymi od roli i panelem admina",
        ],
        en: [
          "Product catalog with categories, brands, tags and reviews",
          "Placing orders with stock checks, returning stock on cancellation",
          "Order statuses with allowed transitions, cancellation only before shipping",
          "Registration and login (JWT) with Admin and Customer roles",
          "Mobile app with role-based views and an admin panel",
        ],
      },
      architecture: {
        pl: [
          "Clean Architecture: Domain / Application / Infrastructure / API, reguły w encjach Order i Product",
          "CQRS z MediatR, walidacja FluentValidation w pipeline",
          "EF Core + PostgreSQL, optymistyczna współbieżność na kolumnie xmin",
          "Middleware zamieniający wyjątki na spójne odpowiedzi 400 / 401 / 403 / 404 / 409",
        ],
        en: [
          "Clean Architecture: Domain / Application / Infrastructure / API, rules in the Order and Product entities",
          "CQRS with MediatR, FluentValidation in the pipeline",
          "EF Core + PostgreSQL, optimistic concurrency on the xmin column",
          "Middleware mapping exceptions to consistent 400 / 401 / 403 / 404 / 409 responses",
        ],
      },
    },

    highlights: {
      pl: {
        title: "Co ten projekt pokazuje",
        items: [
          "Zamówienie i zmniejszenie stanu w jednej transakcji, produkty pobierane jednym zapytaniem",
          "Wyścig o ostatnią sztukę: drugie żądanie dostaje 409 zamiast nadpisać stan",
          "Uprawnienia sprawdzane w handlerach, identyfikator klienta brany z tokena, a nie z żądania",
          "Testy jednostkowe (xUnit, NSubstitute) i integracyjne (WebApplicationFactory + Testcontainers z PostgreSQL)",
          "CI w GitHub Actions: build, testy oraz lint i typecheck aplikacji mobilnej",
        ],
      },
      en: {
        title: "What this project demonstrates",
        items: [
          "Order and stock decrease in one transaction, products loaded in a single query",
          "Race for the last item: the second request gets 409 instead of overwriting stock",
          "Permissions checked in handlers, customer id taken from the token, not the request",
          "Unit tests (xUnit, NSubstitute) and integration tests (WebApplicationFactory + Testcontainers with PostgreSQL)",
          "CI in GitHub Actions: build, tests, plus lint and typecheck for the mobile app",
        ],
      },
    },

    process: [
      {
        title: { pl: "Start od CRUD-a", en: "Starting from CRUD" },
        text: {
          pl: "Pierwsza wersja to API w Clean Architecture z CQRS i aplikacja mobilna z ekranami do zarządzania danymi. Działała, ale nie pilnowała żadnych reguł.",
          en: "The first version was a Clean Architecture API with CQRS and a mobile app with data management screens. It worked, but enforced no rules.",
        },
        tags: ["Clean Architecture", "CQRS", "React Native"],
      },
      {
        title: { pl: "Magazyn i współbieżność", en: "Stock & concurrency" },
        text: {
          pl: "Zamówienie sprawdza stan i rezerwuje towar w tej samej transakcji, a anulowanie go zwraca. Przed wyścigiem chroni token xmin w PostgreSQL, a constraint w bazie nie pozwala zejść poniżej zera.",
          en: "Placing an order checks and reserves stock in the same transaction, and cancelling returns it. The PostgreSQL xmin token guards against races, and a database constraint keeps stock from going below zero.",
        },
        tags: ["EF Core", "PostgreSQL", "Concurrency"],
      },
      {
        title: { pl: "Statusy w encji", en: "Statuses in the entity" },
        text: {
          pl: "Zmiana statusu przeszła z handlera do encji Order, która zna dozwolone przejścia. API zwraca listę możliwych kolejnych statusów, więc aplikacja pokazuje tylko te przyciski, które mają sens.",
          en: "Status changes moved from the handler into the Order entity, which knows the allowed transitions. The API returns the possible next statuses, so the app only shows buttons that make sense.",
        },
        tags: ["Domain", "API"],
      },
      {
        title: { pl: "Logowanie i role", en: "Login & roles" },
        text: {
          pl: "JWT z rolami Admin i Customer, a każdy endpoint domyślnie wymaga logowania. Aplikacja trzyma token w Keychain / Keystore i po odpowiedzi 401 wraca do ekranu logowania.",
          en: "JWT with Admin and Customer roles, and every endpoint requires login by default. The app keeps the token in Keychain / Keystore and returns to the login screen on a 401.",
        },
        tags: ["JWT", "Auth", "React Native"],
      },
      {
        title: { pl: "Testy i CI", en: "Tests & CI" },
        text: {
          pl: "Testy jednostkowe domeny i handlerów oraz integracyjne na PostgreSQL w kontenerze, m.in. ośmiu klientów naraz o ostatnią sztukę. GitHub Actions uruchamia je przy każdym pushu.",
          en: "Unit tests for the domain and handlers, plus integration tests on PostgreSQL in a container, including eight customers racing for the last item. GitHub Actions runs them on every push.",
        },
        tags: ["xUnit", "Testcontainers", "GitHub Actions"],
      },
    ],
  },
  {
    id: "activityguard",
    gallery: {
      caption: {
        pl: "Panel administratora: zdarzenia audytowe i logi żądań z filtrami oraz szczegółami wpisu.",
        en: "The admin panel: audit events and request logs with filters and entry details.",
      },
      images: [
        {
          src: "/images/projects/activity-events.webp",
          width: 1416,
          height: 910,
          alt: {
            pl: "Lista zdarzeń audytowych ze szczegółami wybranego zdarzenia",
            en: "Audit events list with details of the selected event",
          },
        },
        {
          src: "/images/projects/activity-logs.webp",
          width: 1326,
          height: 852,
          alt: {
            pl: "Lista logów żądań ze szczegółami wybranego wpisu",
            en: "Request logs list with details of the selected entry",
          },
        },
      ],
    },
    title: "ActivityGuard",
    short: {
      pl: "Audit logi i audit eventy z correlationId + panel admina (POC).",
      en: "Audit logs & audit events with correlationId + admin panel (POC).",
    },
    description: {
      pl: "POC systemu audytu i śledzenia aktywności użytkowników: request-level Audit Logs + domain-level Audit Events, korelowane correlationId. Skupiony na architekturze, obserwowalności i czytelnym UI admina, a nie na CRUD.",
      en: "POC audit/activity tracking system: request-level Audit Logs + domain-level Audit Events connected via correlationId. Focused on architecture, observability and a clean admin UI rather than CRUD.",
    },
    stack: [
      ".NET",
      "C#",
      "EF Core",
      "SQL Server",
      "React",
      "TypeScript",
      "Tailwind",
      "JWT",
    ],
    links: {
      github: "https://github.com/Gitros/activity-guard",
      video: "epTyWyW6y2s",
      // demo: "", // jak zrobisz deploy, tu dasz url
    },
    // image: "/images/projects/activityguard.png", // plik jeszcze nie istnieje

    about: {
      intro: {
        pl: "ActivityGuard to Proof of Concept pokazujący jak budować audyt i tracking aktywności w aplikacji webowej: logi requestów (middleware) + zdarzenia domenowe (serwisy), spięte correlationId i wyświetlane w panelu admina.",
        en: "ActivityGuard is a Proof of Concept showing how to build audit & activity tracking: request logs (middleware) + domain events (services), connected via correlationId and presented in an admin UI.",
      },
      features: {
        pl: [
          "Audit Logs: automatyczny zapis każdego requestu (status, ścieżka, user, user-agent, IP, correlationId)",
          "Audit Events: jawne zapisywanie akcji domenowych (typ, aktor, target, metadata JSON)",
          "Nawigacja event → powiązany request log (i odwrotnie)",
          "Admin UI: filtry, wyszukiwanie, panel szczegółów, wybór kolumn (localStorage)",
          "Demo endpoints: PING / FAIL / ADMIN-ONLY do generowania danych",
        ],
        en: [
          "Audit Logs: automatic request logging (status, path, user, user-agent, IP, correlationId)",
          "Audit Events: explicit domain actions (type, actor, target, JSON metadata)",
          "Navigation event → related request log (and back)",
          "Admin UI: filters, search, details panel, column picker (localStorage)",
          "Demo endpoints: PING / FAIL / ADMIN-ONLY to generate data",
        ],
      },
      architecture: {
        pl: [
          "Clean Architecture: Domain / Application / Infrastructure / API",
          "AuditMiddleware: log requestu zawsze, bez psucia requestów (non-breaking)",
          "EF Core w Infrastructure + repozytoria, bez wycieków do Application",
          "JWT auth + role (User/Admin), widoki audytu tylko dla Admin",
        ],
        en: [
          "Clean Architecture: Domain / Application / Infrastructure / API",
          "AuditMiddleware: always log requests, non-breaking behavior",
          "EF Core in Infrastructure + repositories, no leaking to Application",
          "JWT auth + roles (User/Admin), audit views for Admin only",
        ],
      },
    },

    highlights: {
      pl: {
        title: "Co ten projekt pokazuje",
        items: [
          "Dwie warstwy audytu: request-level i domain-level",
          "CorrelationId jako kręgosłup traceability (debugging, śledzenie działań)",
          "Admin UI z nawigacją i panelem szczegółów (realny use-case)",
          "Projekt POC nastawiony na architekturę, a nie CRUD",
        ],
      },
      en: {
        title: "What this project demonstrates",
        items: [
          "Two audit layers: request-level and domain-level",
          "CorrelationId as the backbone of traceability",
          "Admin UI with navigation + details panel (realistic use-case)",
          "POC focused on architecture, not CRUD",
        ],
      },
    },

    process: [
      {
        title: {
          pl: "Projektowanie modelu audytu",
          en: "Designing the audit model",
        },
        text: {
          pl: "Rozdzieliłem log requestu (AuditLog) od akcji domenowej (AuditEvent), a całość spiąłem correlationId.",
          en: "I separated request logs (AuditLog) from domain actions (AuditEvent) and connected them via correlationId.",
        },
        tags: ["Architecture", "CorrelationId"],
      },
      {
        title: {
          pl: "Middleware i niezawodność",
          en: "Middleware & reliability",
        },
        text: {
          pl: "Audit jest non-breaking: nawet jeśli zapis audytu padnie, request nie powinien się wysypać.",
          en: "Audit is non-breaking: audit failures should never break requests.",
        },
        tags: ["Middleware", "Resilience"],
      },
      {
        title: { pl: "Panel admina", en: "Admin UI" },
        text: {
          pl: "Dodałem filtry, wyszukiwanie, panel szczegółów i wybór kolumn (per user w localStorage).",
          en: "Added filters, search, details panel and per-user column picker (localStorage).",
        },
        tags: ["React", "UI"],
      },
      {
        title: { pl: "Demo endpointy", en: "Demo endpoints" },
        text: {
          pl: "PING/FAIL/ADMIN-ONLY generują spójne logi i eventy do prezentacji projektu.",
          en: "PING/FAIL/ADMIN-ONLY generate consistent logs/events for showcasing the system.",
        },
        tags: ["Demo", "Auth"],
      },
    ],
  },
  {
    id: "dbmetatool",
    title: "DbMetaTool",
    short: {
      pl: "Narzędzie .NET 8 do eksportu i odtwarzania metadanych Firebird 5.0 (domeny, tabele, procedury).",
      en: ".NET 8 tool to export and recreate Firebird 5.0 metadata (domains, tables, procedures).",
    },
    description: {
      pl: "Konsolowe narzędzie do budowania nowej bazy Firebird 5.0 ze skryptów, eksportu metadanych do SQL oraz aktualizacji istniejącej bazy na podstawie katalogu skryptów. Zakres: domeny, tabele (kolumny), procedury.",
      en: "Console tool for building a Firebird 5.0 database from scripts, exporting metadata to SQL, and updating an existing database from a scripts directory. Scope: domains, tables (columns), procedures.",
    },
    stack: [".NET 8", "C#", "Firebird 5.0", "SQL", "CLI", "Testing"],
    links: {
      github: "https://github.com/Gitros/DbMetaTool-x1",
      // video: "YOUTUBE_ID_TU_JESLI_BEDZIE"
      // demo: "" // raczej nie
    },

    about: {
      intro: {
        pl: "DbMetaTool to aplikacja konsolowa w .NET 8 do budowania, eksportu i aktualizacji schematu bazy Firebird 5.0 na podstawie katalogu skryptów SQL. Projekt powstał jako narzędzie do pracy z metadanymi w kontrolowany i powtarzalny sposób.",
        en: "DbMetaTool is a .NET 8 console app for building, exporting and updating Firebird 5.0 schema from a SQL scripts directory. It was built to handle metadata in a controlled and repeatable way.",
      },
      features: {
        pl: [
          "build-db: buduje nową bazę .fdb na podstawie katalogu skryptów SQL",
          "export-scripts: generuje skrypty metadanych z istniejącej bazy do struktury katalogów",
          "update-db: aktualizuje istniejącą bazę na podstawie katalogu skryptów",
          "Obsługiwane obiekty: domeny, tabele (kolumny), procedury",
          "Tryb update-db jest bezpieczny/permisywny: nie usuwa istniejących elementów",
        ],
        en: [
          "build-db: creates a new .fdb database from SQL scripts",
          "export-scripts: exports metadata scripts from an existing database into folders",
          "update-db: updates an existing database from scripts directory",
          "Supported objects: domains, tables (columns), procedures",
          "Safe/permissive update mode: doesn’t delete existing elements",
        ],
      },
      architecture: {
        pl: [
          "Application: Contracts (interfejsy) + Services (logika)",
          "Domain: modele POCO (DomainType, Table, Column, Procedure)",
          "Infrastructure: pomocnicze narzędzia (np. zapis plików)",
          "Program.cs: parsowanie argumentów i uruchamianie komend",
        ],
        en: [
          "Application: Contracts (interfaces) + Services (logic)",
          "Domain: POCO models (DomainType, Table, Column, Procedure)",
          "Infrastructure: helpers (e.g. file saving)",
          "Program.cs: args parsing + command execution",
        ],
      },
    },

    highlights: {
      pl: {
        title: "Co jest tu „mocne”",
        items: [
          "3 komendy CLI (build-db, export-scripts, update-db) z czytelnym DX",
          "Eksport do uporządkowanej struktury katalogów (domains/tables/procedures)",
          "Idempotentność update-db: uruchamiasz wiele razy bez psucia stanu",
          "Procedury tworzone przez CREATE OR ALTER",
          "Testy integracyjne na tymczasowych katalogach i plikach .fdb",
        ],
      },
      en: {
        title: "Key highlights",
        items: [
          "3 CLI commands (build-db, export-scripts, update-db) with good DX",
          "Export into clean folder structure (domains/tables/procedures)",
          "Idempotent update-db: can run multiple times safely",
          "Procedures created via CREATE OR ALTER",
          "Integration tests using temporary folders and .fdb files",
        ],
      },
    },

    process: [
      {
        title: { pl: "Założenia i scope", en: "Scope & assumptions" },
        text: {
          pl: "Zdefiniowałem minimalny zakres metadanych: domeny, tabele (kolumny) i procedury. Reszta (triggery, indeksy, constraints) celowo pominięta.",
          en: "I defined minimal metadata scope: domains, tables (columns) and procedures. Other objects were intentionally out of scope.",
        },
        tags: ["Firebird", "Metadata", "Scope"],
      },
      {
        title: { pl: "Komendy CLI", en: "CLI commands" },
        text: {
          pl: "Zaprojektowałem trzy komendy: budowanie bazy ze skryptów, eksport skryptów z bazy oraz aktualizację bazy na podstawie folderu.",
          en: "Designed three commands: build DB from scripts, export scripts from DB, update DB from folder.",
        },
        tags: ["CLI", ".NET 8"],
      },
      {
        title: {
          pl: "Update-db w trybie bezpiecznym",
          en: "Safe update-db behavior",
        },
        text: {
          pl: "Update nie usuwa istniejących elementów, a procedury zawsze przechodzą przez CREATE OR ALTER. To pozwala odpalać update wielokrotnie bez efektów ubocznych.",
          en: "Update doesn't delete existing elements; procedures go through CREATE OR ALTER. This makes it safe to run repeatedly.",
        },
        tags: ["Idempotency", "SQL"],
      },
      {
        title: { pl: "Testy integracyjne", en: "Integration tests" },
        text: {
          pl: "Testy działają na tymczasowych katalogach i osobnych plikach .fdb, bez ręcznego sprzątania. Sprawdzają m.in. export, update i brak usuwania kolumn.",
          en: "Tests run on temp folders and separate .fdb files, with no manual cleanup. They cover export, update and no column deletion.",
        },
        tags: ["Testing"],
      },
    ],

    learnings: [
      {
        title: {
          pl: "CLI i ergonomia narzędzia",
          en: "CLI & developer experience",
        },
        items: {
          pl: [
            "Projektowanie komend i parametrów tak, żeby narzędzie było czytelne w użyciu (build-db / export-scripts / update-db).",
            "Myślenie o przewidywalnych outputach i błędach (przyjazne komunikaty, jasne ścieżki plików, powtarzalność).",
            "Porządkowanie eksportu do struktury katalogów (domains/tables/procedures), żeby łatwo wersjonować skrypty w repo.",
          ],
          en: [
            "Designing commands and parameters for a clear CLI experience (build-db / export-scripts / update-db).",
            "Thinking about predictable output and errors (friendly messages, clear file paths, repeatability).",
            "Exporting into a clean folder structure (domains/tables/procedures) that works well with git.",
          ],
        },
      },
      {
        title: {
          pl: "Bezpieczne aktualizacje i idempotentność",
          en: "Safe updates & idempotency",
        },
        items: {
          pl: [
            "Budowanie update-db w trybie bezpiecznym/permisywnym (tworzenie gdy nie istnieje, brak usuwania).",
            "Idempotentność: możliwość wielokrotnego uruchamiania bez psucia schematu.",
            "Stosowanie CREATE OR ALTER dla procedur jako praktyczny kompromis dla aktualizacji.",
          ],
          en: [
            "Implementing update-db as a safe/permissive operation (create if missing, no deletions).",
            "Idempotency: running the update multiple times without breaking the schema.",
            "Using CREATE OR ALTER for procedures as a pragmatic update strategy.",
          ],
        },
      },
      {
        title: {
          pl: "Testy i weryfikacja działania",
          en: "Testing & verification",
        },
        items: {
          pl: [
            "Testy na tymczasowych katalogach i osobnych plikach .fdb (bez ręcznego sprzątania).",
            "Sprawdzanie scenariuszy: build-db, export-scripts, update-db i propagacja nowych obiektów.",
            "Weryfikacja, że update nie usuwa istniejących kolumn/elementów (bezpieczne działanie).",
          ],
          en: [
            "Tests using temporary folders and separate .fdb files (no manual cleanup).",
            "Covering scenarios: build-db, export-scripts, update-db and propagating new objects.",
            "Verifying that update does not delete existing columns/elements (safe behavior).",
          ],
        },
      },
    ],
    // image: "/images/projects/dbmetatool.png",
  },
];

/** Link do YouTube, gdy projekt ma wideo (w danych trzymamy ID albo pełny adres). */
export function projectVideoUrl(project: Project): string | null {
  const video = project.links.video?.trim();
  if (!video) return null;
  return video.startsWith("http")
    ? video
    : `https://www.youtube.com/watch?v=${video}`;
}
