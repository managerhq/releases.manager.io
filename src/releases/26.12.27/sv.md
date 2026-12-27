---
title: "Tappa aldrig bort varor som flyttades före fakturan"
navTitle: "Ofakturerade varor och orderstatus"
description: "Två nya kolumner visar vad du har levererat men ännu inte fakturerat, och vad du har tagit emot men ännu inte blivit fakturerad för. Order får en enda tydlig Status. Och översättningarna på 62 språk har städats upp."
sourceHash: "c7ffec6f8009"
strings:
  "10 chairs (an inventory item)": "10 stolar (en lagerartikel)"
  "10 hours of consulting": "10 timmars konsultation"
  "A cancelled order now says so. Before, it was shown like any other order.": "En avbruten order visar nu att den är det. Förut visades den som vilken order som helst."
  "Before": "Förut"
  "Before, the {0} delivered without an invoice were taken off the {1} you still owe, leaving {2}. Now you see both facts: {1} to deliver and {0} to invoice.": "Förut drogs de {0} som hade levererats utan faktura av från de {1} som du fortfarande är skyldig, så att {2} blev kvar. Nu ser du båda sakerna: {1} att leverera och {0} att fakturera."
  "Before: Delivery Status": "Förut: Leveransstatus"
  "Cancelled": "Avbruten"
  "Chairs, and two customers": "Stolar, och två kunder"
  "Completed": "Slutförd"
  "Customer A": "Kund A"
  "Customer B": "Kund B"
  "Deliver 2 chairs": "Leverera 2 stolar"
  "Delivered": "Levererat"
  "Delivered, waiting for {0} to be invoiced": "Levererat, {0} väntar på att faktureras"
  "Every customer has been invoiced first, so both versions agree: {0} chairs to deliver.": "Alla kunder har fakturerats först, så båda versionerna är överens: {0} stolar att leverera."
  "Everything invoiced has been delivered and everything delivered has been invoiced. Nothing to chase.": "Allt som har fakturerats är levererat och allt som har levererats är fakturerat. Inget att jaga."
  "Invoice 2 chairs": "Fakturera 2 stolar"
  "Invoiced": "Fakturerad"
  "Invoiced and delivered. Nothing left to do.": "Fakturerad och levererad. Inget kvar att göra."
  "Invoiced in full, so the order is Completed.": "Fakturerad i sin helhet, så ordern är Slutförd."
  "Invoiced, waiting for {0} to be delivered": "Fakturerat, {0} väntar på att levereras"
  "Nothing has happened yet. The chairs are reserved for this customer and the order is waiting for you.": "Ingenting har hänt än. Stolarna är reserverade för den här kunden och ordern väntar på dig."
  "Nothing is waiting to be delivered, but {0} chairs have left without an invoice. Before, that showed as a puzzling {1} to deliver. Now it is a clear reminder to invoice.": "Ingenting väntar på att levereras, men {0} stolar har lämnat lagret utan faktura. Förut visades det som ett förbryllande {1} att leverera. Nu är det en tydlig påminnelse om att fakturera."
  "Nothing outstanding": "Inget utestående"
  "Now": "Nu"
  "Now: Status": "Nu: Status"
  "One sales order": "En kundorder"
  "Pending": "Pågående"
  "Qty to deliver": "Mängd att leverera"
  "Qty to invoice": "Mängd att fakturera"
  "Start again": "Börja om"
  "The item's columns": "Artikelns kolumner"
  "The order has done its job. The chairs still to be billed are now in Qty to invoice for this customer.": "Ordern har gjort sitt jobb. Stolarna som återstår att fakturera finns nu i Mängd att fakturera för den här kunden."
  "The order has done its job. The chairs still to be handed over are now in Qty to deliver for this customer. The old column said Delivered, which they were not.": "Ordern har gjort sitt jobb. Stolarna som återstår att lämna över finns nu i Mängd att leverera för den här kunden. Den gamla kolumnen sa Levererat, och det var de inte."
  "The order is for": "Ordern gäller"
  "There is nothing to deliver, so the old column called this order Delivered the moment it was created. Now it stays Pending until you invoice it.": "Det finns inget att leverera, så den gamla kolumnen kallade den här ordern Levererat i samma stund som den skapades. Nu förblir den Pågående tills du fakturerar den."
  "What has happened": "Vad som har hänt"
  "no column": "ingen kolumn"
labels:
  "Qty to invoice": "Mängd att fakturera"
  "Customers": "Kunder"
  "Inventory Items": "Lagerartiklar"
  "Suppliers": "Leverantörer"
  "Edit columns": "Redigera kolumner"
  "Qty to deliver": "Mängd att leverera"
  "Qty to receive": "Mängd att ta emot"
  "Sales Orders": "Kundorder"
  "Purchase Orders": "Inköpsorder"
  "Delivery Status": "Leveransstatus"
  "Pending": "Pågående"
  "Completed": "Slutförd"
  "Cancelled": "Avbruten"
  "Delivered": "Levererat"
---
I verkligheten flyttas varor ofta innan pappersarbetet hinner med. Du lämnar över stolar till en kund i dag och fakturerar i slutet av månaden. En leverantör ställer av en pall och fakturan kommer en vecka senare.

Manager har alltid bokfört det här rätt. Det som inte fungerade så bra var att *visa* det. Den här versionen rättar till det.

## Två nya kolumner för varor utan faktura

| Ny kolumn | Var du hittar den | Vad den säger |
|---|---|---|
| `Qty to invoice` | `Customers`, `Inventory Items` | Du har levererat det. Du har inte fakturerat det än. |
| `Qty awaiting invoice` | `Suppliers`, `Inventory Items` | Du har tagit emot det. Leverantören har inte fakturerat dig än. |

Slå på dem med `Edit columns`. Klicka på en siffra för att se vilka kunder, leverantörer och artiklar som ligger bakom den, och klicka igen för att öppna själva dokumenten.

**Varför det är bättre:** det är just de här varorna som glöms bort. Varor som har lämnat lagret utan faktura är pengar du inte har bett om. Varor som har kommit in utan faktura är en räkning på väg. Nu har båda en siffra som du ser med en blick, och en lista som du kan beta av.

## Det du fortfarande är skyldig döljs inte längre

Hittills visade Manager ofakturerade leveranser genom att *dra av* dem från `Qty to deliver`. Det kunde dölja vad du fortfarande var skyldig någon annan.

::: example
Du har fakturerat kund A för 10 stolar och har inte levererat dem än. Du har levererat 4 stolar till kund B och har inte fakturerat dem än.

| Stolens kolumner | Förut | Nu |
|---|---:|---:|
| `Qty to deliver` | 6 | 10 |
| `Qty to invoice` | ingen kolumn | 4 |

Du är skyldig kund A 10 stolar. Det som hände med kund B ändrar inte på det.
:::

Prova själv. Fakturera och leverera i valfri ordning och följ båda versionerna:

<div data-widget="uninvoiced-goods"></div>

Detsamma gäller leverantörer: `Qty to receive` visar nu allt du fortfarande väntar på, och varor som kom tidigt räknas separat i `Qty awaiting invoice`.

::: note
Om `Qty to deliver` eller `Qty to receive` har ökat efter uppdateringen är ingenting fel. Skillnaden fanns där hela tiden. Nu visas den i den nya kolumnen bredvid och dras inte av från summan.
:::

Ditt lagersaldo, ditt lagervärde och dina konton påverkas inte. Det är bara sättet att visa de här mängderna som har ändrats. Guiden om [mängderna som Manager håller reda på](https://guides.manager.io/inventory/quantities/) förklarar dem alla.

## Order får en enda tydlig Status

Under `Sales Orders` och `Purchase Orders` heter kolumnen `Delivery Status` nu helt enkelt `Status`. Om du hade den gamla kolumnen påslagen har den nya tagit dess plats.

| Status | Vad det betyder |
|---|---|
| `Pending` | Ordern behöver dig fortfarande: något på den har varken fakturerats eller levererats |
| `Completed` | Ordern har gjort sitt jobb |
| `Cancelled` | Du har avbrutit den |

Den ger också bättre svar än den gamla kolumnen gjorde:

- En order på tjänster, utan något att leverera, visade tidigare `Delivered` från den stund du skapade den. Nu står den kvar som `Pending` tills du fakturerar den.
- En avbruten order visar nu `Cancelled`.

Se skillnaden själv:

<div data-widget="order-status"></div>

En order på varor blir `Completed` så snart varje artikel på den är fakturerad *eller* levererad, vilket som än kommer först. Det kan låta tidigt, men det är avsiktligt. En order är ett löfte. När du fakturerar eller levererar har löftet blivit något verkligt, och Manager fortsätter att följa det åt dig under kunden: i `Qty to deliver` om du fakturerade först, i `Qty to invoice` om du levererade först. Ingenting faller mellan stolarna.

::: action
Om du har sparat en avancerad fråga som letar efter order med den gamla statusen `Delivered`, öppna den och kontrollera att den fortfarande visar det du förväntar dig.
:::

Mer i guiderna: [offerter och kundorder](https://guides.manager.io/sales/quotes-and-orders/) och [inköpsorder](https://guides.manager.io/purchases/purchase-orders/).

## Prydligare översättningar på 62 språk

Manager översätts av frivilliga runt om i världen. Med åren hade små skönhetsfel samlats på hög: en etikett omgiven av överflödiga citattecken, extra mellanslag, några ord som hade hamnat i fel språks fil.

Vi gick igenom alla 62 språk och städade upp. Inga formuleringar ändrades. Där en etikett hade hamnat i fel språk visas den på engelska tills en översättare fyller i den. Den nya etiketten `Qty awaiting invoice` är också på engelska tills vidare.

Från och med nu hindrar en automatisk kontroll att sådana skönhetsfel kommer med i en version igen.
