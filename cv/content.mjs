// Treść CV w dwóch językach. Numer telefonu NIE trafia tutaj (repo jest publiczne):
// trzymaj go w cv/private.json, który jest w .gitignore.

const links = {
  github: { label: "github.com/Gitros", href: "https://github.com/Gitros" },
  linkedin: {
    label: "linkedin.com/in/jakub-owczarek47",
    href: "https://www.linkedin.com/in/jakub-owczarek47/",
  },
  portfolio: { label: "jakub-owczarek.vercel.app", href: "https://jakub-owczarek.vercel.app" },
};

export const email = "jakubowczarek882@gmail.com";

export const content = {
  pl: {
    lang: "pl",
    file: "Jakub_Owczarek_CV_PL.pdf",
    title: "Full-stack Developer (.NET)",
    location: "Rzeszów",
    links,
    headings: {
      about: "O mnie",
      experience: "Doświadczenie",
      projects: "Projekty",
      contact: "Kontakt",
      education: "Edukacja",
      skills: "Umiejętności",
      languages: "Języki",
      certificates: "Certyfikaty",
      qualifications: "Kwalifikacje",
      interests: "Zainteresowania",
    },
    about:
      "Full-stack developer z naciskiem na .NET. Od marca 2026 tworzę aplikacje webowe dla klientów w software housie Ideo: backend w .NET i panel administracyjny w Nuxt/Vue. Wcześniej z 5-osobowym zespołem zbudowałem system zamówień dla restauracji, w którym odpowiadałem za backend i koordynację prac. Najbardziej lubię backend i szukanie dobrych rozwiązań dla klienta. Mam certyfikat Azure AZ-104.",
    experience: [
      {
        date: "03.2026 – obecnie",
        title: "Full-stack Developer (.NET)",
        org: "Ideo · software house, Rzeszów",
        note: "stanowisko: Webdeveloper",
        bullets: [
          "Backend w .NET: API, modele danych i migracje baz danych (EF Core, PostgreSQL)",
          "Optymalizacja zapytań do bazy danych (EF Core, PostgreSQL)",
          "Panel administracyjny w Nuxt/Vue i TypeScript",
          "Integracje z systemami zewnętrznymi, m.in. z Salesforce",
          "Przenoszenie projektów i treści ze starszych systemów na nową platformę",
          "Testowanie i dokumentowanie API w Postmanie",
          "Szukanie przyczyn błędów na podstawie logów i metryk w Grafanie",
          "Code review i praca w sprintach w zespole",
          "Praca z agentem AI (Codex): plan zadania, zmiany małymi krokami, przegląd kodu i testy",
          "Bezpośredni kontakt z klientem, udział w analizie zadań i wycenach",
          "Proponuję klientom własne rozwiązania i usprawnienia",
        ],
      },
      {
        date: "2023 – 2026",
        title: "Administrator strony internetowej",
        org: "Piccolo · restauracja",
        bullets: [
          "Prowadziłem stronę internetową restauracji",
          "Z własnej inicjatywy zaproponowałem system dla kelnerów (OrderingApp) i zebrałem 5-osobowy zespół: 2 frontend developerów, projektanta i seniora do code review",
          "Dzieliłem pracę między backend, frontend i grafikę i prowadziłem spotkania 2 razy w tygodniu",
          "Zorganizowałem tablicę Kanban połączoną z Discordem przez webhooki (ok. 50 zadań, ponad 35 zamkniętych)",
        ],
      },
      {
        date: "2020 – 2023",
        title: "Organizator turniejów esportowych",
        org: "Ezsat · projekt społecznościowy",
        bullets: ["Planowanie turniejów, zapisy, przebieg rozgrywek i kontakt z uczestnikami"],
      },
    ],
    projects: [
      {
        name: "OrderingApp",
        role: "Backend Developer / Project Lead",
        stack: ".NET 8 · EF Core · SQL Server · Keycloak · xUnit · Next.js",
        link: {
          label: "github.com/OrderingApp",
          href: "https://github.com/OrderingApp/RestaurantOrderingAppSolution",
        },
        bullets: [
          "Planowanie w Miro (baza, endpointy, przepływy zamówień), szybki prototyp, a po 5 miesiącach przebudowa projektu z lepszą strukturą",
          "Backend w Clean Architecture z CQRS: zamówienia na sali i na wynos, rozliczanie osobno przy stole, rezerwacje, wydruki dla kuchni, podsumowanie dnia",
          "Logowanie i role przez Keycloak, event store do śledzenia zmian zamówień i płatności",
          "Kontrakty API ustalane z frontendem, praca pod code review seniora",
          "Testy jednostkowe serwisów (xUnit, Moq, FluentAssertions)",
          "Refaktor backendu: poprawione liczenie rabatów, sum i przychodu, reguły statusów zamówień i stolików, jeden middleware do obsługi błędów, testy regresji",
        ],
      },
      {
        name: "Supplement Store",
        role: "projekt własny",
        stack: ".NET 10 · PostgreSQL · MediatR · xUnit · Testcontainers · React Native",
        link: { label: "github.com/Gitros/supplement-store", href: "https://github.com/Gitros/supplement-store" },
        bullets: [
          "Zamówienie i zmniejszenie stanu magazynu w jednej transakcji, a anulowanie zwraca towar",
          "Optimistic concurrency w PostgreSQL: przy wyścigu o ostatnią sztukę drugie żądanie dostaje 409 (test z 8 klientami naraz)",
          "Dozwolone przejścia statusów pilnowane w encji zamówienia, a nie w handlerach",
          "JWT z rolami Admin i Customer, każdy endpoint domyślnie wymaga logowania",
          "Testy jednostkowe i integracyjne na PostgreSQL w kontenerze, uruchamiane w GitHub Actions przy każdym pushu",
          "Aplikacja mobilna w React Native z widokami zależnymi od roli i panelem admina",
        ],
      },
      {
        name: "ActivityGuard",
        role: "Proof of Concept",
        stack: ".NET · EF Core · SQL Server · React · TypeScript",
        link: { label: "github.com/Gitros/activity-guard", href: "https://github.com/Gitros/activity-guard" },
        bullets: [
          "Logi requestów (middleware) i zdarzenia domenowe połączone przez correlationId",
          "Błąd zapisu audytu nie przerywa requestu użytkownika",
          "Panel admina z filtrami, wyszukiwaniem i przejściem od zdarzenia do powiązanego requestu",
        ],
      },
      {
        name: "DbMetaTool",
        role: "narzędzie konsolowe",
        stack: ".NET 8 · Firebird 5.0 · SQL · CLI",
        link: { label: "github.com/Gitros/DbMetaTool-x1", href: "https://github.com/Gitros/DbMetaTool-x1" },
        bullets: [
          "Budowanie bazy ze skryptów SQL, eksport metadanych i bezpieczna aktualizacja istniejącej bazy",
          "Testy integracyjne na tymczasowych bazach",
        ],
      },
    ],
    projectsMore: "Opisy, diagramy i proces pracy przy każdym projekcie: jakub-owczarek.vercel.app",
    education: [
      {
        date: "2023 – 2027",
        org: "Wyższa Szkoła Biznesu – National Louis University",
        lines: ["Informatyka, studia inżynierskie (zaoczne)", "Specjalizacja: Programista Aplikacji Biznesowych"],
      },
      {
        date: "2019 – 2023",
        org: "Zespół Szkół Agro-Technicznych w Ropczycach",
        lines: ["Technik informatyk"],
      },
    ],
    skills: [
      ["Backend", "C#, .NET, ASP.NET Core, EF Core, REST API, FluentValidation, AutoMapper"],
      ["Architektura", "Clean Architecture, CQRS (MediatR), DDD"],
      ["Bazy danych", "PostgreSQL, SQL Server, LINQ, migracje EF"],
      ["Testy", "xUnit, Moq, FluentAssertions, Testcontainers"],
      ["Auth", "JWT, Keycloak"],
      ["Frontend", "TypeScript, Vue/Nuxt, React, Next.js, React Native, Tailwind"],
      ["DevOps i chmura", "Docker, Kubernetes, GitLab CI, GitHub Actions, Azure"],
      ["Narzędzia", "Git, Postman, Grafana"],
      ["AI", "Claude Code, Codex, praca z agentami"],
    ],
    languages: [
      ["Polski", "ojczysty"],
      ["Angielski", "B2"],
    ],
    certificates: [
      { name: "Microsoft Certified: Azure Administrator Associate (AZ-104)", date: "08.2026" },
    ],
    qualifications: [
      {
        name: "INF.03: Tworzenie i administrowanie stronami i aplikacjami internetowymi oraz bazami danych",
        date: "2023 · OKE w Krakowie",
      },
      {
        name: "INF.02: Administracja i eksploatacja systemów komputerowych, urządzeń peryferyjnych i lokalnych sieci komputerowych",
        date: "2022 · OKE w Krakowie",
      },
    ],
    interests: "Rower i outdoor, nowości w IT, e-sport",
    clause:
      "Wyrażam zgodę na przetwarzanie moich danych osobowych dla potrzeb niezbędnych do realizacji procesu rekrutacji zgodnie z Rozporządzeniem Parlamentu Europejskiego i Rady (UE) 2016/679 z dnia 27 kwietnia 2016 r. (RODO).",
  },

  en: {
    lang: "en",
    file: "Jakub_Owczarek_CV_EN.pdf",
    title: "Full-stack Developer (.NET)",
    location: "Rzeszów, Poland",
    links,
    headings: {
      about: "About me",
      experience: "Experience",
      projects: "Projects",
      contact: "Contact",
      education: "Education",
      skills: "Skills",
      languages: "Languages",
      certificates: "Certificates",
      qualifications: "Qualifications",
      interests: "Interests",
    },
    about:
      "Full-stack developer with a focus on .NET. Since March 2026 I have been building web applications for clients at the Ideo software house: the .NET backend and an admin panel in Nuxt/Vue. Before that I built a restaurant ordering system with a 5-person team, where I was responsible for the backend and for coordinating the work. I enjoy backend work the most, along with finding good solutions for clients. I am Azure AZ-104 certified.",
    experience: [
      {
        date: "Mar 2026 – present",
        title: "Full-stack Developer (.NET)",
        org: "Ideo · software house, Rzeszów",
        note: "job title: Webdeveloper",
        bullets: [
          ".NET backend: APIs, data models and database migrations (EF Core, PostgreSQL)",
          "Optimizing database queries (EF Core, PostgreSQL)",
          "Admin panel in Nuxt/Vue and TypeScript",
          "Integrations with external systems, including Salesforce",
          "Moving projects and content from legacy systems to a new platform",
          "Testing and documenting APIs in Postman",
          "Tracking down the causes of bugs using logs and metrics in Grafana",
          "Code review and working in sprints as part of a team",
          "Working with an AI agent (Codex): task plan, changes in small steps, code review and tests",
          "Direct client contact, taking part in task analysis and estimates",
          "Proposing my own solutions and improvements to clients",
        ],
      },
      {
        date: "2023 – 2026",
        title: "Website Administrator",
        org: "Piccolo · restaurant",
        bullets: [
          "Ran the restaurant's website",
          "On my own initiative proposed a system for the waiting staff (OrderingApp) and put together a 5-person team: 2 frontend developers, a designer and a senior developer for code review",
          "Split the work between backend, frontend and design, and ran meetings twice a week",
          "Set up a Kanban board connected to Discord via webhooks (about 50 tasks, over 35 closed)",
        ],
      },
      {
        date: "2020 – 2023",
        title: "Esports Tournament Organizer",
        org: "Ezsat · community project",
        bullets: ["Planning tournaments, sign-ups, running the matches and staying in touch with players"],
      },
    ],
    projects: [
      {
        name: "OrderingApp",
        role: "Backend Developer / Project Lead",
        stack: ".NET 8 · EF Core · SQL Server · Keycloak · xUnit · Next.js",
        link: {
          label: "github.com/OrderingApp",
          href: "https://github.com/OrderingApp/RestaurantOrderingAppSolution",
        },
        bullets: [
          "Planned the database, endpoints and order flows in Miro, built a quick prototype, then rebuilt the project with a better structure after 5 months",
          "Clean Architecture backend with CQRS: dine-in and takeaway orders, splitting the bill per guest, reservations, kitchen printouts, end-of-day summary",
          "Login and roles with Keycloak, an event store tracking changes to orders and payments",
          "API contracts agreed with the frontend, work reviewed by a senior developer",
          "Unit tests for services (xUnit, Moq, FluentAssertions)",
          "Backend refactor: fixed discount, total and revenue calculations, order and table state rules, a single error-handling middleware, regression tests",
        ],
      },
      {
        name: "Supplement Store",
        role: "personal project",
        stack: ".NET 10 · PostgreSQL · MediatR · xUnit · Testcontainers · React Native",
        link: { label: "github.com/Gitros/supplement-store", href: "https://github.com/Gitros/supplement-store" },
        bullets: [
          "Placing an order and decreasing stock in one transaction, with stock returned on cancellation",
          "Optimistic concurrency in PostgreSQL: in a race for the last item the second request gets a 409 (tested with 8 customers at once)",
          "Allowed status transitions enforced in the order entity, not in the handlers",
          "JWT with Admin and Customer roles, every endpoint requires login by default",
          "Unit tests and integration tests on PostgreSQL in a container, run by GitHub Actions on every push",
          "React Native mobile app with role-based views and an admin panel",
        ],
      },
      {
        name: "ActivityGuard",
        role: "Proof of Concept",
        stack: ".NET · EF Core · SQL Server · React · TypeScript",
        link: { label: "github.com/Gitros/activity-guard", href: "https://github.com/Gitros/activity-guard" },
        bullets: [
          "Request logs (middleware) and domain events linked by a correlationId",
          "A failed audit write never breaks the user's request",
          "Admin panel with filters, search and navigation from an event to its related request",
        ],
      },
      {
        name: "DbMetaTool",
        role: "console tool",
        stack: ".NET 8 · Firebird 5.0 · SQL · CLI",
        link: { label: "github.com/Gitros/DbMetaTool-x1", href: "https://github.com/Gitros/DbMetaTool-x1" },
        bullets: [
          "Building a database from SQL scripts, exporting metadata and safely updating an existing database",
          "Integration tests on temporary databases",
        ],
      },
    ],
    projectsMore: "Write-ups, diagrams and the working process for each project: jakub-owczarek.vercel.app",
    education: [
      {
        date: "2023 – 2027",
        org: "WSB – National Louis University",
        lines: ["Computer Science, BEng (part-time)", "Specialization: Business Application Developer"],
      },
      {
        date: "2019 – 2023",
        org: "Zespół Szkół Agro-Technicznych, Ropczyce",
        lines: ["IT Technician"],
      },
    ],
    skills: [
      ["Backend", "C#, .NET, ASP.NET Core, EF Core, REST API, FluentValidation, AutoMapper"],
      ["Architecture", "Clean Architecture, CQRS (MediatR), DDD"],
      ["Databases", "PostgreSQL, SQL Server, LINQ, EF migrations"],
      ["Testing", "xUnit, Moq, FluentAssertions, Testcontainers"],
      ["Auth", "JWT, Keycloak"],
      ["Frontend", "TypeScript, Vue/Nuxt, React, Next.js, React Native, Tailwind"],
      ["DevOps & cloud", "Docker, Kubernetes, GitLab CI, GitHub Actions, Azure"],
      ["Tools", "Git, Postman, Grafana"],
      ["AI", "Claude Code, Codex, working with agents"],
    ],
    languages: [
      ["Polish", "native"],
      ["English", "B2"],
    ],
    certificates: [
      { name: "Microsoft Certified: Azure Administrator Associate (AZ-104)", date: "Aug 2026" },
    ],
    qualifications: [
      {
        name: "INF.03: Creating and administering websites, web applications and databases",
        date: "2023 · Polish vocational qualification",
      },
      {
        name: "INF.02: Administering and operating computer systems, peripherals and local networks",
        date: "2022 · Polish vocational qualification",
      },
    ],
    interests: "Cycling and the outdoors, tech news, esports",
    clause:
      "I agree to the processing of my personal data for the purposes of the recruitment process, in accordance with Regulation (EU) 2016/679 of the European Parliament and of the Council of 27 April 2016 (GDPR).",
  },
};
