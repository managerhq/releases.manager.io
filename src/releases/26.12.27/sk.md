---
title: "Nikdy nestraťte prehľad o tovare, ktorý sa pohol skôr než faktúra"
navTitle: "Nevyfakturovaný tovar a stav objednávok"
description: "Dva nové stĺpce ukazujú, čo ste dodali, ale ešte nevyfakturovali, a čo ste prijali, ale ešte vám to nebolo vyfakturované. Objednávky dostávajú jeden jasný stav. A preklady v 62 jazykoch sme upratali."
sourceHash: "c7ffec6f8009"
strings:
  "10 chairs (an inventory item)": "10 stoličiek (skladová položka)"
  "10 hours of consulting": "10 hodín poradenstva"
  "A cancelled order now says so. Before, it was shown like any other order.": "Zrušená objednávka to teraz o sebe aj povie. Predtým sa zobrazovala ako ktorákoľvek iná objednávka."
  "Before": "Predtým"
  "Before, the {0} delivered without an invoice were taken off the {1} you still owe, leaving {2}. Now you see both facts: {1} to deliver and {0} to invoice.": "Predtým sa množstvo dodané bez faktúry ({0}) odpočítalo od množstva, ktoré ešte dlhujete ({1}), a zostalo {2}. Teraz vidíte oba údaje: na doručenie {1} a na fakturáciu {0}."
  "Before: Delivery Status": "Predtým: Stav dodania"
  "Cancelled": "Zrušené"
  "Chairs, and two customers": "Stoličky a dvaja zákazníci"
  "Completed": "Dokončený"
  "Customer A": "Zákazník A"
  "Customer B": "Zákazník B"
  "Deliver 2 chairs": "Dodať 2 stoličky"
  "Delivered": "Dodané"
  "Delivered, waiting for {0} to be invoiced": "Dodané, na fakturáciu čaká: {0}"
  "Every customer has been invoiced first, so both versions agree: {0} chairs to deliver.": "Každému zákazníkovi ste najprv fakturovali, takže obe verzie sa zhodujú. Počet stoličiek na doručenie: {0}."
  "Everything invoiced has been delivered and everything delivered has been invoiced. Nothing to chase.": "Všetko vyfakturované je dodané a všetko dodané je vyfakturované. Netreba nič naháňať."
  "Invoice 2 chairs": "Fakturovať 2 stoličky"
  "Invoiced": "Vyfakturované"
  "Invoiced and delivered. Nothing left to do.": "Vyfakturované aj dodané. Nič ďalšie netreba urobiť."
  "Invoiced in full, so the order is Completed.": "Vyfakturované v plnej výške, takže objednávka má stav Dokončený."
  "Invoiced, waiting for {0} to be delivered": "Vyfakturované, na dodanie čaká: {0}"
  "Nothing has happened yet. The chairs are reserved for this customer and the order is waiting for you.": "Zatiaľ sa nič nestalo. Stoličky sú rezervované pre tohto zákazníka a objednávka čaká na vás."
  "Nothing is waiting to be delivered, but {0} chairs have left without an invoice. Before, that showed as a puzzling {1} to deliver. Now it is a clear reminder to invoice.": "Nič nečaká na dodanie, ale bez faktúry odišli stoličky v počte {0}. Predtým sa to zobrazovalo ako záhadných {1} na doručenie. Teraz je to jasná pripomienka, že treba fakturovať."
  "Nothing outstanding": "Nič nevybavené"
  "Now": "Teraz"
  "Now: Status": "Teraz: Stav"
  "One sales order": "Jedna predajná objednávka"
  "Pending": "Čakajúci"
  "Qty to deliver": "Množstvo na doručenie"
  "Qty to invoice": "Množstvo na fakturáciu"
  "Start again": "Začať odznova"
  "The item's columns": "Stĺpce položky"
  "The order has done its job. The chairs still to be billed are now in Qty to invoice for this customer.": "Objednávka splnila svoj účel. Stoličky, ktoré ešte treba vyfakturovať, sú teraz pri tomto zákazníkovi v stĺpci Množstvo na fakturáciu."
  "The order has done its job. The chairs still to be handed over are now in Qty to deliver for this customer. The old column said Delivered, which they were not.": "Objednávka splnila svoj účel. Stoličky, ktoré ešte treba odovzdať, sú teraz pri tomto zákazníkovi v stĺpci Množstvo na doručenie. Starý stĺpec uvádzal Dodané, hoci dodané neboli."
  "The order is for": "Objednávka je na"
  "There is nothing to deliver, so the old column called this order Delivered the moment it was created. Now it stays Pending until you invoice it.": "Nie je čo dodať, takže starý stĺpec označil túto objednávku ako Dodané hneď pri jej vytvorení. Teraz zostáva v stave Čakajúci, kým ju nevyfakturujete."
  "What has happened": "Čo sa stalo"
  "no column": "žiadny stĺpec"
labels:
  "Qty to invoice": "Množstvo na fakturáciu"
  "Customers": "Zákazníci"
  "Inventory Items": "Skladové Položky"
  "Suppliers": "Dodávatelia"
  "Edit columns": "Upraviť stĺpce"
  "Qty to deliver": "Množstvo na doručenie"
  "Qty to receive": "Množstvo na prijatie"
  "Sales Orders": "Predajné Objednávky"
  "Purchase Orders": "Nákupné Objednávky"
  "Delivery Status": "Stav dodania"
  "Status": "Stav"
  "Pending": "Čakajúci"
  "Completed": "Dokončený"
  "Cancelled": "Zrušené"
  "Delivered": "Dodané"
---
V skutočnom živote sa tovar často pohne skôr než papiere. Dnes odovzdáte zákazníkovi stoličky a faktúru vystavíte na konci mesiaca. Dodávateľ vyloží paletu a jeho faktúra príde o týždeň neskôr.

Manager to vždy zaznamenával správne. Čo mu nešlo dobre, bolo to *ukázať*. Toto vydanie to napráva.

## Dva nové stĺpce pre tovar bez faktúry

| Nový stĺpec | Kde ho nájdete | Čo vám hovorí |
|---|---|---|
| `Qty to invoice` | `Customers`, `Inventory Items` | Tovar ste dodali. Ešte ste ho nevyfakturovali. |
| `Qty awaiting invoice` | `Suppliers`, `Inventory Items` | Tovar ste prijali. Dodávateľ vám ho ešte nevyfakturoval. |

Zapnete ich cez `Edit columns`. Kliknite na ktorékoľvek číslo a uvidíte, ktorí zákazníci, dodávatelia a položky za ním stoja. Ďalším kliknutím otvoríte samotné doklady.

**Prečo je to lepšie:** presne na tento tovar sa zabúda. Zásoby, ktoré odišli bez faktúry, sú peniaze, o ktoré ste si ešte nepožiadali. Zásoby, ktoré prišli bez faktúry, sú účet, ktorý je už na ceste. Teraz má každé z toho svoje číslo, na ktoré stačí letmý pohľad, a zoznam, ktorý môžete postupne vybaviť.

## To, čo ešte dlhujete, už nie je skryté

Doteraz Manager ukazoval nevyfakturované dodávky tak, že ich *odpočítal* od stĺpca `Qty to deliver`. To mohlo zakryť, čo ešte dlhujete niekomu inému.

::: example
Zákazníkovi A ste vyfakturovali 10 stoličiek a ešte ste ich nedodali. Zákazníkovi B ste dodali 4 stoličky a ešte ste ich nevyfakturovali.

| Stĺpce stoličky | Predtým | Teraz |
|---|---:|---:|
| `Qty to deliver` | 6 | 10 |
| `Qty to invoice` | žiadny stĺpec | 4 |

Zákazníkovi A dlhujete 10 stoličiek. To, čo sa stalo so zákazníkom B, na tom nič nemení.
:::

Vyskúšajte si to sami. Fakturujte a dodávajte v ľubovoľnom poradí a sledujte obe verzie:

<div data-widget="uninvoiced-goods"></div>

To isté platí pre dodávateľov: stĺpec `Qty to receive` teraz ukazuje všetko, na čo ešte čakáte, a tovar, ktorý prišiel skôr, sa počíta osobitne v stĺpci `Qty awaiting invoice`.

::: note
Ak sa po aktualizácii hodnota v stĺpci `Qty to deliver` alebo `Qty to receive` zvýšila, nič nie je zle. Rozdiel tam bol vždy. Teraz sa zobrazuje v novom stĺpci hneď vedľa a neodpočítava sa od celkového množstva.
:::

Vaše množstvo na sklade, hodnota zásob ani vaše účty sa tým nemenia. Zmenil sa iba spôsob, akým sa tieto množstvá zobrazujú. Príručka o [množstvách, ktoré Manager sleduje](https://guides.manager.io/inventory/quantities/), vysvetľuje všetky.

## Objednávky dostávajú jeden jasný stav

Na kartách `Sales Orders` a `Purchase Orders` sa stĺpec `Delivery Status` teraz volá jednoducho `Status`. Ak ste mali starý stĺpec zapnutý, nový zaujal jeho miesto.

| Stav | Čo znamená |
|---|---|
| `Pending` | Objednávka vás ešte potrebuje: niečo na nej nebolo ani vyfakturované, ani dodané |
| `Completed` | Objednávka splnila svoj účel |
| `Cancelled` | Zrušili ste ju |

Dáva tiež lepšie odpovede než starý stĺpec:

- Objednávka služieb, pri ktorej nie je čo dodať, mala od chvíle vytvorenia stav `Delivered`. Teraz zostáva v stave `Pending`, kým ju nevyfakturujete.
- Zrušená objednávka má teraz stav `Cancelled`.

Pozrite si rozdiel na vlastné oči:

<div data-widget="order-status"></div>

Objednávka tovaru dostane stav `Completed`, len čo je každá položka na nej vyfakturovaná *alebo* dodaná, podľa toho, čo nastane skôr. Môže sa to zdať predčasné, ale je to zámer. Objednávka je sľub. Len čo fakturujete alebo dodáte, zo sľubu sa stalo niečo skutočné a Manager to ďalej sleduje za vás pri zákazníkovi: v stĺpci `Qty to deliver`, ak ste najprv fakturovali, a v stĺpci `Qty to invoice`, ak ste najprv dodali. Nič sa nestratí.

::: action
Ak máte uložený rozšírený dopyt, ktorý hľadá objednávky so starým stavom `Delivered`, otvorte ho a skontrolujte, či stále ukazuje to, čo očakávate.
:::

Viac v príručkách: [predajné ponuky a objednávky](https://guides.manager.io/sales/quotes-and-orders/) a [nákupné objednávky](https://guides.manager.io/purchases/purchase-orders/).

## Upratanejšie preklady v 62 jazykoch

Manager prekladajú dobrovoľníci z celého sveta. Za tie roky sa nazbierali drobné chybičky krásy: popis obalený zatúlanými úvodzovkami, medzery navyše, zopár slov, ktoré skončili v súbore nesprávneho jazyka.

Prešli sme všetkých 62 jazykov a tieto chybičky sme odstránili. Žiadna formulácia sa nezmenila. Tam, kde sa popis ocitol v nesprávnom jazyku, zobrazuje sa po anglicky, kým ho prekladateľ nedoplní. Nový popis `Qty awaiting invoice` je zatiaľ tiež po anglicky.

Odteraz automatická kontrola bráni tomu, aby sa takéto chybičky znova dostali do vydania.
