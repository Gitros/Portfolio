import type { ProjectStory } from "../story";

/* Fragmenty kodu skopiowane z repozytorium OrderingApp/RestaurantOrderingAppSolution (stan z grudnia 2026). */

const totals = String.raw`
/// Recomputes TotalAmount from the items and refreshes PaymentStatus.
/// Cancelled items are not charged. Call after any change to items, discount, type or delivery price.
public void RecalculateTotals()
{
    var itemsTotal = OrderItems
        .Where(oi => oi.Status != OrderItemStatus.Cancelled)
        .Sum(oi => oi.Price * (1 - oi.Discount / 100m));

    var total = itemsTotal * (1 - Discount / 100m);

    if (Type == OrderType.Delivery)
        total += DeliveryPrice ?? 0m;

    TotalAmount = Math.Round(Math.Max(0m, total), 2, MidpointRounding.AwayFromZero);
    PaymentStatus = DerivePaymentStatus();
}

private PaymentStatus DerivePaymentStatus()
{
    if (PaidAmount <= 0)
        return PaymentStatus.Unpaid;

    return PaidAmount < TotalAmount ? PaymentStatus.PartiallyPaid : PaymentStatus.Paid;
}
`;

const split = String.raw`
public async Task<ResultDto<OrderReadDto>> SplitOrder(Guid id, MoveOrderItemsDto splitOrderDto)
{
    var originalOrder = await LoadOrderWithItemsAndPaymentsAsync(id);
    // ...
    originalOrder.EnsureOpen();

    if (originalOrder.Payments.Any())
        return ResultDto<OrderReadDto>.Failure(
            "Order cannot be split after payments have been made.",
            HttpStatusCode.BadRequest
        );

    var createdOrders = new List<Order>();

    foreach (var group in splitOrderDto.SplitGroups)
    {
        var itemsToMove = originalOrder
            .OrderItems.Where(oi => group.OrderItemIds.Contains(oi.Id))
            .ToList();

        if (!itemsToMove.Any())
            continue;

        var newOrder = mapper.Map<Order, Order>(originalOrder);
        newOrder.Id = Guid.NewGuid();
        newOrder.CreatedAt = RestaurantTime.Now;
        newOrder.PaidAmount = 0;
        // The delivery fee and the customer details stay on the original order.
        newOrder.DeliveryPrice = null;
        newOrder.CustomerInformationId = null;
        newOrder.OrderItems = mapper.Map<List<OrderItem>>(itemsToMove);
        newOrder.RecalculateTotals();

        originalOrder.OrderItems.RemoveAll(oi => group.OrderItemIds.Contains(oi.Id));

        await orderingContext.Orders.AddAsync(newOrder);
        createdOrders.Add(newOrder);
    }

    originalOrder.RecalculateTotals();
    await orderingContext.SaveChangesAsync();
    // ... zdarzenie OrderSplitEvent dla każdego nowego rachunku
}
`;

const moveItems = String.raw`
/// Re-parents items to the target order. Setting the navigation and the FK explicitly and
/// running DetectChanges keeps EF from treating moved items as orphans of the source order.
private void MoveItems(Order source, Order target, List<OrderItem> items)
{
    foreach (var item in items)
    {
        item.Order = target;
        item.OrderId = target.Id;
        if (!target.OrderItems.Contains(item))
            target.OrderItems.Add(item);
    }

    orderingContext.ChangeTracker.DetectChanges();
    source.OrderItems.RemoveAll(items.Contains);
}
`;

const statuses = String.raw`
/// Allowed transitions: Ongoing <-> Completed, any open status -> Closed (only when fully paid)
/// or Cancelled (only when nothing is paid). Closed and Cancelled are final.
public async Task<ResultDto<OrderReadDto>> UpdateOrderStatus(Guid id, OrderStatus newStatus)
{
    // ...
    order.EnsureOpen();

    switch (newStatus)
    {
        case OrderStatus.Closed:
            await CloseLoadedOrderAsync(order);
            break;

        case OrderStatus.Cancelled:
            if (order.PaidAmount > 0)
                throw new BusinessRuleException(
                    "Order has payments. Refund them before cancelling the order."
                );

            order.Status = OrderStatus.Cancelled;
            await TableOccupancy.ReleaseIfFreeAsync(orderingContext, order.TableId, order.Id);
            break;
        // ...
    }
    // ...
}
`;

const events = String.raw`
public async Task HandleEventAsync<TEvent>(TEvent eventToSend)
    where TEvent : BaseEvent
{
    var eventContext = new EventContext
    {
        CorrelationId = Guid.NewGuid(),
        DateTime = RestaurantTime.Now,
        EventType = eventToSend.GetEventType(),
        PayloadJson = JsonSerializer.Serialize(eventToSend),
    };

    await eventsDatabaseContext.EventContexts.AddAsync(eventContext);
    await eventsDatabaseContext.SaveChangesAsync();

    // Awaited, in the request scope: handlers share the request's DbContext safely
    // and their failures surface instead of crashing the process.
    await eventDispatcher.HandleEventContextAddedAsync(eventContext);
}
`;

const refund = String.raw`
/// A refund on an order that is already closed takes the money out of today's revenue.
/// Refunds before closing need nothing here: closing counts only non-refunded payments.
public class PaymentRefundedEventHandler(RestaurantOrderingContext restaurantOrderingContext)
{
    public async Task HandleEventAsync(PaymentRefundedEvent paymentRefundedEvent)
    {
        if (!paymentRefundedEvent.OrderWasClosed)
            return;

        var today = RestaurantTime.Today;
        // ... odjęcie kwoty od utargu z dzisiejszego dnia
    }
}
`;

export const orderingAppStory: ProjectStory = {
  headline: {
    pl: "Jeden stolik, kilka rachunków: aplikacja dla kelnerów",
    en: "One table, several bills: an app for the waiting staff",
  },
  lede: {
    pl: "Wewnętrzna aplikacja restauracji Piccolo, którą zaproponowałem i zbudowałem z 5-osobowym zespołem. O prowadzeniu zespołu, liczeniu pieniędzy w jednym miejscu i dzieleniu rachunku przy stoliku.",
    en: "An internal app for the Piccolo restaurant that I proposed and built with a 5-person team. On leading the team, calculating money in one place and splitting the bill at a table.",
  },
  year: "2024-2026",
  role: { pl: "Project Lead / backend", en: "Project lead / backend" },
  sections: [
    {
      id: "context",
      title: { pl: "Skąd ten projekt", en: "Where it came from" },
      blocks: [
        {
          type: "p",
          text: {
            pl: "Pracując dla restauracji Piccolo, z własnej inicjatywy zaproponowałem wewnętrzną aplikację dla kelnerów i zebrałem do niej 5-osobowy zespół. Kelner na tablecie przyjmuje zamówienia na sali, na wynos i z dowozem, przypisuje je do stolików i rozlicza gości.",
            en: "While working for the Piccolo restaurant, I proposed an internal app for the waiting staff on my own initiative and put together a 5-person team. On a tablet, a waiter takes dine-in, takeaway and delivery orders, assigns them to tables and settles the bill with guests.",
          },
        },
        {
          type: "p",
          text: {
            pl: "Odpowiadałem za backend w .NET 8 i za koordynację pracy. Frontend w Next.js i TypeScript tworzyła reszta zespołu.",
            en: "I was responsible for the .NET 8 backend and for coordinating the work. The rest of the team built the Next.js and TypeScript frontend.",
          },
        },
        { type: "gallery" },
      ],
    },
    {
      id: "team",
      title: { pl: "Prowadzenie zespołu", en: "Leading the team" },
      blocks: [
        {
          type: "p",
          text: {
            pl: "Spotykaliśmy się dwa razy w tygodniu, a zadania dzieliliśmy na tablicy Kanban. Kontrakty API uzgadniałem z frontendem i poprawiałem po ich uwagach. W repozytorium są gotowe przykładowe żądania `.http` dla każdego obszaru, łącznie z pełnym scenariuszem: założenie zamówienia i podział rachunku.",
            en: "We met twice a week and split the work on a Kanban board. I agreed API contracts with the frontend and adjusted them after their feedback. The repository has ready-made `.http` sample requests for every area, including a full scenario: creating an order and splitting the bill.",
          },
        },
        {
          type: "p",
          text: {
            pl: "Mój kod przechodził code review z seniorem. Uczyłem się na nim pilnować czytelności, przypadków brzegowych i granic między warstwami.",
            en: "My code went through code review with a senior developer, where I learned to watch readability, edge cases and boundaries between layers.",
          },
        },
      ],
    },
    {
      id: "totals",
      title: { pl: "Kwota liczona w jednym miejscu", en: "One place to calculate the total" },
      blocks: [
        {
          type: "p",
          text: {
            pl: "Na kwotę zamówienia wpływa dużo rzeczy: rabat na pozycję, rabat na całe zamówienie, anulowane pozycje, koszt dowozu i wpłaty. Gdyby każda operacja liczyła ją po swojemu, prędzej czy później rachunek i suma wpłat by się rozjechały.",
            en: "Many things affect an order's total: a discount on an item, a discount on the whole order, cancelled items, the delivery fee and payments. If every operation calculated it its own way, sooner or later the bill and the payments would drift apart.",
          },
        },
        {
          type: "p",
          text: {
            pl: "Dlatego sumę i status płatności liczy jedna metoda encji `Order`. Wywołuje ją każda zmiana pozycji, rabatu, typu zamówienia czy kosztu dowozu. Anulowane pozycje nie są doliczane, a wynik jest zaokrąglany do groszy.",
            en: "That is why one method on the `Order` entity calculates the total and the payment status. Every change to items, discount, order type or delivery fee calls it. Cancelled items are not charged, and the result is rounded to the cent.",
          },
        },
        {
          type: "code",
          lang: "csharp",
          file: "Domain/Order.cs",
          code: totals,
        },
      ],
    },
    {
      id: "split",
      title: { pl: "Dzielenie rachunku", en: "Splitting the bill" },
      blocks: [
        {
          type: "p",
          text: {
            pl: "Przy jednym stoliku często każdy płaci za siebie. Kelner zaznacza pozycje gościa, a z każdej grupy pozycji powstaje osobny rachunek dla tego samego stolika. Rachunki można też łączyć i przenosić między nimi pojedyncze pozycje.",
            en: "At one table, guests often pay separately. The waiter selects a guest's items, and each group of items becomes a separate bill for the same table. Bills can also be joined, and single items moved between them.",
          },
        },
        {
          type: "code",
          lang: "csharp",
          file: "Application/Services/OrderService.cs",
          code: split,
          caption: {
            pl: "Koszt dowozu i dane klienta zostają na pierwotnym rachunku, więc nie zostaną doliczone dwa razy.",
            en: "The delivery fee and the customer details stay on the original bill, so they are not charged twice.",
          },
        },
        {
          type: "p",
          text: {
            pl: "Dzielenie, łączenie i przenoszenie są zablokowane, gdy na rachunku jest już wpłata. Inaczej trzeba by zdecydować, do którego nowego rachunku należą wcześniej wpłacone pieniądze.",
            en: "Splitting, joining and moving are blocked once a bill has a payment. Otherwise you would have to decide which new bill the money already paid belongs to.",
          },
        },
        {
          type: "p",
          text: {
            pl: "Przy przenoszeniu pozycji trzeba było uważać na EF Core. Samo usunięcie pozycji z listy jednego zamówienia i dodanie do drugiego mogło sprawić, że EF uzna ją za osieroconą i usunie. Rozwiązaniem jest jawne ustawienie nowego rodzica i klucza obcego.",
            en: "Moving items needed care with EF Core. Just removing an item from one order's list and adding it to another could make EF treat it as an orphan and delete it. The fix is to set the new parent and the foreign key explicitly.",
          },
        },
        {
          type: "code",
          lang: "csharp",
          file: "Application/Services/OrderService.cs",
          code: moveItems,
        },
      ],
    },
    {
      id: "statuses",
      title: { pl: "Statusy i płatności", en: "Statuses and payments" },
      blocks: [
        {
          type: "p",
          text: {
            pl: "Zamówienie jest w toku, wydane, zamknięte albo anulowane. Dwa ostatnie statusy są końcowe. Zamknąć można tylko w pełni opłacone zamówienie, a anulować tylko takie, na którym nie ma wpłat. Zamknięcie i anulowanie zwalniają stolik, jeśli nie ma przy nim innych otwartych rachunków.",
            en: "An order is ongoing, completed, closed or cancelled. The last two are final. Only a fully paid order can be closed, and only one without payments can be cancelled. Closing and cancelling free the table if it has no other open bills.",
          },
        },
        {
          type: "code",
          lang: "csharp",
          file: "Application/Services/OrderService.cs",
          code: statuses,
        },
        {
          type: "p",
          text: {
            pl: "Wpłata nie może przekroczyć kwoty do zapłaty, a zwrot oznacza wpłatę jako zwróconą zamiast ją usuwać. Dzięki temu historia płatności zostaje kompletna.",
            en: "A payment cannot exceed the amount due, and a refund marks a payment as refunded instead of deleting it. This keeps the payment history complete.",
          },
        },
      ],
    },
    {
      id: "events",
      title: { pl: "Zdarzenia i utarg dnia", en: "Events and daily revenue" },
      blocks: [
        {
          type: "p",
          text: {
            pl: "Każda ważna zmiana, np. utworzenie, podział czy zamknięcie zamówienia albo wpłata, zapisuje zdarzenie do osobnej bazy zdarzeń. Zdarzenie jest zapisywane jako JSON, a potem przekazywane do obsługi w tym samym żądaniu.",
            en: "Every important change, such as creating, splitting or closing an order, or a payment, saves an event to a separate events database. The event is stored as JSON and then handled within the same request.",
          },
        },
        {
          type: "code",
          lang: "csharp",
          file: "RestaurantOrdering.Events.Application/EventHandlerService.cs",
          code: events,
        },
        {
          type: "p",
          text: {
            pl: "Na zdarzeniach opiera się podsumowanie dnia. Zamknięcie zamówienia dolicza wpłaty do dziennego utargu i liczy sprzedane sztuki każdej pozycji z karty. Zwrot na już zamkniętym zamówieniu odejmuje kwotę od utargu.",
            en: "The daily summary is built on events. Closing an order adds its payments to the day's revenue and counts how many of each menu item were sold. A refund on an already closed order subtracts the amount from the revenue.",
          },
        },
        {
          type: "code",
          lang: "csharp",
          file: "RestaurantOrdering.Events.Application/Payments/PaymentRefundedEventHandler.cs",
          code: refund,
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
              "5-osobowy zespół: spotkania dwa razy w tygodniu, Kanban, kontrakty API z frontendem",
              "Kwota i status płatności liczone w jednym miejscu, w encji `Order`",
              "Dzielenie, łączenie i przenoszenie pozycji między rachunkami",
              "Statusy z regułami: zamknięcie po pełnej płatności, anulowanie bez wpłat",
              "Zdarzenia w osobnej bazie i na nich podsumowanie dnia",
              "Ponad 200 testów jednostkowych (xUnit, Moq, FluentAssertions)",
            ],
            en: [
              "A 5-person team: twice-weekly meetings, Kanban, API contracts with the frontend",
              "Total and payment status calculated in one place, in the `Order` entity",
              "Splitting, joining and moving items between bills",
              "Statuses with rules: close only when fully paid, cancel only without payments",
              "Events in a separate database, with the daily summary built on them",
              "Over 200 unit tests (xUnit, Moq, FluentAssertions)",
            ],
          },
        },
        {
          type: "p",
          text: {
            pl: "Kod całego zespołu jest w [repozytorium na GitHubie](https://github.com/OrderingApp/RestaurantOrderingAppSolution).",
            en: "The whole team's code is in the [GitHub repository](https://github.com/OrderingApp/RestaurantOrderingAppSolution).",
          },
        },
      ],
    },
  ],
};
