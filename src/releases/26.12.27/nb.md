---
title: "Mist aldri oversikten over varer som flyttet seg før fakturaen"
navTitle: "Ufakturerte varer og ordrestatus"
description: "To nye kolonner viser hva du har levert, men ennå ikke fakturert, og hva du har mottatt, men ennå ikke fått faktura for. Ordrer får én tydelig Status. Og oversettelsene på 62 språk er ryddet opp."
sourceHash: "c7ffec6f8009"
strings:
  "10 chairs (an inventory item)": "10 stoler (en lagervare)"
  "10 hours of consulting": "10 timer rådgivning"
  "A cancelled order now says so. Before, it was shown like any other order.": "En avlyst ordre viser nå at den er avlyst. Før ble den vist som en hvilken som helst annen ordre."
  "Before": "Før"
  "Before, the {0} delivered without an invoice were taken off the {1} you still owe, leaving {2}. Now you see both facts: {1} to deliver and {0} to invoice.": "Før ble de {0} som var levert uten faktura, trukket fra de {1} du fortsatt skylder, slik at det sto {2}. Nå ser du begge deler: {1} til levering og {0} til fakturering."
  "Before: Delivery Status": "Før: Leveringsstatus"
  "Cancelled": "Avlyst"
  "Chairs, and two customers": "Stoler og to kunder"
  "Completed": "Fullført"
  "Customer A": "Kunde A"
  "Customer B": "Kunde B"
  "Deliver 2 chairs": "Lever 2 stoler"
  "Delivered": "Leverte"
  "Delivered, waiting for {0} to be invoiced": "Levert, {0} venter på å bli fakturert"
  "Every customer has been invoiced first, so both versions agree: {0} chairs to deliver.": "Alle kundene er fakturert først, så begge versjonene er enige: {0} stoler til levering."
  "Everything invoiced has been delivered and everything delivered has been invoiced. Nothing to chase.": "Alt som er fakturert, er levert, og alt som er levert, er fakturert. Ingenting å følge opp."
  "Invoice 2 chairs": "Fakturer 2 stoler"
  "Invoiced": "Fakturert"
  "Invoiced and delivered. Nothing left to do.": "Fakturert og levert. Ingenting gjenstår."
  "Invoiced in full, so the order is Completed.": "Fakturert i sin helhet, så ordren er Fullført."
  "Invoiced, waiting for {0} to be delivered": "Fakturert, {0} venter på å bli levert"
  "Nothing has happened yet. The chairs are reserved for this customer and the order is waiting for you.": "Ingenting har skjedd ennå. Stolene er reservert for denne kunden, og ordren venter på deg."
  "Nothing is waiting to be delivered, but {0} chairs have left without an invoice. Before, that showed as a puzzling {1} to deliver. Now it is a clear reminder to invoice.": "Ingenting venter på å bli levert, men {0} stoler har gått ut uten faktura. Før ble det vist som et forvirrende {1} til levering. Nå er det en tydelig påminnelse om å fakturere."
  "Nothing outstanding": "Ingenting utestående"
  "Now": "Nå"
  "Now: Status": "Nå: Status"
  "One sales order": "Én ordre"
  "Pending": "Ventende"
  "Qty to deliver": "Antall til levering"
  "Qty to invoice": "Antall til fakturering"
  "Start again": "Start på nytt"
  "The item's columns": "Varens kolonner"
  "The order has done its job. The chairs still to be billed are now in Qty to invoice for this customer.": "Ordren har gjort jobben sin. Stolene som gjenstår å fakturere, står nå i Antall til fakturering for denne kunden."
  "The order has done its job. The chairs still to be handed over are now in Qty to deliver for this customer. The old column said Delivered, which they were not.": "Ordren har gjort jobben sin. Stolene som gjenstår å overlevere, står nå i Antall til levering for denne kunden. I den gamle kolonnen sto det Leverte, og det var de ikke."
  "The order is for": "Ordren gjelder"
  "There is nothing to deliver, so the old column called this order Delivered the moment it was created. Now it stays Pending until you invoice it.": "Det er ingenting å levere, så den gamle kolonnen kalte denne ordren Leverte i det øyeblikket den ble opprettet. Nå står den som Ventende helt til du fakturerer den."
  "What has happened": "Hva som har skjedd"
  "no column": "ingen kolonne"
labels:
  "Qty to invoice": "Antall til fakturering"
  "Customers": "Kunder"
  "Inventory Items": "Lager"
  "Suppliers": "Leverandører"
  "Edit columns": "Rediger kolonner"
  "Qty to deliver": "Antall til levering"
  "Qty to receive": "Antall å motta"
  "Sales Orders": "Ordre"
  "Purchase Orders": "Innkjøpsordrer"
  "Delivery Status": "Leveringsstatus"
  "Pending": "Ventende"
  "Completed": "Fullført"
  "Cancelled": "Avlyst"
  "Delivered": "Leverte"
---
I virkeligheten flytter varene seg ofte før papirene gjør det. Du gir stoler til en kunde i dag og fakturerer i slutten av måneden. En leverandør setter av en pall, og fakturaen deres kommer en uke senere.

Manager har alltid registrert dette riktig. Det den ikke var god til, var å *vise* det. Denne versjonen retter på det.

## To nye kolonner for varer uten faktura

| Ny kolonne | Hvor du finner den | Hva den forteller deg |
|---|---|---|
| `Qty to invoice` | `Customers`, `Inventory Items` | Du har levert det. Du har ikke fakturert det ennå. |
| `Qty awaiting invoice` | `Suppliers`, `Inventory Items` | Du har mottatt det. Leverandøren har ikke fakturert deg ennå. |

Slå dem på med `Edit columns`. Klikk på et tall for å se hvilke kunder, leverandører og varer som ligger bak det, og klikk en gang til for å åpne selve dokumentene.

**Hvorfor dette er bedre:** Det er nettopp disse varene som blir glemt. Varer som gikk ut uten faktura, er penger du ikke har bedt om. Varer som kom inn uten faktura, er en regning som er på vei. Nå har hver av dem et tall du kan kaste et blikk på, og en liste du kan jobbe deg gjennom.

## Det du fortsatt skylder, er ikke lenger skjult

Til nå viste Manager ufakturerte leveranser ved å *trekke dem fra* `Qty to deliver`. Det kunne skjule hva du fortsatt skyldte noen andre.

::: example
Du har fakturert kunde A for 10 stoler og har ikke levert dem ennå. Du har levert 4 stoler til kunde B og har ikke fakturert dem ennå.

| Stolens kolonner | Før | Nå |
|---|---:|---:|
| `Qty to deliver` | 6 | 10 |
| `Qty to invoice` | ingen kolonne | 4 |

Du skylder kunde A 10 stoler. Det som skjedde med kunde B, endrer ikke på det.
:::

Prøv det selv. Fakturer og lever i hvilken som helst rekkefølge, og følg med på begge versjonene:

<div data-widget="uninvoiced-goods"></div>

Det samme gjelder for leverandører: `Qty to receive` viser nå alt du fortsatt venter på, og varer som kom tidlig, telles for seg i `Qty awaiting invoice`.

::: note
Hvis `Qty to deliver` eller `Qty to receive` gikk opp etter oppdateringen, er ingenting galt. Forskjellen har alltid vært der. Nå vises den i den nye kolonnen ved siden av, og trekkes ikke fra totalen.
:::

Lagerbeholdningen din, lagerverdien din og kontoene dine er ikke berørt. Det er bare måten disse antallene presenteres på, som er endret. Veiledningen om [antallene Manager holder rede på](https://guides.manager.io/inventory/quantities/) forklarer alle sammen.

## Ordrer får én tydelig Status

Under `Sales Orders` og `Purchase Orders` heter kolonnen `Delivery Status` nå ganske enkelt `Status`. Hvis du hadde den gamle kolonnen slått på, har den nye tatt plassen dens.

| Status | Hva det betyr |
|---|---|
| `Pending` | Ordren trenger deg fortsatt: Noe på den er verken fakturert eller levert |
| `Completed` | Ordren har gjort jobben sin |
| `Cancelled` | Du har avlyst den |

Den gir også bedre svar enn den gamle kolonnen gjorde:

- En ordre på tjenester, uten noe å levere, viste før `Delivered` fra det øyeblikket du opprettet den. Nå står den som `Pending` helt til du fakturerer den.
- En avlyst ordre viser nå `Cancelled`.

Se forskjellen selv:

<div data-widget="order-status"></div>

En ordre på varer får statusen `Completed` så snart hver vare på den er fakturert *eller* levert, avhengig av hva som kommer først. Det kan høres tidlig ut, men det er med vilje. En ordre er et løfte. Når du fakturerer eller leverer, er løftet blitt til noe virkelig, og Manager følger det videre for deg under kunden: i `Qty to deliver` hvis du fakturerte først, i `Qty to invoice` hvis du leverte først. Ingenting faller mellom to stoler.

::: action
Hvis du har lagret en avansert spørring som leter etter ordrer med den gamle statusen `Delivered`, bør du åpne den og sjekke at den fortsatt viser det du forventer.
:::

Mer i veiledningene: [tilbud og ordrer](https://guides.manager.io/sales/quotes-and-orders/) og [innkjøpsordrer](https://guides.manager.io/purchases/purchase-orders/).

## Ryddigere oversettelser på 62 språk

Manager oversettes av frivillige over hele verden. Gjennom årene hadde det samlet seg små skjønnhetsfeil: en etikett pakket inn i overflødige anførselstegn, ekstra mellomrom, noen få ord som hadde havnet i filen til feil språk.

Vi har gått gjennom alle de 62 språkene og ryddet opp i dette. Ingen formuleringer er endret. Der en etikett hadde havnet på feil språk, vises den på engelsk til en oversetter fyller den inn. Den nye etiketten `Qty awaiting invoice` er også på engelsk inntil videre.

Fra nå av sørger en automatisk kontroll for at slike skjønnhetsfeil ikke kommer med i en versjon igjen.
