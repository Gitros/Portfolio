import type { ProjectStory } from "../story";

/* Fragmenty kodu skopiowane z repozytorium Gitros/activity-guard (stan z grudnia 2026). */

const auditEvent = String.raw`
public class AuditEvent
{
    public Guid Id { get; private set; }
    public Guid AuditLogId { get; private set; }
    public string? UserEmail { get; private set; }
    public string EventType { get; private set; } = null!;
    public string? TargetType { get; private set; }
    public string? TargetId { get; private set; }
    public string? MetadataJson { get; private set; }
    // ...

    public AuditEvent(
        Guid auditLogId,
        Guid? userId,
        string? userEmail,
        string eventType,
        string? targetType = null,
        string? targetId = null,
        string? metadataJson = null)
    {
        if (auditLogId == Guid.Empty)
            throw new ArgumentException("AuditLogId is required.", nameof(auditLogId));

        if (string.IsNullOrWhiteSpace(eventType))
            throw new ArgumentException("EventType is required.", nameof(eventType));

        // ...
    }
}
`;

const middleware = String.raw`
public async Task InvokeAsync(HttpContext context, RequestDelegate next)
{
    // ...
    var correlationId =
        context.Request.Headers.TryGetValue("X-Correlation-Id", out var cid) &&
        !string.IsNullOrWhiteSpace(cid)
            ? cid.ToString()
            : Guid.NewGuid().ToString("N");

    context.Response.Headers["X-Correlation-Id"] = correlationId;

    // ...
    var auditLog = new AuditLog(/* ... */ correlationId: correlationId);
    context.Items["AuditLogId"] = auditLog.Id;
    context.Items["CorrelationId"] = auditLog.CorrelationId;

    try
    {
        await next(context);
        statusCode = context.Response.StatusCode;
        success = statusCode < 400;
    }
    catch
    {
        statusCode = StatusCodes.Status500InternalServerError;
        success = false;
        throw;
    }
    finally
    {
        auditLog.SetResult(statusCode, success);

        var repo = context.RequestServices.GetRequiredService<IAuditLogRepository>();

        try
        {
            await repo.AddAsync(auditLog);
            await repo.SaveChangesAsync();
        }
        catch
        {
            // audyt nie może wywalić requestu
        }
    }
}
`;

const apiFetch = String.raw`
export async function apiFetch<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = getToken();

  const headers = new Headers(options.headers);
  // ...
  if (!headers.has("X-Correlation-Id")) {
    headers.set("X-Correlation-Id", crypto.randomUUID().replaceAll("-", ""));
  }
  if (token) {
    headers.set("Authorization", ${"`"}Bearer ${"${token}"}${"`"});
  }

  const res = await fetch(${"`"}${"${BASE_URL}${path}"}${"`"}, { ...options, headers });
  // ...
}
`;

const pingAction = String.raw`
[HttpPost("ping")]
[Authorize]
public async Task<IActionResult> Ping(CancellationToken ct)
{
    var auditLogId = GetAuditLogId(); // z HttpContext.Items, ustawione przez middleware
    var (userId, email) = GetActor();

    if (auditLogId != Guid.Empty)
    {
        await _events.AddEventAsync(
            auditLogId,
            userId,
            email,
            eventType: "DEMO_PING",
            targetType: "Demo",
            targetId: null,
            metadataJson: """{"message":"pong"}""",
            ct);
    }

    return Ok(new { message = "pong" });
}
`;

const eventsQuery = String.raw`
// join AuditEvents -> AuditLogs (po FK)
var q = from ev in _db.AuditEvents.AsNoTracking()
        join log in _db.AuditLogs.AsNoTracking()
            on ev.AuditLogId equals log.Id
        select new { ev, log };

if (!string.IsNullOrWhiteSpace(query.EventType))
{
    var et = query.EventType.Trim();
    q = q.Where(x => x.ev.EventType == et);
}

if (query.Success is not null)
{
    q = q.Where(x => x.log.Success == query.Success.Value);
}

// ... wyszukiwanie po e-mailu, typie, ścieżce, metadanych i correlationId

var take = query.Take <= 0 ? 100 : Math.Min(query.Take, 500);
`;

const columns = String.raw`
export function getColumnsKey(page: string, userKey: string | null) {
  return ${"`"}ag_columns_${"${page}"}_${"${userKey ?? \"anon\"}"}${"`"};
}
`;

export const activityGuardStory: ProjectStory = {
  headline: {
    pl: "Jedno żądanie, dwa ślady: audyt spięty jednym identyfikatorem",
    en: "One request, two trails: an audit tied together by one id",
  },
  lede: {
    pl: "POC systemu audytu w .NET i React. O tym, dlaczego log żądania i zdarzenie w systemie to dwie różne rzeczy, jak łączy je correlationId i czemu zapis audytu nigdy nie może zepsuć żądania.",
    en: "An audit system POC in .NET and React. Why a request log and an event in the system are two different things, how a correlationId connects them, and why writing the audit must never break a request.",
  },
  year: "2026",
  role: { pl: "Projekt własny (POC)", en: "Personal project (POC)" },
  sections: [
    {
      id: "context",
      title: { pl: "Coś więcej niż CRUD", en: "More than CRUD" },
      blocks: [
        {
          type: "p",
          text: {
            pl: "Chciałem pokazać w portfolio coś więcej niż CRUD: projektowanie systemu, audyt i obserwowalność. ActivityGuard to Proof of Concept, a nie gotowy produkt. Backend w .NET z SQL Server, panel administratora w React i TypeScript.",
            en: "I wanted something in my portfolio beyond CRUD: system design, auditing and observability. ActivityGuard is a Proof of Concept, not a finished product. A .NET backend with SQL Server and an admin panel in React and TypeScript.",
          },
        },
        {
          type: "p",
          text: {
            pl: "Audyt odpowiada na pytania „kto, co i kiedy”. W praktyce to dwa różne pytania: co przyszło do API i co z tego wynikło w systemie.",
            en: "An audit answers “who, what and when”. In practice these are two different questions: what reached the API, and what it caused in the system.",
          },
        },
        { type: "gallery" },
      ],
    },
    {
      id: "model",
      title: { pl: "Log żądania i zdarzenie", en: "Request log and event" },
      blocks: [
        {
          type: "p",
          text: {
            pl: "**Audit Log** to jedno żądanie HTTP: metoda, ścieżka, kod odpowiedzi, IP, user-agent i czas. Zapisuje się automatycznie dla każdego żądania. **Audit Event** to znacząca akcja w systemie: jej typ, kto ją wykonał, czego dotyczyła i dodatkowe dane w JSON. Zapisuje go jawnie kod, który tę akcję wykonuje.",
            en: "An **Audit Log** is one HTTP request: method, path, status code, IP, user-agent and time. It is saved automatically for every request. An **Audit Event** is a meaningful action in the system: its type, who did it, what it concerned and extra data as JSON. The code performing the action saves it explicitly.",
          },
        },
        {
          type: "p",
          text: {
            pl: "Jedno żądanie może wywołać kilka zdarzeń albo żadnego. Dlatego zdarzenie nie powstanie bez wskazania logu, z którego pochodzi. Pilnuje tego konstruktor encji, a pola mają prywatne settery, więc zapisanego wpisu nie da się później zmienić.",
            en: "One request can cause several events or none. That is why an event cannot exist without pointing to the log it came from. The entity constructor enforces it, and the properties have private setters, so a saved entry cannot be changed later.",
          },
        },
        {
          type: "code",
          lang: "csharp",
          file: "ActivityGuard.Domain/AuditEvent.cs",
          code: auditEvent,
        },
      ],
    },
    {
      id: "middleware",
      title: { pl: "Middleware, który nie psuje żądań", en: "Middleware that never breaks requests" },
      blocks: [
        {
          type: "p",
          text: {
            pl: "Logi żądań zapisuje `AuditMiddleware`. Najpierw ustala correlationId: bierze go z nagłówka `X-Correlation-Id`, a jeśli go nie ma, tworzy nowy. Odsyła go też w odpowiedzi, więc klient wie, pod jakim identyfikatorem szukać swojego żądania.",
            en: "Request logs are written by `AuditMiddleware`. First it settles the correlationId: it takes it from the `X-Correlation-Id` header or creates a new one if there is none. It also sends it back in the response, so the client knows which id to look up.",
          },
        },
        {
          type: "p",
          text: {
            pl: "Identyfikator logu trafia do `HttpContext.Items`, skąd odczytają go kontrolery. Kod odpowiedzi i wynik są znane dopiero po przejściu żądania przez resztę aplikacji, więc wpis zapisuje się w `finally`.",
            en: "The log id goes into `HttpContext.Items`, where controllers can read it. The status code and the outcome are only known after the request has passed through the rest of the app, so the entry is saved in `finally`.",
          },
        },
        {
          type: "code",
          lang: "csharp",
          file: "ActivityGuard.Api/Middleware/AuditMiddleware.cs",
          code: middleware,
        },
        {
          type: "quote",
          text: {
            pl: "Audyt ma być świadkiem, nie uczestnikiem. Jeśli zapis audytu się nie uda, użytkownik i tak dostaje swoją odpowiedź.",
            en: "The audit should be a witness, not a participant. If writing the audit fails, the user still gets their response.",
          },
        },
        {
          type: "p",
          text: {
            pl: "Dlatego błąd zapisu jest połykany w wewnętrznym `try`. Kosztem jest możliwa utrata pojedynczego wpisu, ale awaria zapisu audytu nie zamienia się w błąd 500 dla użytkownika. Panel w React dokłada swój identyfikator do każdego zapytania, więc correlationId zaczyna się już w przeglądarce.",
            en: "That is why a write failure is swallowed in the inner `try`. The cost is a possibly lost entry, but a failed audit write never turns into a 500 for the user. The React panel adds its own id to every request, so the correlationId starts in the browser.",
          },
        },
        {
          type: "code",
          lang: "typescript",
          file: "frontend/activity-guard-ui/src/lib/api.ts",
          code: apiFetch,
        },
      ],
    },
    {
      id: "events",
      title: { pl: "Zdarzenia zapisuje kod akcji", en: "Events are saved by the action" },
      blocks: [
        {
          type: "p",
          text: {
            pl: "Middleware wie tylko, że przyszło `POST /demo/ping`. Co to znaczy dla systemu, wie kontroler albo serwis. Akcje demo (PING, FAIL i ADMIN-ONLY) pobierają identyfikator logu z kontekstu i przez `AuditEventService` zapisują zdarzenie z typem, celem i metadanymi.",
            en: "The middleware only knows that `POST /demo/ping` came in. What that means for the system is known to the controller or service. The demo actions (PING, FAIL and ADMIN-ONLY) read the log id from the context and save an event with a type, a target and metadata through `AuditEventService`.",
          },
        },
        {
          type: "code",
          lang: "csharp",
          file: "ActivityGuard.Api/Controllers/DemoController.cs",
          code: pingAction,
        },
        {
          type: "p",
          text: {
            pl: "FAIL zapisuje zdarzenie i celowo zwraca 400, żeby w panelu było widać nieudane żądanie razem z tym, co zdążyło się wydarzyć. ADMIN-ONLY pokazuje akcję dostępną tylko dla roli Admin.",
            en: "FAIL saves an event and deliberately returns 400, so the panel shows a failed request together with what managed to happen. ADMIN-ONLY shows an action available only to the Admin role.",
          },
        },
      ],
    },
    {
      id: "panel",
      title: { pl: "Panel administratora", en: "The admin panel" },
      blocks: [
        {
          type: "p",
          text: {
            pl: "Panel ma dwa widoki: logi żądań i zdarzenia. Zapytanie o zdarzenia od razu łączy je z logami, więc przy każdym zdarzeniu widać ścieżkę, kod odpowiedzi i correlationId. Filtry działają po stronie bazy, a liczba wyników ma górny limit.",
            en: "The panel has two views: request logs and events. The events query joins them with logs right away, so each event shows its path, status code and correlationId. Filters run in the database, and the number of results has an upper limit.",
          },
        },
        {
          type: "code",
          lang: "csharp",
          file: "ActivityGuard.Infrastructure/Persistence/Repositories/AuditEventRepository.cs",
          code: eventsQuery,
        },
        {
          type: "p",
          text: {
            pl: "Po kliknięciu wiersza z prawej strony otwiera się panel szczegółów. Przycisk „Open related request log” przenosi do logów z wyszukiwaniem ustawionym na correlationId, a z logów można przejść z powrotem do zdarzeń. Akcje demo po wykonaniu odświeżają obie listy przez zdarzenie w oknie przeglądarki.",
            en: "Clicking a row opens a details panel on the right. The “Open related request log” button goes to the logs with the search set to the correlationId, and from the logs you can go back to the events. After running, demo actions refresh both lists through a browser window event.",
          },
        },
        {
          type: "p",
          text: {
            pl: "Widoczne kolumny wybiera się osobno dla każdej strony i każdego użytkownika. Klucz w `localStorage` zawiera obie te informacje, więc dwie osoby na jednym komputerze nie nadpisują sobie ustawień.",
            en: "Visible columns are chosen separately for each page and each user. The `localStorage` key holds both, so two people on one computer do not overwrite each other's settings.",
          },
        },
        {
          type: "code",
          lang: "typescript",
          file: "frontend/activity-guard-ui/src/lib/columns.ts",
          code: columns,
        },
      ],
    },
    {
      id: "run",
      title: { pl: "Uruchomienie jednym poleceniem", en: "Running it with one command" },
      blocks: [
        {
          type: "p",
          text: {
            pl: "`docker compose up --build` uruchamia SQL Server, API i panel. Przy pierwszym starcie API samo nakłada migracje i zakłada konto demo, więc po kilku minutach można się zalogować i klikać akcje demo. Instrukcja i dane logowania są w README.",
            en: "`docker compose up --build` starts SQL Server, the API and the panel. On first start the API applies the migrations and creates a demo account, so after a few minutes you can log in and try the demo actions. Instructions and the login are in the README.",
          },
        },
      ],
    },
    {
      id: "summary",
      title: { pl: "W skrócie", en: "In short" },
      blocks: [
        {
          type: "list",
          items: {
            pl: [
              "Dwie warstwy audytu: log każdego żądania i jawnie zapisywane zdarzenia",
              "correlationId od przeglądarki, przez nagłówek odpowiedzi, po oba rodzaje wpisów",
              "Zapis audytu nigdy nie psuje żądania",
              "Clean Architecture: EF Core tylko w Infrastructure, logowanie JWT z rolami",
              "Panel z filtrami, szczegółami, przejściami między widokami i wyborem kolumn",
            ],
            en: [
              "Two audit layers: a log of every request and explicitly saved events",
              "A correlationId from the browser, through the response header, to both kinds of entries",
              "Writing the audit never breaks a request",
              "Clean Architecture: EF Core only in Infrastructure, JWT login with roles",
              "A panel with filters, details, links between views and a column picker",
            ],
          },
        },
        {
          type: "p",
          text: {
            pl: "Cały kod i instrukcja uruchomienia w Dockerze są w [repozytorium na GitHubie](https://github.com/Gitros/activity-guard).",
            en: "All the code and instructions for running it in Docker are in the [GitHub repository](https://github.com/Gitros/activity-guard).",
          },
        },
      ],
    },
  ],
};
