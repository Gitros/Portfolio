import type { ProjectStory } from "../story";

/* Fragmenty kodu skopiowane z repozytorium Gitros/supplement-store (stan z grudnia 2026). */

const decreaseStock = String.raw`
public class Product
{
    // ...
    public int StockQuantity { get; set; }
    public bool IsActive { get; set; } = true;
    // ...

    /// <summary>Token współbieżności (kolumna systemowa xmin w PostgreSQL).</summary>
    public uint Version { get; set; }
    // ...

    /// <summary>Rezerwuje towar dla zamówienia.</summary>
    public void DecreaseStock(int quantity)
    {
        if (quantity <= 0)
            throw new DomainException("Quantity must be greater than zero.");
        if (!IsActive)
            throw new ProductUnavailableException(Id, Name);
        if (StockQuantity < quantity)
            throw new InsufficientStockException(Id, Name, quantity, StockQuantity);

        StockQuantity -= quantity;
    }

    // ...
}
`;

const createOrderHandler = String.raw`
public async Task<int> Handle(CreateOrderCommand request, CancellationToken cancellationToken)
{
    var customerId = _currentUser.GetRequiredCustomerId();

    var address = await _uow.Addresses.GetByIdAsync(request.ShippingAddressId)
        ?? throw new NotFoundException(nameof(Address), request.ShippingAddressId);

    // Ten sam produkt podany kilka razy traktujemy jak jedną pozycję.
    var requestedItems = request.Items
        .GroupBy(i => i.ProductId)
        .Select(g => (ProductId: g.Key, Quantity: g.Sum(i => i.Quantity)))
        .ToList();

    // Wszystkie produkty jednym zapytaniem.
    var products = (await _uow.Products.GetByIdsAsync(requestedItems.Select(i => i.ProductId), cancellationToken))
        .ToDictionary(p => p.Id);

    var lines = requestedItems.Select(item =>
        products.TryGetValue(item.ProductId, out var product)
            ? (product, item.Quantity)
            : throw new NotFoundException(nameof(Product), item.ProductId));

    var order = Order.Create(customerId, address, lines, request.Notes, DateTime.UtcNow);

    await _uow.Orders.AddAsync(order);
    await _uow.SaveChangesAsync(cancellationToken);
    return order.Id;
}
`;

const productConfiguration = String.raw`
// Optymistyczna współbieżność: Npgsql mapuje uint z IsRowVersion na systemową kolumnę xmin.
builder.Property(p => p.Version).IsRowVersion();

// Ostatnia linia obrony: stan magazynowy nigdy nie spadnie poniżej zera.
builder.ToTable(t => t.HasCheckConstraint("CK_Products_StockQuantity_NonNegative", "\"StockQuantity\" >= 0"));
`;

const unitOfWork = String.raw`
public async Task<int> SaveChangesAsync(CancellationToken cancellationToken = default)
{
    try
    {
        return await _context.SaveChangesAsync(cancellationToken);
    }
    catch (DbUpdateConcurrencyException ex)
    {
        throw new ConcurrencyConflictException(
            "The data was modified by another request (e.g. product stock changed). Please refresh and try again.", ex);
    }
    catch (DbUpdateException ex) when (ex.InnerException is PostgresException { SqlState: PostgresErrorCodes.CheckViolation } pg
                                       && pg.ConstraintName == "CK_Products_StockQuantity_NonNegative")
    {
        throw new ConcurrencyConflictException(
            "Product stock changed in the meantime and is no longer sufficient. Please refresh and try again.", ex);
    }
}
`;

const raceTest = String.raw`
[Fact]
public async Task ConcurrentOrdersForTheLastItem_OnlyOneSucceeds()
{
    var admin = await factory.AsAdmin();
    var productId = await admin.CreateProduct(stock: 1);
    var customers = await Task.WhenAll(Enumerable.Range(0, 8).Select(_ => factory.AsNewCustomer()));

    var responses = await Task.WhenAll(customers.Select(c => c.Client.PlaceOrder(c.AddressId, productId, 1)));

    Assert.Single(responses, r => r.StatusCode == HttpStatusCode.Created);
    Assert.All(responses.Where(r => r.StatusCode != HttpStatusCode.Created),
        r => Assert.Equal(HttpStatusCode.Conflict, r.StatusCode));
    Assert.Equal(0, await admin.GetStock(productId));
}
`;

const transitions = String.raw`
private static readonly IReadOnlyDictionary<OrderStatus, OrderStatus[]> AllowedTransitions =
    new Dictionary<OrderStatus, OrderStatus[]>
    {
        [OrderStatus.Pending] = [OrderStatus.Paid, OrderStatus.Cancelled],
        [OrderStatus.Paid] = [OrderStatus.Shipped, OrderStatus.Cancelled],
        [OrderStatus.Shipped] = [OrderStatus.Delivered],
        [OrderStatus.Delivered] = [],
        [OrderStatus.Cancelled] = [],
    };

// ...

/// <summary>Anuluje zamówienie przed wysyłką i zwraca towar na stan.</summary>
public void Cancel()
{
    TransitionTo(OrderStatus.Cancelled);

    foreach (var item in OrderItems)
    {
        if (item.Product is null)
            throw new InvalidOperationException("Order items must be loaded together with products to cancel an order.");
        item.Product.IncreaseStock(item.Quantity);
    }
}
`;

export const supplementStoreStory: ProjectStory = {
  headline: {
    pl: "Jak nie sprzedać ostatniej sztuki dwóm osobom naraz",
    en: "How not to sell the last item to two people at once",
  },
  lede: {
    pl: "Sklep z suplementami w .NET 10 i React Native. O tym, jak reguły w encjach, kolumna xmin w PostgreSQL i jeden test z ośmioma klientami pilnują stanu magazynu.",
    en: "A supplement store in .NET 10 and React Native. How rules in entities, the xmin column in PostgreSQL and one test with eight customers keep stock levels correct.",
  },
  year: "2026",
  role: { pl: "Projekt własny", en: "Personal project" },
  sections: [
    {
      id: "context",
      title: { pl: "Od CRUD-a do reguł", en: "From CRUD to rules" },
      blocks: [
        {
          type: "p",
          text: {
            pl: "Supplement Store to sklep z suplementami: REST API w .NET 10 i aplikacja mobilna w React Native, która z niego korzysta. Pierwsza wersja była zwykłym CRUD-em w Clean Architecture z CQRS (MediatR). Dało się dodawać produkty i składać zamówienia, ale API nie pilnowało żadnych reguł. Nic nie broniło stanu magazynu przed zejściem poniżej zera ani zamówienia przed wysłaniem bez płatności.",
            en: "Supplement Store is a supplement shop: a .NET 10 REST API and a React Native mobile app that uses it. The first version was plain CRUD in Clean Architecture with CQRS (MediatR). You could add products and place orders, but the API enforced no rules. Nothing kept stock from going below zero or an order from shipping without payment.",
          },
        },
        {
          type: "p",
          text: {
            pl: "W kolejnych etapach dodałem rezerwację towaru, statusy zamówienia z dozwolonymi przejściami, logowanie z rolami i testy. W tym wpisie opisuję najciekawszy z tych problemów: co się dzieje, gdy dwie osoby kupują tę samą, ostatnią sztukę.",
            en: "In the following stages I added stock reservation, order statuses with allowed transitions, role-based login and tests. This post covers the most interesting of those problems: what happens when two people buy the same, last item.",
          },
        },
        { type: "gallery" },
      ],
    },
    {
      id: "problem",
      title: { pl: "Problem: ostatnia sztuka", en: "The problem: the last item" },
      blocks: [
        {
          type: "p",
          text: {
            pl: "Klient A i klient B otwierają ten sam produkt. Na stanie jest jedna sztuka. Oba żądania odczytują `StockQuantity = 1`, oba uznają, że towar jest, i oba zapisują `0`. Sklep przyjął dwa zamówienia na jedną sztukę, a w bazie wszystko wygląda poprawnie.",
            en: "Customer A and customer B open the same product. There is one item in stock. Both requests read `StockQuantity = 1`, both decide the item is available, and both write `0`. The shop has accepted two orders for one item, and the database looks perfectly fine.",
          },
        },
        {
          type: "p",
          text: {
            pl: "Sam warunek `if (stock >= quantity)` nie wystarczy, bo oba żądania sprawdzają go, zanim którekolwiek zapisze zmianę. Potrzebne były dwie rzeczy: reguła zapisana w jednym miejscu i mechanizm, który wykryje, że ktoś zmienił dane w międzyczasie.",
            en: "A plain `if (stock >= quantity)` check is not enough, because both requests run it before either saves its change. Two things were needed: the rule written in one place, and a mechanism that detects that someone changed the data in the meantime.",
          },
        },
      ],
    },
    {
      id: "entity",
      title: { pl: "Reguła w encji, nie w kontrolerze", en: "The rule lives in the entity" },
      blocks: [
        {
          type: "p",
          text: {
            pl: "Rezerwacja towaru jest metodą produktu. Niezależnie od tego, który handler składa zamówienie, nie da się zmniejszyć stanu bez sprawdzenia, czy produkt jest aktywny i czy jest go wystarczająco dużo.",
            en: "Reserving stock is a method on the product. Whichever handler places the order, stock cannot be decreased without checking that the product is active and that there is enough of it.",
          },
        },
        {
          type: "code",
          lang: "csharp",
          file: "Domain/Entities/Product.cs",
          code: decreaseStock,
        },
        {
          type: "p",
          text: {
            pl: "Zamówienie powstaje w metodzie `Order.Create`, która sprawdza, czy adres należy do klienta i czy zamówienie nie jest puste, a potem rezerwuje towar dla każdej pozycji. Handler łączy powtórzone produkty w jedną pozycję, pobiera wszystkie produkty jednym zapytaniem i zapisuje wynik. Identyfikator klienta bierze z tokena JWT, a nie z treści żądania, więc nie da się złożyć zamówienia na cudze konto.",
            en: "The order is built in `Order.Create`, which checks that the address belongs to the customer and that the order is not empty, then reserves stock for each line. The handler merges repeated products into one line, loads all products in a single query and saves the result. It takes the customer id from the JWT, not from the request body, so nobody can place an order on someone else's account.",
          },
        },
        {
          type: "code",
          lang: "csharp",
          file: "Application/Features/Orders/Commands/CreateOrderCommand.cs",
          code: createOrderHandler,
          caption: {
            pl: "Nowe zamówienie i zmniejszony stan zapisują się w jednym `SaveChangesAsync`, czyli w jednej transakcji.",
            en: "The new order and the decreased stock are saved in one `SaveChangesAsync`, so in one transaction.",
          },
        },
      ],
    },
    {
      id: "xmin",
      title: { pl: "Wyścig rozstrzyga baza", en: "The database settles the race" },
      blocks: [
        {
          type: "p",
          text: {
            pl: "Reguła w encji nie rozwiąże wyścigu, bo każde żądanie ma w pamięci własną kopię produktu. Tu przydaje się optymistyczna współbieżność. PostgreSQL ma przy każdym wierszu systemową kolumnę `xmin`, która zmienia się przy każdej aktualizacji, a Npgsql pozwala użyć jej jako wersji wiersza bez dodawania własnej kolumny.",
            en: "The rule in the entity cannot settle a race, because each request holds its own copy of the product in memory. This is where optimistic concurrency helps. PostgreSQL keeps a system column `xmin` on every row that changes with each update, and Npgsql lets you use it as the row version without adding a column of your own.",
          },
        },
        {
          type: "code",
          lang: "csharp",
          file: "Infrastructure/Persistence/Configurations/ProductConfiguration.cs",
          code: productConfiguration,
        },
        {
          type: "quote",
          text: {
            pl: "Optymistyczna współbieżność niczego nie blokuje. Zakłada, że konflikt zdarza się rzadko, i wykrywa go dopiero przy zapisie.",
            en: "Optimistic concurrency locks nothing. It assumes conflicts are rare and detects them only when saving.",
          },
        },
        {
          type: "p",
          text: {
            pl: "EF Core dopisuje wtedy do `UPDATE` warunek na wersję wiersza. Jeśli inne żądanie zdążyło zmienić produkt, aktualizacja nie trafia w żaden wiersz i EF Core rzuca `DbUpdateConcurrencyException`. Constraint `CHECK` w bazie to ostatnia linia obrony: nawet gdyby coś ominęło encję, stan nie spadnie poniżej zera.",
            en: "EF Core then adds a condition on the row version to the `UPDATE`. If another request has already changed the product, the update matches no row and EF Core throws `DbUpdateConcurrencyException`. The `CHECK` constraint in the database is the last line of defence: even if something bypassed the entity, stock cannot go below zero.",
          },
        },
        {
          type: "p",
          text: {
            pl: "Oba przypadki `UnitOfWork` zamienia na jeden wyjątek aplikacji, a middleware na odpowiedź **409 Conflict** z czytelnym komunikatem. Klient, który przegrał wyścig, dostaje informację, że stan się zmienił, a nie błąd 500.",
            en: "`UnitOfWork` turns both cases into one application exception, and the middleware turns that into a **409 Conflict** with a readable message. The customer who lost the race learns that stock has changed instead of getting a 500 error.",
          },
        },
        {
          type: "code",
          lang: "csharp",
          file: "Infrastructure/Repositories/UnitOfWork.cs",
          code: unitOfWork,
        },
      ],
    },
    {
      id: "test",
      title: { pl: "Test: ośmiu klientów, jedna sztuka", en: "The test: eight customers, one item" },
      blocks: [
        {
          type: "p",
          text: {
            pl: "Wyścigu nie da się sprawdzić, klikając w dokumentacji API, więc powstał na niego test integracyjny. Testcontainers uruchamia prawdziwego PostgreSQL-a w Dockerze, a `WebApplicationFactory` całe API. Test tworzy produkt z jedną sztuką i ośmiu klientów, którzy w tym samym momencie składają zamówienie.",
            en: "You cannot check a race by clicking through the API docs, so it got an integration test. Testcontainers starts a real PostgreSQL in Docker, and `WebApplicationFactory` hosts the whole API. The test creates a product with one item in stock and eight customers who place an order at the same moment.",
          },
        },
        {
          type: "code",
          lang: "csharp",
          file: "IntegrationTests/OrderStockTests.cs",
          code: raceTest,
        },
        {
          type: "p",
          text: {
            pl: "Dokładnie jedno żądanie dostaje **201 Created**, pozostałe siedem **409 Conflict**, a stan kończy na zerze. Drugi test sprawdza sam mechanizm: dwa niezależne zakresy odczytują ten sam produkt, pierwszy zapisuje zmianę, a drugi przy zapisie dostaje `ConcurrencyConflictException`.",
            en: "Exactly one request gets **201 Created**, the other seven get **409 Conflict**, and stock ends at zero. A second test checks the mechanism itself: two independent scopes read the same product, the first saves a change, and the second gets `ConcurrencyConflictException` when saving.",
          },
        },
      ],
    },
    {
      id: "statuses",
      title: { pl: "Statusy zamówienia", en: "Order statuses" },
      blocks: [
        {
          type: "p",
          text: {
            pl: "Tak samo potraktowałem cykl życia zamówienia. Zmiana statusu była najpierw w handlerze, a potem przeszła do encji `Order`, która zna dozwolone przejścia.",
            en: "I treated the order lifecycle the same way. Status changes first lived in the handler and then moved into the `Order` entity, which knows the allowed transitions.",
          },
        },
        {
          type: "code",
          lang: "csharp",
          file: "Domain/Entities/Order.cs",
          code: transitions,
        },
        {
          type: "p",
          text: {
            pl: "Anulowanie jest możliwe tylko przed wysyłką i zwraca towar na stan. Próba przeskoczenia kroku, np. z `Pending` od razu do `Shipped`, kończy się odpowiedzią 409 z listą dozwolonych statusów. Tę samą listę API zwraca razem z zamówieniem, więc aplikacja mobilna pokazuje tylko przyciski, które mają sens.",
            en: "Cancelling is only possible before shipping and returns the items to stock. Trying to skip a step, for example from `Pending` straight to `Shipped`, ends with a 409 listing the allowed statuses. The API returns the same list with each order, so the mobile app only shows the buttons that make sense.",
          },
        },
      ],
    },
    {
      id: "app",
      title: { pl: "Logowanie, aplikacja i CI", en: "Login, the app and CI" },
      blocks: [
        {
          type: "p",
          text: {
            pl: "Każdy endpoint domyślnie wymaga logowania (JWT z rolami Admin i Customer). Aplikacja w React Native trzyma token w Keychain / Keystore, a po odpowiedzi 401 wraca do ekranu logowania. Widoki zależą od roli, a admin ma dodatkowo panel administracyjny.",
            en: "Every endpoint requires login by default (JWT with Admin and Customer roles). The React Native app keeps the token in Keychain / Keystore and returns to the login screen on a 401. Views depend on the role, and the admin also gets an admin panel.",
          },
        },
        {
          type: "p",
          text: {
            pl: "GitHub Actions przy każdym pushu buduje rozwiązanie, uruchamia testy jednostkowe i integracyjne, a dla aplikacji mobilnej lint i sprawdzanie typów.",
            en: "On every push GitHub Actions builds the solution and runs the unit and integration tests, plus lint and type checking for the mobile app.",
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
              "Reguły biznesowe w encjach `Order` i `Product`, handlery tylko je wywołują",
              "Rezerwacja towaru i zamówienie w jednej transakcji",
              "Optymistyczna współbieżność na `xmin` i constraint `CHECK` w bazie",
              "Spójne odpowiedzi błędów: 400 / 401 / 403 / 404 / 409",
              "Testy integracyjne na prawdziwym PostgreSQL w kontenerze",
            ],
            en: [
              "Business rules in the `Order` and `Product` entities, handlers only call them",
              "Stock reservation and the order in one transaction",
              "Optimistic concurrency on `xmin` and a `CHECK` constraint in the database",
              "Consistent error responses: 400 / 401 / 403 / 404 / 409",
              "Integration tests on a real PostgreSQL in a container",
            ],
          },
        },
        {
          type: "p",
          text: {
            pl: "Cały kod, instrukcja uruchomienia w Dockerze i konto testowe admina są w [repozytorium na GitHubie](https://github.com/Gitros/supplement-store).",
            en: "All the code, instructions for running it in Docker and a test admin account are in the [GitHub repository](https://github.com/Gitros/supplement-store).",
          },
        },
      ],
    },
  ],
};
