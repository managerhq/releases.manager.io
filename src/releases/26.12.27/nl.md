---
title: "Verlies nooit meer goederen uit het oog die eerder bewogen dan de factuur"
navTitle: "Ongefactureerde goederen en orderstatus"
description: "Twee nieuwe kolommen laten zien wat je hebt geleverd maar nog niet gefactureerd, en wat je hebt ontvangen maar waarvoor je nog geen factuur hebt gekregen. Orders krijgen één duidelijke Status. En de vertalingen in 62 talen zijn opgeruimd."
sourceHash: "c7ffec6f8009"
strings:
  "10 chairs (an inventory item)": "10 stoelen (een voorraadartikel)"
  "10 hours of consulting": "10 uur advieswerk"
  "A cancelled order now says so. Before, it was shown like any other order.": "Bij een geannuleerde order staat dat er nu ook bij. Vroeger werd die getoond zoals elke andere order."
  "Before": "Vroeger"
  "Before, the {0} delivered without an invoice were taken off the {1} you still owe, leaving {2}. Now you see both facts: {1} to deliver and {0} to invoice.": "Vroeger werden de {0} die zonder factuur waren geleverd, afgetrokken van de {1} die je nog schuldig bent, zodat er {2} overbleef. Nu zie je beide feiten: {1} te leveren en {0} te factureren."
  "Before: Delivery Status": "Vroeger: Afleverstatus"
  "Cancelled": "Geannuleerd"
  "Chairs, and two customers": "Stoelen, en twee klanten"
  "Completed": "Gereed"
  "Customer A": "Klant A"
  "Customer B": "Klant B"
  "Deliver 2 chairs": "Lever 2 stoelen"
  "Delivered": "Geleverd"
  "Delivered, waiting for {0} to be invoiced": "Geleverd, {0} moeten nog worden gefactureerd"
  "Every customer has been invoiced first, so both versions agree: {0} chairs to deliver.": "Elke klant is eerst gefactureerd, dus beide versies zijn het eens: {0} stoelen te leveren."
  "Everything invoiced has been delivered and everything delivered has been invoiced. Nothing to chase.": "Alles wat is gefactureerd, is geleverd, en alles wat is geleverd, is gefactureerd. Je hoeft nergens achteraan."
  "Invoice 2 chairs": "Factureer 2 stoelen"
  "Invoiced": "Gefactureerd"
  "Invoiced and delivered. Nothing left to do.": "Gefactureerd en geleverd. Er hoeft niets meer te gebeuren."
  "Invoiced in full, so the order is Completed.": "Volledig gefactureerd, dus de order is Gereed."
  "Invoiced, waiting for {0} to be delivered": "Gefactureerd, {0} moeten nog worden geleverd"
  "Nothing has happened yet. The chairs are reserved for this customer and the order is waiting for you.": "Er is nog niets gebeurd. De stoelen zijn gereserveerd voor deze klant en de order wacht op jou."
  "Nothing is waiting to be delivered, but {0} chairs have left without an invoice. Before, that showed as a puzzling {1} to deliver. Now it is a clear reminder to invoice.": "Er hoeft niets meer te worden geleverd, maar {0} stoelen zijn zonder factuur vertrokken. Vroeger stond daar een raadselachtige {1} te leveren. Nu is het een duidelijke herinnering om te factureren."
  "Nothing outstanding": "Niets openstaand"
  "Now": "Nu"
  "Now: Status": "Nu: Status"
  "One sales order": "Eén verkooporder"
  "Pending": "Lopend"
  "Qty to deliver": "Aantal te leveren"
  "Qty to invoice": "Hoeveelheid om te factureren"
  "Start again": "Opnieuw beginnen"
  "The item's columns": "De kolommen van het artikel"
  "The order has done its job. The chairs still to be billed are now in Qty to invoice for this customer.": "De order heeft zijn werk gedaan. De stoelen die nog moeten worden gefactureerd, staan nu bij deze klant in Hoeveelheid om te factureren."
  "The order has done its job. The chairs still to be handed over are now in Qty to deliver for this customer. The old column said Delivered, which they were not.": "De order heeft zijn werk gedaan. De stoelen die nog moeten worden overhandigd, staan nu bij deze klant in Aantal te leveren. In de oude kolom stond Geleverd, en dat waren ze niet."
  "The order is for": "De order is voor"
  "There is nothing to deliver, so the old column called this order Delivered the moment it was created. Now it stays Pending until you invoice it.": "Er valt niets te leveren, dus de oude kolom noemde deze order Geleverd zodra die was aangemaakt. Nu blijft die op Lopend staan totdat je factureert."
  "What has happened": "Wat er is gebeurd"
  "no column": "geen kolom"
labels:
  "Qty to invoice": "Hoeveelheid om te factureren"
  "Customers": "Debiteuren/Klanten"
  "Inventory Items": "Voorraad Artikelen"
  "Suppliers": "Crediteuren/Leveranciers"
  "Edit columns": "Wijzig kolommen"
  "Qty to deliver": "Aantal te leveren"
  "Qty to receive": "Te ontvangen aantal"
  "Sales Orders": "Verkooporders"
  "Purchase Orders": "Inkooporders"
  "Delivery Status": "Afleverstatus"
  "Pending": "Lopend"
  "Completed": "Gereed"
  "Cancelled": "Geannuleerd"
  "Delivered": "Geleverd"
---
In de praktijk gaan goederen vaak eerder de deur uit dan het papierwerk. Je geeft vandaag stoelen mee aan een klant en factureert aan het eind van de maand. Een leverancier zet een pallet neer en de factuur volgt een week later.

Manager heeft dit altijd correct vastgelegd. Wat het niet goed deed, was het *laten zien*. Deze versie lost dat op.

## Twee nieuwe kolommen voor goederen zonder factuur

| Nieuwe kolom | Waar je die vindt | Wat die je vertelt |
|---|---|---|
| `Qty to invoice` | `Customers`, `Inventory Items` | Je hebt het geleverd. Je hebt het nog niet gefactureerd. |
| `Qty awaiting invoice` | `Suppliers`, `Inventory Items` | Je hebt het ontvangen. De leverancier heeft je nog geen factuur gestuurd. |

Zet ze aan met `Edit columns`. Klik op een getal om te zien welke klanten, leveranciers en artikelen erachter zitten, en klik nog een keer om de documenten zelf te openen.

**Waarom dit beter is:** dit zijn precies de goederen die worden vergeten. Voorraad die zonder factuur is vertrokken, is geld waar je nog niet om hebt gevraagd. Voorraad die zonder factuur is binnengekomen, is een rekening die onderweg is. Nu heeft elk van beide een getal dat je in één oogopslag ziet, en een lijst die je kunt afwerken.

## Wat je nog moet leveren, is niet langer verborgen

Tot nu toe liet Manager ongefactureerde leveringen zien door ze *af te trekken* van `Qty to deliver`. Daardoor kon verborgen blijven wat je iemand anders nog schuldig was.

::: example
Je hebt klant A 10 stoelen gefactureerd en ze nog niet geleverd. Je hebt 4 stoelen geleverd aan klant B en ze nog niet gefactureerd.

| De kolommen van de stoel | Vroeger | Nu |
|---|---:|---:|
| `Qty to deliver` | 6 | 10 |
| `Qty to invoice` | geen kolom | 4 |

Je bent klant A 10 stoelen schuldig. Wat er met klant B is gebeurd, verandert daar niets aan.
:::

Probeer het zelf. Factureer en lever in willekeurige volgorde en bekijk beide versies:

<div data-widget="uninvoiced-goods"></div>

Voor leveranciers geldt hetzelfde: `Qty to receive` toont nu alles waar je nog op wacht, en goederen die vroeg zijn binnengekomen, worden apart geteld in `Qty awaiting invoice`.

::: note
Is `Qty to deliver` of `Qty to receive` na het bijwerken hoger geworden, dan is er niets mis. Het verschil was er altijd al. Het staat nu in de nieuwe kolom ernaast en wordt niet meer van het totaal afgetrokken.
:::

Je aanwezige voorraad, je voorraadwaarde en je rekeningen worden niet geraakt. Alleen de manier waarop deze aantallen worden getoond, is veranderd. De handleiding over [de aantallen die Manager bijhoudt](https://guides.manager.io/inventory/quantities/) legt ze allemaal uit.

## Orders krijgen één duidelijke Status

Bij `Sales Orders` en `Purchase Orders` heet de kolom `Delivery Status` nu gewoon `Status`. Had je de oude kolom aanstaan, dan heeft de nieuwe die plaats ingenomen.

| Status | Wat het betekent |
|---|---|
| `Pending` | De order heeft je nog nodig: iets erop is nog niet gefactureerd en ook niet geleverd |
| `Completed` | De order heeft zijn werk gedaan |
| `Cancelled` | Je hebt de order geannuleerd |

De kolom geeft ook betere antwoorden dan de oude:

- Een order voor diensten, waarbij niets te leveren valt, toonde vroeger `Delivered` vanaf het moment dat je de order aanmaakte. Nu blijft die op `Pending` staan totdat je factureert.
- Een geannuleerde order toont nu `Cancelled`.

Bekijk het verschil zelf:

<div data-widget="order-status"></div>

Een order voor goederen krijgt de status `Completed` zodra elk artikel erop is gefactureerd *of* geleverd, wat het eerst gebeurt. Dat kan vroeg klinken, maar het is bewust zo. Een order is een belofte. Zodra je factureert of levert, is de belofte iets echts geworden, en Manager blijft het voor je volgen bij de klant: in `Qty to deliver` als je eerst hebt gefactureerd, in `Qty to invoice` als je eerst hebt geleverd. Er valt niets tussen wal en schip.

::: action
Heb je een geavanceerde zoekopdracht opgeslagen die zoekt naar orders met de oude status `Delivered`, open die dan en controleer of die nog steeds toont wat je verwacht.
:::

Meer in de handleidingen: [verkoopoffertes en verkooporders](https://guides.manager.io/sales/quotes-and-orders/) en [inkooporders](https://guides.manager.io/purchases/purchase-orders/).

## Nettere vertalingen in 62 talen

Manager wordt vertaald door vrijwilligers over de hele wereld. In de loop van de jaren waren er kleine schoonheidsfoutjes in geslopen: een label tussen verdwaalde aanhalingstekens, extra spaties, een paar woorden die in het bestand van de verkeerde taal waren beland.

We zijn alle 62 talen doorgelopen en hebben dit opgeruimd. Er is geen enkele formulering gewijzigd. Waar een label in de verkeerde taal was terechtgekomen, wordt het in het Engels getoond totdat een vertaler het invult. Het nieuwe label `Qty awaiting invoice` staat voorlopig ook in het Engels.

Vanaf nu voorkomt een automatische controle dat zulke schoonheidsfoutjes opnieuw in een versie terechtkomen.
