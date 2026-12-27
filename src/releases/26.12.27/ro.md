---
title: "Nu mai pierdeți din vedere marfa care a plecat înaintea facturii"
navTitle: "Marfă nefacturată și starea comenzilor"
description: "Două coloane noi arată ce ați livrat, dar nu ați facturat încă, și ce ați primit, dar nu vi s-a facturat încă. Comenzile primesc o singură stare, clară. Iar traducerile în 62 de limbi au fost puse în ordine."
sourceHash: "c7ffec6f8009"
strings:
  "10 chairs (an inventory item)": "10 scaune (un articol de stoc)"
  "10 hours of consulting": "10 ore de consultanță"
  "A cancelled order now says so. Before, it was shown like any other order.": "O comandă anulată apare acum ca atare. Înainte era afișată ca orice altă comandă."
  "Before": "Înainte"
  "Before, the {0} delivered without an invoice were taken off the {1} you still owe, leaving {2}. Now you see both facts: {1} to deliver and {0} to invoice.": "Înainte, cele {0} livrate fără factură erau scăzute din cele {1} pe care încă le datorați, așa că rămâneau {2}. Acum vedeți ambele lucruri: {1} de livrat și {0} de facturat."
  "Before: Delivery Status": "Înainte: Starea livrării"
  "Cancelled": "Anulat"
  "Chairs, and two customers": "Scaune și doi clienți"
  "Completed": "Finalizat"
  "Customer A": "Clientul A"
  "Customer B": "Clientul B"
  "Deliver 2 chairs": "Livrați 2 scaune"
  "Delivered": "Livrat"
  "Delivered, waiting for {0} to be invoiced": "Livrat, de facturat: {0}"
  "Every customer has been invoiced first, so both versions agree: {0} chairs to deliver.": "Fiecare client a fost facturat mai întâi, așa că ambele variante arată la fel. Scaune de livrat: {0}."
  "Everything invoiced has been delivered and everything delivered has been invoiced. Nothing to chase.": "Tot ce a fost facturat a fost livrat și tot ce a fost livrat a fost facturat. Nu mai este nimic de urmărit."
  "Invoice 2 chairs": "Facturați 2 scaune"
  "Invoiced": "Facturat"
  "Invoiced and delivered. Nothing left to do.": "Facturat și livrat. Nu a mai rămas nimic de făcut."
  "Invoiced in full, so the order is Completed.": "Facturată integral, așa că starea comenzii este „Finalizat”."
  "Invoiced, waiting for {0} to be delivered": "Facturat, de livrat: {0}"
  "Nothing has happened yet. The chairs are reserved for this customer and the order is waiting for you.": "Nu s-a întâmplat încă nimic. Scaunele sunt rezervate pentru acest client, iar comanda vă așteaptă."
  "Nothing is waiting to be delivered, but {0} chairs have left without an invoice. Before, that showed as a puzzling {1} to deliver. Now it is a clear reminder to invoice.": "Nimic nu așteaptă să fie livrat, dar au plecat scaune fără factură: {0}. Înainte, asta apărea ca un derutant {1} de livrat. Acum este o reamintire clară să facturați."
  "Nothing outstanding": "Nimic în așteptare"
  "Now": "Acum"
  "Now: Status": "Acum: Status"
  "One sales order": "O comandă de vânzare"
  "Pending": "În așteptare"
  "Qty to deliver": "Cantitate livrare"
  "Qty to invoice": "Cantitate"
  "Start again": "De la capăt"
  "The item's columns": "Coloanele articolului"
  "The order has done its job. The chairs still to be billed are now in Qty to invoice for this customer.": "Comanda și-a făcut treaba. Scaunele care mai trebuie facturate sunt acum în „Cantitate” la acest client."
  "The order has done its job. The chairs still to be handed over are now in Qty to deliver for this customer. The old column said Delivered, which they were not.": "Comanda și-a făcut treaba. Scaunele care mai trebuie predate sunt acum în „Cantitate livrare” la acest client. Coloana veche spunea „Livrat”, deși nu erau livrate."
  "The order is for": "Comanda este pentru"
  "There is nothing to deliver, so the old column called this order Delivered the moment it was created. Now it stays Pending until you invoice it.": "Nu este nimic de livrat, așa că în coloana veche această comandă apărea cu „Livrat” chiar din clipa în care era creată. Acum rămâne „În așteptare” până când o facturați."
  "What has happened": "Ce s-a întâmplat"
  "no column": "nicio coloană"
labels:
  "Qty to invoice": "Cantitate"
  "Customers": "Clienți"
  "Inventory Items": "Stocuri"
  "Suppliers": "Furnizori"
  "Edit columns": "Editează coloanele"
  "Qty to deliver": "Cantitate livrare"
  "Qty to receive": "Cantitate de recepționat"
  "Sales Orders": "Comenzi clienți"
  "Purchase Orders": "Comenzi"
  "Delivery Status": "Starea livrării"
  "Pending": "În așteptare"
  "Completed": "Finalizat"
  "Cancelled": "Anulat"
  "Delivered": "Livrat"
---
În viața reală, marfa se mișcă adesea înaintea hârtiilor. Astăzi îi dați unui client niște scaune și facturați la sfârșitul lunii. Un furnizor vă lasă un palet, iar factura lui vine după o săptămână.

Manager a înregistrat întotdeauna corect aceste lucruri. Ce nu făcea bine era să le *arate*. Această versiune rezolvă asta.

## Două coloane noi pentru marfa fără factură

| Coloană nouă | Unde o găsiți | Ce vă spune |
|---|---|---|
| `Qty to invoice` | `Customers`, `Inventory Items` | Ați livrat. Nu ați facturat încă. |
| `Qty awaiting invoice` | `Suppliers`, `Inventory Items` | Ați primit. Furnizorul nu v-a facturat încă. |

Le activați cu `Edit columns`. Dați clic pe orice cifră ca să vedeți ce clienți, furnizori și articole se află în spatele ei, apoi dați clic din nou ca să deschideți chiar documentele.

**De ce este mai bine:** tocmai aceasta este marfa care se uită. Stocul care a plecat fără factură înseamnă bani pe care nu i-ați cerut. Stocul care a sosit fără factură înseamnă o factură de plată aflată pe drum. Acum fiecare are un număr pe care îl vedeți dintr-o privire și o listă pe care o puteți parcurge pas cu pas.

## Ce mai datorați nu mai este ascuns

Până acum, Manager arăta livrările nefacturate *scăzându-le* din `Qty to deliver`. Asta putea ascunde ce mai datorați altcuiva.

::: example
Ați facturat clientului A 10 scaune și nu le-ați livrat încă. Ați livrat clientului B 4 scaune și nu le-ați facturat încă.

| Coloanele scaunului | Înainte | Acum |
|---|---:|---:|
| `Qty to deliver` | 6 | 10 |
| `Qty to invoice` | nicio coloană | 4 |

Îi datorați clientului A 10 scaune. Ce s-a întâmplat cu clientul B nu schimbă acest lucru.
:::

Încercați chiar dumneavoastră. Facturați și livrați în orice ordine și urmăriți ambele variante:

<div data-widget="uninvoiced-goods"></div>

La fel este și la furnizori: `Qty to receive` arată acum tot ce mai așteptați, iar marfa sosită mai devreme este numărată separat, în `Qty awaiting invoice`.

::: note
Dacă `Qty to deliver` sau `Qty to receive` a crescut după actualizare, nu este nimic în neregulă. Diferența a existat dintotdeauna. Acum este afișată în coloana nouă de alături, nu scăzută din total.
:::

Stocul disponibil, valoarea stocului și conturile dumneavoastră nu sunt afectate. S-a schimbat doar felul în care sunt prezentate aceste cantități. Ghidul despre [cantitățile pe care le urmărește Manager](https://guides.manager.io/inventory/quantities/) le explică pe toate.

## Comenzile primesc o singură stare, clară

În `Sales Orders` și `Purchase Orders`, coloana `Delivery Status` se numește acum simplu `Status`. Dacă aveați coloana veche activată, cea nouă i-a luat locul.

| Stare | Ce înseamnă |
|---|---|
| `Pending` | Comanda încă are nevoie de dumneavoastră: ceva de pe ea nu a fost nici facturat, nici livrat |
| `Completed` | Comanda și-a făcut treaba |
| `Cancelled` | Ați anulat-o |

Totodată, dă răspunsuri mai bune decât coloana veche:

- O comandă pentru servicii, la care nu este nimic de livrat, apărea cu `Delivered` chiar din clipa în care o creați. Acum rămâne `Pending` până când o facturați.
- O comandă anulată apare acum cu `Cancelled`.

Vedeți diferența cu ochii dumneavoastră:

<div data-widget="order-status"></div>

O comandă pentru marfă devine `Completed` de îndată ce fiecare articol de pe ea este facturat *sau* livrat, oricare dintre ele se întâmplă mai întâi. Poate părea devreme, dar este intenționat. O comandă este o promisiune. Odată ce facturați sau livrați, promisiunea a devenit ceva real, iar Manager o urmărește mai departe pentru dumneavoastră la client: în `Qty to deliver` dacă ați facturat mai întâi, în `Qty to invoice` dacă ați livrat mai întâi. Nimic nu se pierde pe drum.

::: action
Dacă ați salvat o interogare avansată care caută comenzi cu vechea stare `Delivered`, deschideți-o și verificați că arată în continuare ce vă așteptați.
:::

Mai multe în ghiduri: [oferte de preț și comenzi de vânzare](https://guides.manager.io/sales/quotes-and-orders/) și [comenzi de achiziție](https://guides.manager.io/purchases/purchase-orders/).

## Traduceri mai îngrijite în 62 de limbi

Manager este tradus de voluntari din toată lumea. De-a lungul anilor s-au adunat mici imperfecțiuni: o etichetă încadrată de ghilimele rătăcite, spații în plus, câteva cuvinte ajunse în fișierul altei limbi.

Am trecut prin toate cele 62 de limbi și le-am curățat. Nicio formulare nu a fost schimbată. Acolo unde o etichetă ajunsese în altă limbă, ea este afișată în engleză până când un traducător o completează. Noua etichetă `Qty awaiting invoice` este și ea în engleză deocamdată.

De acum înainte, o verificare automată împiedică astfel de imperfecțiuni să mai ajungă într-o versiune.
