---
title: "Nikada ne gubite iz vida robu koja je krenula prije fakture"
navTitle: "Nefakturisana roba i stanje narudžbe"
description: "Dvije nove kolone pokazuju šta ste isporučili, a još niste fakturisali, i šta ste primili, a još vam nije fakturisano. Narudžbe dobijaju jedno jasno stanje. A prijevodi na 62 jezika su dotjerani."
sourceHash: "c7ffec6f8009"
strings:
  "10 chairs (an inventory item)": "10 stolica (artikal zalihe)"
  "10 hours of consulting": "10 sati savjetovanja"
  "A cancelled order now says so. Before, it was shown like any other order.": "Otkazana narudžba sada to i pokazuje. Prije je bila prikazana kao i svaka druga narudžba."
  "Before": "Prije"
  "Before, the {0} delivered without an invoice were taken off the {1} you still owe, leaving {2}. Now you see both facts: {1} to deliver and {0} to invoice.": "Prije se količina isporučena bez fakture ({0}) oduzimala od količine koju još dugujete ({1}), pa je ostajalo {2}. Sada vidite obje činjenice: {1} za dostavu i {0} za fakturisanje."
  "Before: Delivery Status": "Prije: Status isporuke"
  "Cancelled": "Otkazano"
  "Chairs, and two customers": "Stolice i dva kupca"
  "Completed": "Dovršeno"
  "Customer A": "Kupac A"
  "Customer B": "Kupac B"
  "Deliver 2 chairs": "Isporuči 2 stolice"
  "Delivered": "Isporučeno"
  "Delivered, waiting for {0} to be invoiced": "Isporučeno, čeka se fakturisanje: {0}"
  "Every customer has been invoiced first, so both versions agree: {0} chairs to deliver.": "Svakom kupcu je prvo fakturisano, pa se obje verzije slažu: stolica za dostavu: {0}."
  "Everything invoiced has been delivered and everything delivered has been invoiced. Nothing to chase.": "Sve što je fakturisano je i isporučeno, a sve što je isporučeno je i fakturisano. Nema se šta juriti."
  "Invoice 2 chairs": "Fakturiši 2 stolice"
  "Invoiced": "Fakturisano"
  "Invoiced and delivered. Nothing left to do.": "Fakturisano i isporučeno. Nema više šta da se radi."
  "Invoiced in full, so the order is Completed.": "Fakturisano u cijelosti, pa je stanje narudžbe „Dovršeno“."
  "Invoiced, waiting for {0} to be delivered": "Fakturisano, čeka se isporuka: {0}"
  "Nothing has happened yet. The chairs are reserved for this customer and the order is waiting for you.": "Još se ništa nije desilo. Stolice su rezervisane za ovog kupca, a narudžba čeka na vas."
  "Nothing is waiting to be delivered, but {0} chairs have left without an invoice. Before, that showed as a puzzling {1} to deliver. Now it is a clear reminder to invoice.": "Ništa ne čeka na isporuku, ali je bez fakture otišlo stolica: {0}. Prije se to prikazivalo kao zbunjujuća vrijednost {1} za dostavu. Sada je to jasan podsjetnik da treba fakturisati."
  "Nothing outstanding": "Ništa nije otvoreno"
  "Now": "Sada"
  "Now: Status": "Sada: Stanje"
  "One sales order": "Jedna narudžbenica kupca"
  "Pending": "Na čekanju"
  "Qty to deliver": "Količina za dostavu"
  "Qty to invoice": "Količina za fakturisanje"
  "Start again": "Kreni ispočetka"
  "The item's columns": "Kolone artikla"
  "The order has done its job. The chairs still to be billed are now in Qty to invoice for this customer.": "Narudžba je obavila svoj posao. Stolice koje još treba naplatiti sada su kod ovog kupca u koloni „Količina za fakturisanje“."
  "The order has done its job. The chairs still to be handed over are now in Qty to deliver for this customer. The old column said Delivered, which they were not.": "Narudžba je obavila svoj posao. Stolice koje još treba predati sada su kod ovog kupca u koloni „Količina za dostavu“. Stara kolona je pokazivala „Isporučeno“, a nisu bile isporučene."
  "The order is for": "Narudžba je za"
  "There is nothing to deliver, so the old column called this order Delivered the moment it was created. Now it stays Pending until you invoice it.": "Nema ničega za isporuku, pa je stara kolona ovu narudžbu označila kao „Isporučeno“ čim je kreirana. Sada ostaje „Na čekanju“ dok je ne fakturišete."
  "What has happened": "Šta se desilo"
  "no column": "nema kolone"
labels:
  "Qty to invoice": "Količina za fakturisanje"
  "Customers": "Kupci"
  "Inventory Items": "Artikli na zalihi"
  "Suppliers": "Dobavljači"
  "Edit columns": "Uredi kolone"
  "Qty to deliver": "Količina za dostavu"
  "Qty to receive": "Količina za primanje"
  "Sales Orders": "Narudžbenice"
  "Purchase Orders": "Narudžbenice"
  "Delivery Status": "Status isporuke"
  "Status": "Stanje"
  "Pending": "Na čekanju"
  "Completed": "Dovršeno"
  "Cancelled": "Otkazano"
  "Delivered": "Isporučeno"
---
U stvarnom životu roba se često kreće prije papira. Danas kupcu predate stolice, a fakturu izdate na kraju mjeseca. Dobavljač istovari paletu, a njegova faktura stigne sedmicu kasnije.

Manager je to oduvijek ispravno bilježio. Ono što nije radio dobro jeste da to *pokaže*. Ovo izdanje to ispravlja.

## Dvije nove kolone za robu bez fakture

| Nova kolona | Gdje je naći | Šta vam govori |
|---|---|---|
| `Qty to invoice` | `Customers`, `Inventory Items` | Isporučili ste. Još niste fakturisali. |
| `Qty awaiting invoice` | `Suppliers`, `Inventory Items` | Primili ste. Dobavljač vam još nije fakturisao. |

Uključite ih pomoću opcije `Edit columns`. Kliknite na bilo koji broj da vidite koji kupci, dobavljači i artikli stoje iza njega, pa kliknite ponovo da otvorite same dokumente.

**Zašto je ovo bolje:** upravo se ova roba zaboravlja. Zaliha koja je otišla bez fakture jeste novac koji niste zatražili. Zaliha koja je stigla bez fakture jeste račun koji je na putu. Sada svaka od njih ima broj koji možete vidjeti jednim pogledom i spisak koji možete redom riješiti.

## Ono što još dugujete više nije skriveno

Do sada je Manager nefakturisane isporuke prikazivao tako što ih je *oduzimao* od kolone `Qty to deliver`. To je moglo sakriti ono što još dugujete nekom drugom.

::: example
Kupcu A ste fakturisali 10 stolica i još ih niste isporučili. Kupcu B ste isporučili 4 stolice i još ih niste fakturisali.

| Kolone stolice | Prije | Sada |
|---|---:|---:|
| `Qty to deliver` | 6 | 10 |
| `Qty to invoice` | nema kolone | 4 |

Kupcu A dugujete 10 stolica. Ono što se desilo s kupcem B to ne mijenja.
:::

Isprobajte sami. Fakturišite i isporučujte bilo kojim redom i pratite obje verzije:

<div data-widget="uninvoiced-goods"></div>

Isto vrijedi i za dobavljače: kolona `Qty to receive` sada prikazuje sve što još čekate, a roba koja je stigla ranije broji se zasebno u koloni `Qty awaiting invoice`.

::: note
Ako se vrijednost u koloni `Qty to deliver` ili `Qty to receive` povećala nakon ažuriranja, ništa nije pogrešno. Razlika je oduvijek postojala. Sada je prikazana u novoj koloni pored, a ne oduzeta od ukupnog iznosa.
:::

Vaše zalihe na stanju, vrijednost vaših zaliha i vaša konta ostaju netaknuti. Promijenio se samo način na koji se ove količine prikazuju. Vodič za [količine koje Manager prati](https://guides.manager.io/inventory/quantities/) objašnjava ih sve.

## Narudžbe dobijaju jedno jasno stanje

Na karticama prodajnih i nabavnih narudžbenica (`Sales Orders` i `Purchase Orders`) kolona `Delivery Status` sada se zove jednostavno `Status`. Ako vam je stara kolona bila uključena, nova je zauzela njeno mjesto.

| Stanje | Šta znači |
|---|---|
| `Pending` | Narudžba još čeka na vas: nešto na njoj nije ni fakturisano ni isporučeno |
| `Completed` | Narudžba je obavila svoj posao |
| `Cancelled` | Otkazali ste je |

Daje i bolje odgovore nego stara kolona:

- Narudžba za usluge, kod koje nema ničega za isporuku, ranije je prikazivala `Delivered` od trenutka kada ste je kreirali. Sada ostaje `Pending` dok je ne fakturišete.
- Otkazana narudžba sada pokazuje `Cancelled`.

Uvjerite se sami u razliku:

<div data-widget="order-status"></div>

Narudžba za robu dobija stanje `Completed` čim je svaka stavka na njoj fakturisana *ili* isporučena, šta god bude prvo. To može zvučati prerano, ali je namjerno. Narudžba je obećanje. Kada fakturišete ili isporučite, obećanje je postalo nešto stvarno, a Manager ga za vas nastavlja pratiti kod kupca: u koloni `Qty to deliver` ako ste prvo fakturisali, u koloni `Qty to invoice` ako ste prvo isporučili. Ništa se ne može zagubiti.

::: action
Ako ste sačuvali napredni upit koji traži narudžbe sa starim stanjem `Delivered`, otvorite ga i provjerite prikazuje li i dalje ono što očekujete.
:::

Više u vodičima: [prodajne ponude i narudžbe](https://guides.manager.io/sales/quotes-and-orders/) i [narudžbenice dobavljačima](https://guides.manager.io/purchases/purchase-orders/).

## Uredniji prijevodi na 62 jezika

Manager prevode volonteri širom svijeta. Tokom godina nakupile su se sitne nepravilnosti: natpis uokviren zalutalim navodnicima, suvišni razmaci, nekoliko riječi koje su završile u datoteci pogrešnog jezika.

Prošli smo kroz sva 62 jezika i to počistili. Nijedna formulacija nije promijenjena. Tamo gdje je natpis završio u pogrešnom jeziku, prikazuje se na engleskom dok ga prevodilac ne popuni. Novi natpis `Qty awaiting invoice` također je zasad na engleskom.

Od sada automatska provjera sprečava da ovakve nepravilnosti ponovo dospiju u neko izdanje.
