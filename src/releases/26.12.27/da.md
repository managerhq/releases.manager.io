---
title: "Mist aldrig overblikket over varer, der flyttede sig før fakturaen"
navTitle: "Ufakturerede varer og ordrestatus"
description: "To nye kolonner viser, hvad du har leveret, men endnu ikke faktureret, og hvad du har modtaget, men endnu ikke fået faktura på. Ordrer får én klar status. Og oversættelserne til 62 sprog er blevet ryddet op."
sourceHash: "c7ffec6f8009"
strings:
  "10 chairs (an inventory item)": "10 stole (en lagervare)"
  "10 hours of consulting": "10 timers rådgivning"
  "A cancelled order now says so. Before, it was shown like any other order.": "En annulleret ordre siger det nu selv. Før blev den vist som enhver anden ordre."
  "Before": "Før"
  "Before, the {0} delivered without an invoice were taken off the {1} you still owe, leaving {2}. Now you see both facts: {1} to deliver and {0} to invoice.": "Før blev de {0}, der var leveret uden faktura, trukket fra de {1}, du stadig skylder, så der stod {2} tilbage. Nu ser du begge dele: {1} at levere og {0} at fakturere."
  "Before: Delivery Status": "Før: Leveringsstatus"
  "Cancelled": "Annulleret"
  "Chairs, and two customers": "Stole og to kunder"
  "Completed": "Fuldført"
  "Customer A": "Kunde A"
  "Customer B": "Kunde B"
  "Deliver 2 chairs": "Lever 2 stole"
  "Delivered": "Leveret"
  "Delivered, waiting for {0} to be invoiced": "Leveret, {0} mangler at blive faktureret"
  "Every customer has been invoiced first, so both versions agree: {0} chairs to deliver.": "Alle kunder er blevet faktureret først, så de to versioner er enige: {0} stole at levere."
  "Everything invoiced has been delivered and everything delivered has been invoiced. Nothing to chase.": "Alt, hvad der er faktureret, er leveret, og alt, hvad der er leveret, er faktureret. Der er ikke noget at følge op på."
  "Invoice 2 chairs": "Fakturer 2 stole"
  "Invoiced": "Faktureret"
  "Invoiced and delivered. Nothing left to do.": "Faktureret og leveret. Der er ikke mere at gøre."
  "Invoiced in full, so the order is Completed.": "Faktureret fuldt ud, så ordren er Fuldført."
  "Invoiced, waiting for {0} to be delivered": "Faktureret, {0} mangler at blive leveret"
  "Nothing has happened yet. The chairs are reserved for this customer and the order is waiting for you.": "Der er ikke sket noget endnu. Stolene er reserveret til denne kunde, og ordren venter på dig."
  "Nothing is waiting to be delivered, but {0} chairs have left without an invoice. Before, that showed as a puzzling {1} to deliver. Now it is a clear reminder to invoice.": "Intet venter på at blive leveret, men {0} stole har forladt lageret uden faktura. Før blev det vist som et gådefuldt {1} at levere. Nu er det en tydelig påmindelse om at fakturere."
  "Nothing outstanding": "Intet udestående"
  "Now": "Nu"
  "Now: Status": "Nu: Status"
  "One sales order": "Én ordre"
  "Pending": "Afventende"
  "Qty to deliver": "Antal for levering"
  "Qty to invoice": "Antal til faktura"
  "Start again": "Start forfra"
  "The item's columns": "Varens kolonner"
  "The order has done its job. The chairs still to be billed are now in Qty to invoice for this customer.": "Ordren har gjort sit arbejde. De stole, der mangler at blive faktureret, står nu i Antal til faktura for denne kunde."
  "The order has done its job. The chairs still to be handed over are now in Qty to deliver for this customer. The old column said Delivered, which they were not.": "Ordren har gjort sit arbejde. De stole, der mangler at blive overdraget, står nu i Antal for levering for denne kunde. Den gamle kolonne sagde Leveret, og det var de ikke."
  "The order is for": "Ordren gælder"
  "There is nothing to deliver, so the old column called this order Delivered the moment it was created. Now it stays Pending until you invoice it.": "Der er ikke noget at levere, så den gamle kolonne kaldte denne ordre Leveret, i samme øjeblik den blev oprettet. Nu står den som Afventende, indtil du fakturerer den."
  "What has happened": "Hvad der er sket"
  "no column": "ingen kolonne"
labels:
  "Qty to invoice": "Antal til faktura"
  "Customers": "Kunder"
  "Inventory Items": "Lagervarer"
  "Suppliers": "Leverandører"
  "Edit columns": "Rediger kolonner"
  "Qty to deliver": "Antal for levering"
  "Qty to receive": "Antal for modtagelse"
  "Sales Orders": "Ordrebeholdninger"
  "Purchase Orders": "Købsordrer"
  "Delivery Status": "Leveringsstatus"
  "Pending": "Afventende"
  "Completed": "Fuldført"
  "Cancelled": "Annulleret"
  "Delivered": "Leveret"
---
I det virkelige liv flytter varerne sig ofte før papirarbejdet. Du giver en kunde nogle stole i dag og fakturerer sidst på måneden. En leverandør sætter en palle af, og fakturaen følger en uge senere.

Manager har altid registreret det korrekt. Det, den ikke gjorde godt nok, var at *vise* det. Det retter denne version op på.

## To nye kolonner til varer uden faktura

| Ny kolonne | Hvor du finder den | Hvad den fortæller dig |
|---|---|---|
| `Qty to invoice` | `Customers`, `Inventory Items` | Du har leveret det. Du har ikke faktureret det endnu. |
| `Qty awaiting invoice` | `Suppliers`, `Inventory Items` | Du har modtaget det. Leverandøren har ikke faktureret dig endnu. |

Slå dem til med `Edit columns`. Klik på et tal for at se, hvilke kunder, leverandører og varer der ligger bag, og klik igen for at åbne selve bilagene.

**Hvorfor det er bedre:** Det er netop de varer, der bliver glemt. Varer, der forlod lageret uden faktura, er penge, du ikke har bedt om. Varer, der ankom uden faktura, er en regning på vej. Nu har hver af dem et tal, du kan se med et hurtigt blik, og en liste, du kan arbejde dig igennem.

## Det, du stadig skylder, er ikke længere skjult

Indtil nu viste Manager ufakturerede leverancer ved at *trække dem fra* `Qty to deliver`. Det kunne skjule, hvad du stadig skyldte en anden.

::: example
Du har faktureret kunde A for 10 stole og har ikke leveret dem endnu. Du har leveret 4 stole til kunde B og har ikke faktureret dem endnu.

| Stolens kolonner | Før | Nu |
|---|---:|---:|
| `Qty to deliver` | 6 | 10 |
| `Qty to invoice` | ingen kolonne | 4 |

Du skylder kunde A 10 stole. Det, der skete med kunde B, ændrer ikke på det.
:::

Prøv det selv. Fakturer og lever i vilkårlig rækkefølge, og hold øje med begge versioner:

<div data-widget="uninvoiced-goods"></div>

Det samme gælder for leverandører: `Qty to receive` viser nu alt, hvad du stadig venter på, og varer, der ankom tidligt, tælles for sig i `Qty awaiting invoice`.

::: note
Hvis `Qty to deliver` eller `Qty to receive` er steget efter opdateringen, er der ikke noget galt. Forskellen har altid været der. Den vises nu i den nye kolonne ved siden af og trækkes ikke længere fra totalen.
:::

Din lagerbeholdning, din lagerværdi og dine konti er ikke berørt. Det er kun måden, disse antal præsenteres på, der er ændret. Guiden til [de antal, Manager holder styr på](https://guides.manager.io/inventory/quantities/) forklarer dem alle.

## Ordrer får én klar status

Under `Sales Orders` og `Purchase Orders` hedder kolonnen `Delivery Status` nu bare `Status`. Hvis du havde den gamle kolonne slået til, har den nye overtaget dens plads.

| Status | Hvad det betyder |
|---|---|
| `Pending` | Ordren har stadig brug for dig: Noget på den er hverken faktureret eller leveret |
| `Completed` | Ordren har gjort sit arbejde |
| `Cancelled` | Du har annulleret den |

Den giver også bedre svar, end den gamle kolonne gjorde:

- En ordre på tjenesteydelser, hvor der ikke er noget at levere, viste før `Delivered`, fra det øjeblik du oprettede den. Nu står den som `Pending`, indtil du fakturerer den.
- En annulleret ordre viser nu `Cancelled`.

Se forskellen med egne øjne:

<div data-widget="order-status"></div>

En ordre på varer får status `Completed`, så snart hver vare på den er faktureret *eller* leveret, alt efter hvad der kommer først. Det kan lyde tidligt, men det er med vilje. En ordre er et løfte. Når du fakturerer eller leverer, er løftet blevet til noget virkeligt, og Manager følger det videre for dig under kunden: i `Qty to deliver`, hvis du fakturerede først, og i `Qty to invoice`, hvis du leverede først. Intet falder mellem to stole.

::: action
Hvis du har gemt en avanceret forespørgsel, der leder efter ordrer med den gamle status `Delivered`, så åbn den og tjek, at den stadig viser det, du forventer.
:::

Mere i guiderne: [salgstilbud og ordrer](https://guides.manager.io/sales/quotes-and-orders/) og [indkøbsordrer](https://guides.manager.io/purchases/purchase-orders/).

## Pænere oversættelser på 62 sprog

Manager oversættes af frivillige over hele verden. Gennem årene havde der samlet sig små skønhedsfejl: en etiket pakket ind i overflødige anførselstegn, ekstra mellemrum og nogle få ord, der var havnet i filen til det forkerte sprog.

Vi har gennemgået alle 62 sprog og ryddet op i det. Ingen formuleringer er ændret. Hvor en etiket var havnet i det forkerte sprog, vises den på engelsk, indtil en oversætter udfylder den. Den nye etiket `Qty awaiting invoice` er også på engelsk indtil videre.

Fra nu af forhindrer en automatisk kontrol, at den slags skønhedsfejl kommer med i en version igen.
