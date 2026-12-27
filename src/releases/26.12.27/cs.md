---
title: "Už nikdy neztratíte přehled o zboží, které se dalo do pohybu dřív než faktura"
navTitle: "Nevyfakturované zboží a stav objednávek"
description: "Dva nové sloupce ukazují, co jste dodali, ale ještě nevyfakturovali, a co jste přijali, ale ještě vám nebylo vyfakturováno. Objednávky dostávají jeden jasný stav. A překlady do 62 jazyků prošly úklidem."
sourceHash: "c7ffec6f8009"
strings:
  "10 chairs (an inventory item)": "10 židlí (skladová položka)"
  "10 hours of consulting": "10 hodin poradenství"
  "A cancelled order now says so. Before, it was shown like any other order.": "Zrušená objednávka to teď o sobě říká. Dříve se zobrazovala jako každá jiná objednávka."
  "Before": "Dříve"
  "Before, the {0} delivered without an invoice were taken off the {1} you still owe, leaving {2}. Now you see both facts: {1} to deliver and {0} to invoice.": "Dříve se množství dodané bez faktury ({0}) odečetlo od množství, které ještě dlužíte ({1}), a zbylo {2}. Teď vidíte oba údaje: {1} k dodání a {0} k fakturaci."
  "Before: Delivery Status": "Dříve: Stav dodání"
  "Cancelled": "Zrušeno"
  "Chairs, and two customers": "Židle a dva zákazníci"
  "Completed": "Dokončeno"
  "Customer A": "Zákazník A"
  "Customer B": "Zákazník B"
  "Deliver 2 chairs": "Dodat 2 židle"
  "Delivered": "Dodáno"
  "Delivered, waiting for {0} to be invoiced": "Dodáno, čeká na fakturaci: {0}"
  "Every customer has been invoiced first, so both versions agree: {0} chairs to deliver.": "Každému zákazníkovi bylo nejdřív fakturováno, takže se obě verze shodují: počet židlí k dodání: {0}."
  "Everything invoiced has been delivered and everything delivered has been invoiced. Nothing to chase.": "Vše, co bylo vyfakturováno, bylo dodáno, a vše, co bylo dodáno, bylo vyfakturováno. Není co dohánět."
  "Invoice 2 chairs": "Fakturovat 2 židle"
  "Invoiced": "Fakturováno"
  "Invoiced and delivered. Nothing left to do.": "Vyfakturováno a dodáno. Nic dalšího není třeba."
  "Invoiced in full, so the order is Completed.": "Vyfakturováno v plné výši, takže objednávka má stav „Dokončeno“."
  "Invoiced, waiting for {0} to be delivered": "Fakturováno, čeká na dodání: {0}"
  "Nothing has happened yet. The chairs are reserved for this customer and the order is waiting for you.": "Zatím se nic nestalo. Židle jsou pro tohoto zákazníka rezervované a objednávka čeká na vás."
  "Nothing is waiting to be delivered, but {0} chairs have left without an invoice. Before, that showed as a puzzling {1} to deliver. Now it is a clear reminder to invoice.": "Nic nečeká na dodání, ale bez faktury odešly židle v počtu {0}. Dříve se to zobrazovalo jako matoucí hodnota {1} k dodání. Teď je to jasná připomínka, že je třeba fakturovat."
  "Nothing outstanding": "Nic nevyřízeného"
  "Now": "Nyní"
  "Now: Status": "Nyní: Stav"
  "One sales order": "Jedna prodejní objednávka"
  "Pending": "Čekající"
  "Qty to deliver": "Množství k dodání"
  "Qty to invoice": "Množství k fakturaci"
  "Start again": "Začít znovu"
  "The item's columns": "Sloupce položky"
  "The order has done its job. The chairs still to be billed are now in Qty to invoice for this customer.": "Objednávka splnila svůj účel. Židle, které je ještě třeba vyúčtovat, jsou teď u tohoto zákazníka ve sloupci „Množství k fakturaci“."
  "The order has done its job. The chairs still to be handed over are now in Qty to deliver for this customer. The old column said Delivered, which they were not.": "Objednávka splnila svůj účel. Židle, které je ještě třeba předat, jsou teď u tohoto zákazníka ve sloupci „Množství k dodání“. Starý sloupec uváděl „Dodáno“, i když dodané nebyly."
  "The order is for": "Objednávka je na"
  "There is nothing to deliver, so the old column called this order Delivered the moment it was created. Now it stays Pending until you invoice it.": "Není co dodávat, takže starý sloupec označil tuto objednávku jako „Dodáno“ hned při jejím vytvoření. Teď zůstává ve stavu „Čekající“, dokud ji nevyfakturujete."
  "What has happened": "Co se stalo"
  "no column": "žádný sloupec"
labels:
  "Qty to invoice": "Množství k fakturaci"
  "Customers": "Zákazníci"
  "Inventory Items": "Skladové Položky"
  "Suppliers": "Dodavatelé"
  "Edit columns": "Upravit sloupce"
  "Qty to deliver": "Množství k dodání"
  "Qty to receive": "Množství k přijetí"
  "Sales Orders": "Prodejní objednávky"
  "Purchase Orders": "Nákupní objednávky"
  "Delivery Status": "Stav dodání"
  "Status": "Stav"
  "Pending": "Čekající"
  "Completed": "Dokončeno"
  "Cancelled": "Zrušeno"
  "Delivered": "Dodáno"
---
Ve skutečném životě se zboží často dá do pohybu dřív než papíry. Dnes předáte zákazníkovi židle a fakturu vystavíte na konci měsíce. Dodavatel složí paletu a jeho faktura dorazí o týden později.

Manager to vždy zaznamenával správně. Co mu moc nešlo, bylo to *ukázat*. Toto vydání to napravuje.

## Dva nové sloupce pro zboží bez faktury

| Nový sloupec | Kde ho najdete | Co vám říká |
|---|---|---|
| `Qty to invoice` | `Customers`, `Inventory Items` | Dodali jste to. Ještě jste to nevyfakturovali. |
| `Qty awaiting invoice` | `Suppliers`, `Inventory Items` | Přijali jste to. Dodavatel vám to ještě nevyfakturoval. |

Zapnete je pomocí volby `Edit columns`. Kliknutím na kterékoli číslo zjistíte, kteří zákazníci, dodavatelé a položky za ním stojí, a dalším kliknutím otevřete samotné doklady.

**Proč je to lepší:** právě na tohle zboží se zapomíná. Zásoby, které odešly bez faktury, jsou peníze, o které jste si neřekli. Zásoby, které dorazily bez faktury, jsou účet, který je na cestě. Teď má každá z těchto věcí své číslo, které vidíte na první pohled, a seznam, který můžete postupně projít.

## To, co ještě dlužíte, už není skryté

Až dosud Manager zobrazoval nevyfakturované dodávky tak, že je *odečítal* od sloupce `Qty to deliver`. Tím se mohlo skrýt, co ještě dlužíte někomu jinému.

::: example
Zákazníkovi A jste vyfakturovali 10 židlí a ještě jste je nedodali. Zákazníkovi B jste dodali 4 židle a ještě jste je nevyfakturovali.

| Sloupce u židle | Dříve | Nyní |
|---|---:|---:|
| `Qty to deliver` | 6 | 10 |
| `Qty to invoice` | žádný sloupec | 4 |

Zákazníkovi A dlužíte 10 židlí. To, co se stalo se zákazníkem B, na tom nic nemění.
:::

Vyzkoušejte si to sami. Fakturujte a dodávejte v libovolném pořadí a sledujte obě verze:

<div data-widget="uninvoiced-goods"></div>

Totéž platí u dodavatelů: sloupec `Qty to receive` teď ukazuje vše, na co ještě čekáte, a zboží, které dorazilo dřív, se počítá zvlášť ve sloupci `Qty awaiting invoice`.

::: note
Pokud se po aktualizaci hodnota ve sloupci `Qty to deliver` nebo `Qty to receive` zvýšila, nic není špatně. Ten rozdíl tam byl vždy. Teď je zobrazen v novém sloupci hned vedle a neodečítá se od součtu.
:::

Vašeho množství na skladě, hodnoty vašich zásob ani vašich účtů se to netýká. Změnil se jen způsob, jakým se tato množství zobrazují. Průvodce [množstvími, která Manager sleduje](https://guides.manager.io/inventory/quantities/), vysvětluje všechna.

## Objednávky dostávají jeden jasný stav

Na kartách `Sales Orders` a `Purchase Orders` se sloupec `Delivery Status` teď jmenuje jednoduše `Status`. Pokud jste měli starý sloupec zapnutý, nový zaujal jeho místo.

| Stav | Co znamená |
|---|---|
| `Pending` | Objednávka vás ještě potřebuje: něco na ní nebylo ani vyfakturováno, ani dodáno |
| `Completed` | Objednávka splnila svůj účel |
| `Cancelled` | Zrušili jste ji |

Dává také lepší odpovědi než starý sloupec:

- Objednávka služeb, u které není co dodávat, dříve ukazovala `Delivered` od okamžiku, kdy jste ji vytvořili. Teď zůstává ve stavu `Pending`, dokud ji nevyfakturujete.
- Zrušená objednávka teď ukazuje `Cancelled`.

Přesvědčte se o rozdílu sami:

<div data-widget="order-status"></div>

Objednávka zboží má stav `Completed`, jakmile je každá položka na ní vyfakturována *nebo* dodána, podle toho, co nastane dřív. Může to znít předčasně, ale je to záměr. Objednávka je slib. Jakmile fakturujete nebo dodáte, stalo se ze slibu něco skutečného a Manager ho za vás sleduje dál u zákazníka: ve sloupci `Qty to deliver`, pokud jste nejdřív fakturovali, a ve sloupci `Qty to invoice`, pokud jste nejdřív dodali. Nic nezapadne.

::: action
Pokud jste si uložili rozšířený dotaz, který hledá objednávky se starým stavem `Delivered`, otevřete ho a zkontrolujte, že stále ukazuje to, co čekáte.
:::

Více v průvodcích: [prodejní nabídky a objednávky](https://guides.manager.io/sales/quotes-and-orders/) a [nákupní objednávky](https://guides.manager.io/purchases/purchase-orders/).

## Uklizenější překlady v 62 jazycích

Manager překládají dobrovolníci z celého světa. Za ta léta se nahromadily drobné vady na kráse: popisek obalený zatoulanými uvozovkami, mezery navíc, pár slov, která skončila v souboru jiného jazyka.

Prošli jsme všech 62 jazyků a vyčistili je. Žádná formulace se nezměnila. Tam, kde popisek skončil ve špatném jazyce, se zobrazuje anglicky, dokud ho překladatel nedoplní. Nový popisek `Qty awaiting invoice` je zatím také anglicky.

Od teď automatická kontrola hlídá, aby se podobné vady do žádného vydání znovu nedostaly.
