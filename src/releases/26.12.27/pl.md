---
title: "Towar, który ruszył przed fakturą, już nie zniknie Ci z oczu"
navTitle: "Niezafakturowany towar i status zamówień"
description: "Dwie nowe kolumny pokazują, co zostało dostarczone, ale jeszcze niezafakturowane, oraz co zostało odebrane, ale dostawca jeszcze tego nie zafakturował. Zamówienia mają jeden przejrzysty Status. A tłumaczenia w 62 językach zostały uporządkowane."
sourceHash: "c7ffec6f8009"
strings:
  "10 chairs (an inventory item)": "10 krzeseł (pozycja zapasów)"
  "10 hours of consulting": "10 godzin doradztwa"
  "A cancelled order now says so. Before, it was shown like any other order.": "Anulowane zlecenie jest teraz tak właśnie oznaczone. Wcześniej wyglądało jak każde inne zlecenie."
  "Before": "Wcześniej"
  "Before, the {0} delivered without an invoice were taken off the {1} you still owe, leaving {2}. Now you see both facts: {1} to deliver and {0} to invoice.": "Wcześniej towar dostarczony bez faktury ({0} szt.) był odejmowany od towaru, który nadal masz do dostarczenia ({1} szt.), i zostawało {2} szt. Teraz widzisz obie informacje: {1} szt. do dostarczenia i {0} szt. do zafakturowania."
  "Before: Delivery Status": "Wcześniej: Status dostawy"
  "Cancelled": "Anulowany"
  "Chairs, and two customers": "Krzesła i dwóch klientów"
  "Completed": "Zakończony"
  "Customer A": "Klient A"
  "Customer B": "Klient B"
  "Deliver 2 chairs": "Dostarcz 2 krzesła"
  "Delivered": "Dostarczono"
  "Delivered, waiting for {0} to be invoiced": "Dostarczono, do zafakturowania: {0} szt."
  "Every customer has been invoiced first, so both versions agree: {0} chairs to deliver.": "U każdego klienta najpierw była faktura, więc obie wersje są zgodne. Krzesła do dostarczenia: {0} szt."
  "Everything invoiced has been delivered and everything delivered has been invoiced. Nothing to chase.": "Wszystko, co zafakturowano, zostało dostarczone, a wszystko, co dostarczono, zostało zafakturowane. Niczego nie trzeba pilnować."
  "Invoice 2 chairs": "Zafakturuj 2 krzesła"
  "Invoiced": "Zafakturowano"
  "Invoiced and delivered. Nothing left to do.": "Zafakturowano i dostarczono. Nie zostało nic do zrobienia."
  "Invoiced in full, so the order is Completed.": "Zafakturowano w całości, więc zlecenie ma status Zakończony."
  "Invoiced, waiting for {0} to be delivered": "Zafakturowano, do dostarczenia: {0} szt."
  "Nothing has happened yet. The chairs are reserved for this customer and the order is waiting for you.": "Nic się jeszcze nie wydarzyło. Krzesła są zarezerwowane dla tego klienta, a zlecenie czeka na Ciebie."
  "Nothing is waiting to be delivered, but {0} chairs have left without an invoice. Before, that showed as a puzzling {1} to deliver. Now it is a clear reminder to invoice.": "Nic nie czeka na dostarczenie, ale część krzeseł ({0} szt.) wyszła bez faktury. Wcześniej wyglądało to zagadkowo: {1} szt. do dostarczenia. Teraz to jasne przypomnienie, żeby wystawić fakturę."
  "Nothing outstanding": "Nic nie zalega"
  "Now": "Teraz"
  "Now: Status": "Teraz: Status"
  "One sales order": "Jedno zlecenie sprzedaży"
  "Pending": "Oczekuje"
  "Qty to deliver": "Ilość do dostarczenia"
  "Qty to invoice": "Ilość do faktury"
  "Start again": "Zacznij od nowa"
  "The item's columns": "Kolumny pozycji"
  "The order has done its job. The chairs still to be billed are now in Qty to invoice for this customer.": "Zlecenie spełniło swoje zadanie. Krzesła, na które trzeba jeszcze wystawić fakturę, są teraz u tego klienta w kolumnie Ilość do faktury."
  "The order has done its job. The chairs still to be handed over are now in Qty to deliver for this customer. The old column said Delivered, which they were not.": "Zlecenie spełniło swoje zadanie. Krzesła, które trzeba jeszcze wydać, są teraz u tego klienta w kolumnie Ilość do dostarczenia. Stara kolumna mówiła Dostarczono, choć nie zostały dostarczone."
  "The order is for": "Zlecenie obejmuje"
  "There is nothing to deliver, so the old column called this order Delivered the moment it was created. Now it stays Pending until you invoice it.": "Nie ma nic do dostarczenia, więc stara kolumna pokazywała przy tym zleceniu Dostarczono od chwili utworzenia. Teraz zlecenie ma status Oczekuje, dopóki nie zostanie zafakturowane."
  "What has happened": "Co się wydarzyło"
  "no column": "brak kolumny"
labels:
  "Qty to invoice": "Ilość do faktury"
  "Customers": "Klienci"
  "Inventory Items": "Asortyment"
  "Suppliers": "Dostawcy"
  "Edit columns": "Edytuj kolumny"
  "Qty to deliver": "Ilość do dostarczenia"
  "Qty to receive": "Ilość do otrzymania"
  "Sales Orders": "Zlecenia sprzedaży"
  "Purchase Orders": "Zamówienia"
  "Delivery Status": "Status dostawy"
  "Pending": "Oczekuje"
  "Completed": "Zakończony"
  "Cancelled": "Anulowany"
  "Delivered": "Dostarczono"
---
W prawdziwym życiu towar często rusza w drogę wcześniej niż dokumenty. Dziś wydajesz klientowi krzesła, a fakturę wystawiasz na koniec miesiąca. Dostawca zostawia paletę, a jego faktura przychodzi tydzień później.

Manager zawsze zapisywał to poprawnie. Słabo natomiast to *pokazywał*. To wydanie to naprawia.

## Dwie nowe kolumny dla towaru bez faktury

| Nowa kolumna | Gdzie ją znaleźć | Co Ci mówi |
|---|---|---|
| `Qty to invoice` | `Customers`, `Inventory Items` | Towar dostarczony. Faktura jeszcze niewystawiona. |
| `Qty awaiting invoice` | `Suppliers`, `Inventory Items` | Towar odebrany. Dostawca jeszcze nie wystawił Ci faktury. |

Włączysz je przyciskiem `Edit columns`. Kliknij dowolną liczbę, żeby zobaczyć, którzy klienci, dostawcy i które pozycje się za nią kryją, a potem kliknij jeszcze raz, żeby otworzyć same dokumenty.

**Dlaczego tak jest lepiej:** to właśnie o takim towarze najłatwiej zapomnieć. Towar, który wyszedł bez faktury, to pieniądze, o które jeszcze nikt się nie upomniał. Towar, który przyszedł bez faktury, to rachunek, który jest już w drodze. Teraz każda z tych spraw ma liczbę, na którą wystarczy rzucić okiem, i listę, którą można przejść punkt po punkcie.

## To, co nadal masz do dostarczenia, nie jest już ukryte

Do tej pory Manager pokazywał niezafakturowane dostawy, *odejmując* je od wartości w kolumnie `Qty to deliver`. Mogło to ukrywać towar, który nadal należał się komuś innemu.

::: example
Klientowi A wystawiono fakturę na 10 krzeseł, ale krzeseł jeszcze nie dostarczono. Klientowi B dostarczono 4 krzesła, ale faktury jeszcze nie wystawiono.

| Kolumny krzesła | Wcześniej | Teraz |
|---|---:|---:|
| `Qty to deliver` | 6 | 10 |
| `Qty to invoice` | brak kolumny | 4 |

Klientowi A należy się 10 krzeseł. To, co wydarzyło się u klienta B, niczego tu nie zmienia.
:::

Wypróbuj to. Wystawiaj faktury i dostarczaj w dowolnej kolejności i obserwuj obie wersje:

<div data-widget="uninvoiced-goods"></div>

To samo dotyczy dostawców: kolumna `Qty to receive` pokazuje teraz wszystko, na co jeszcze czekasz, a towar, który dotarł wcześniej, jest liczony osobno w kolumnie `Qty awaiting invoice`.

::: note
Jeśli po aktualizacji wzrosła wartość w kolumnie `Qty to deliver` lub `Qty to receive`, wszystko jest w porządku. Ta różnica istniała zawsze. Teraz jest pokazana w nowej kolumnie obok, a nie odjęta od sumy.
:::

Nie ma to wpływu na stan magazynu, wartość zapasów ani konta. Zmienił się tylko sposób przedstawiania tych ilości. Wszystkie objaśnia przewodnik o [ilościach, które śledzi Manager](https://guides.manager.io/inventory/quantities/).

## Zamówienia mają jeden przejrzysty Status

Na ekranach `Sales Orders` i `Purchase Orders` kolumna `Delivery Status` to teraz po prostu `Status`. Jeśli stara kolumna była u Ciebie włączona, nowa zajęła jej miejsce.

| Status | Co oznacza |
|---|---|
| `Pending` | Zamówienie nadal czeka na Ciebie: coś na nim nie zostało ani zafakturowane, ani dostarczone |
| `Completed` | Zamówienie spełniło swoje zadanie |
| `Cancelled` | Zamówienie zostało przez Ciebie anulowane |

Daje też lepsze odpowiedzi niż stara kolumna:

- Zamówienie na usługi, w którym nie ma nic do dostarczenia, pokazywało dotąd `Delivered` od chwili utworzenia. Teraz pozostaje w statusie `Pending`, dopóki nie zostanie zafakturowane.
- Anulowane zamówienie ma teraz status `Cancelled`.

Zobacz różnicę na własne oczy:

<div data-widget="order-status"></div>

Zamówienie na towar otrzymuje status `Completed`, gdy tylko każda jego pozycja zostanie zafakturowana *albo* dostarczona, zależnie od tego, co nastąpi wcześniej. Może się wydawać, że to za wcześnie, ale tak ma być. Zamówienie to obietnica. Gdy wystawisz fakturę albo dostarczysz towar, obietnica staje się czymś rzeczywistym, a Manager dalej pilnuje jej za Ciebie przy kliencie: w kolumnie `Qty to deliver`, jeśli najpierw była faktura, albo w kolumnie `Qty to invoice`, jeśli najpierw była dostawa. Nic nie umknie.

::: action
Jeśli masz zapisane zaawansowane zapytanie, które wyszukuje zamówienia ze starym statusem `Delivered`, otwórz je i sprawdź, czy nadal pokazuje to, czego oczekujesz.
:::

Więcej w przewodnikach: [oferty i zlecenia sprzedaży](https://guides.manager.io/sales/quotes-and-orders/) oraz [zamówienia zakupu](https://guides.manager.io/purchases/purchase-orders/).

## Porządniejsze tłumaczenia w 62 językach

Managera tłumaczą wolontariusze z całego świata. Z biegiem lat nazbierało się drobnych usterek: etykieta ujęta w zbędne cudzysłowy, nadmiarowe spacje, kilka słów, które trafiły do pliku niewłaściwego języka.

Przeszliśmy przez wszystkie 62 języki i to uporządkowaliśmy. Nie zmieniono żadnego sformułowania. Tam, gdzie etykieta znalazła się w niewłaściwym języku, jest wyświetlana po angielsku, dopóki tłumacz jej nie uzupełni. Nowa etykieta `Qty awaiting invoice` też jest na razie po angielsku.

Od teraz automatyczna kontrola nie pozwala, żeby takie usterki znów trafiły do wydania.
