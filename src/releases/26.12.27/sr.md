---
title: "Nikada ne gubite iz vida robu koja je krenula pre fakture"
navTitle: "Nefakturisana roba i status"
description: "Dve nove kolone pokazuju šta ste isporučili, a još niste fakturisali, i šta ste primili, a još vam nije fakturisano. Predračuni i narudžbenice dobijaju jedan jasan Status. A prevodi na 62 jezika su dovedeni u red."
sourceHash: "c7ffec6f8009"
strings:
  "10 chairs (an inventory item)": "10 stolica (stavka zaliha)"
  "10 hours of consulting": "10 sati konsultacija"
  "A cancelled order now says so. Before, it was shown like any other order.": "Otkazan predračun sada to i pokazuje. Ranije je bio prikazan kao i svaki drugi predračun."
  "Before": "Ranije"
  "Before, the {0} delivered without an invoice were taken off the {1} you still owe, leaving {2}. Now you see both facts: {1} to deliver and {0} to invoice.": "Ranije se količina isporučena bez fakture ({0}) oduzimala od količine koju još dugujete ({1}), pa je ostajalo {2}. Sada vidite obe činjenice: {1} za isporuku i {0} za fakturisanje."
  "Before: Delivery Status": "Ranije: Status isporuke"
  "Cancelled": "Otkazano"
  "Chairs, and two customers": "Stolice i dva kupca"
  "Completed": "Završeno"
  "Customer A": "Kupac A"
  "Customer B": "Kupac B"
  "Deliver 2 chairs": "Isporuči 2 stolice"
  "Delivered": "Isporučeno"
  "Delivered, waiting for {0} to be invoiced": "Isporučeno, čeka se fakturisanje: {0}"
  "Every customer has been invoiced first, so both versions agree: {0} chairs to deliver.": "Svakom kupcu je prvo fakturisano, pa se obe verzije slažu. Stolica za isporuku: {0}."
  "Everything invoiced has been delivered and everything delivered has been invoiced. Nothing to chase.": "Sve što je fakturisano je isporučeno i sve što je isporučeno je fakturisano. Nema šta da se juri."
  "Invoice 2 chairs": "Fakturiši 2 stolice"
  "Invoiced": "Fakturisano"
  "Invoiced and delivered. Nothing left to do.": "Fakturisano i isporučeno. Nema više šta da se radi."
  "Invoiced in full, so the order is Completed.": "Fakturisano u celosti, pa predračun ima status Završeno."
  "Invoiced, waiting for {0} to be delivered": "Fakturisano, čeka se isporuka: {0}"
  "Nothing has happened yet. The chairs are reserved for this customer and the order is waiting for you.": "Još se ništa nije desilo. Stolice su rezervisane za ovog kupca i predračun čeka na vas."
  "Nothing is waiting to be delivered, but {0} chairs have left without an invoice. Before, that showed as a puzzling {1} to deliver. Now it is a clear reminder to invoice.": "Ništa ne čeka na isporuku, ali su neke stolice otišle bez fakture (komada: {0}). Ranije se to prikazivalo kao zbunjujućih {1} za isporuku. Sada je to jasan podsetnik da fakturišete."
  "Nothing outstanding": "Ništa otvoreno"
  "Now": "Sada"
  "Now: Status": "Sada: Status"
  "One sales order": "Jedan predračun"
  "Pending": "Na čekanju"
  "Qty to deliver": "Količina za isporuku"
  "Qty to invoice": "Količina za Fakturisanje"
  "Start again": "Kreni ispočetka"
  "The item's columns": "Kolone stavke"
  "The order has done its job. The chairs still to be billed are now in Qty to invoice for this customer.": "Predračun je obavio svoj posao. Stolice koje još treba fakturisati sada su u koloni Količina za Fakturisanje kod ovog kupca."
  "The order has done its job. The chairs still to be handed over are now in Qty to deliver for this customer. The old column said Delivered, which they were not.": "Predračun je obavio svoj posao. Stolice koje još treba predati sada su u koloni Količina za isporuku kod ovog kupca. Stara kolona je govorila Isporučeno, a nisu bile isporučene."
  "The order is for": "Predračun je za"
  "There is nothing to deliver, so the old column called this order Delivered the moment it was created. Now it stays Pending until you invoice it.": "Nema šta da se isporuči, pa je stara kolona ovaj predračun označila kao Isporučeno čim je kreiran. Sada ostaje Na čekanju dok ga ne fakturišete."
  "What has happened": "Šta se desilo"
  "no column": "nema kolone"
labels:
  "Qty to invoice": "Količina za Fakturisanje"
  "Customers": "Kupci"
  "Inventory Items": "Stavke Zaliha"
  "Suppliers": "Dobavljači"
  "Edit columns": "Izmeni kolone"
  "Qty to deliver": "Količina za isporuku"
  "Qty to receive": "Primljena količina"
  "Sales Orders": "Predračuni"
  "Purchase Orders": "Narudžbenice"
  "Delivery Status": "Status isporuke"
  "Pending": "Na čekanju"
  "Completed": "Završeno"
  "Cancelled": "Otkazano"
  "Delivered": "Isporučeno"
---
U stvarnom životu roba često krene pre papira. Danas kupcu predate stolice, a fakturu izdate na kraju meseca. Dobavljač istovari paletu, a njegova faktura stigne nedelju dana kasnije.

Manager je ovo oduvek ispravno evidentirao. Ono što nije radio dobro bilo je da to *prikaže*. Ova verzija to ispravlja.

## Dve nove kolone za robu bez fakture

| Nova kolona | Gde se nalazi | Šta vam govori |
|---|---|---|
| `Qty to invoice` | `Customers`, `Inventory Items` | Isporučili ste. Još niste fakturisali. |
| `Qty awaiting invoice` | `Suppliers`, `Inventory Items` | Primili ste. Dobavljač vam još nije fakturisao. |

Uključite ih pomoću opcije `Edit columns`. Kliknite na bilo koji broj da vidite koji kupci, dobavljači i stavke stoje iza njega, pa kliknite ponovo da otvorite same dokumente.

**Zašto je ovo bolje:** upravo se ova roba zaboravlja. Zalihe koje su otišle bez fakture su novac koji niste zatražili. Zalihe koje su stigle bez fakture su račun koji je na putu. Sada za svaku postoji broj koji vidite jednim pogledom i spisak koji možete redom da rešavate.

## Ono što još dugujete više nije skriveno

Do sada je Manager nefakturisane isporuke prikazivao tako što ih je *oduzimao* od kolone `Qty to deliver`. To je moglo da sakrije ono što još dugujete nekom drugom.

::: example
Kupcu A ste fakturisali 10 stolica i još ih niste isporučili. Kupcu B ste isporučili 4 stolice i još ih niste fakturisali.

| Kolone stolice | Ranije | Sada |
|---|---:|---:|
| `Qty to deliver` | 6 | 10 |
| `Qty to invoice` | nema kolone | 4 |

Kupcu A dugujete 10 stolica. Ono što se desilo sa kupcem B to ne menja.
:::

Isprobajte sami. Fakturišite i isporučujte bilo kojim redom i pratite obe verzije:

<div data-widget="uninvoiced-goods"></div>

Isto važi i za dobavljače: kolona `Qty to receive` sada prikazuje sve što još čekate, a roba koja je stigla ranije broji se zasebno u koloni `Qty awaiting invoice`.

::: note
Ako se vrednost u koloni `Qty to deliver` ili `Qty to receive` povećala posle ažuriranja, ništa nije pogrešno. Razlika je oduvek postojala. Sada je prikazana u novoj koloni pored nje, a ne oduzeta od ukupnog iznosa.
:::

Vaše zalihe na stanju, vrednost zaliha i vaši računi nisu pogođeni. Promenio se samo način na koji se ove količine prikazuju. Vodič za [količine koje Manager prati](https://guides.manager.io/inventory/quantities/) objašnjava ih sve.

## Predračuni i narudžbenice dobijaju jedan jasan Status

Na karticama `Sales Orders` i `Purchase Orders` kolona `Delivery Status` sada je jednostavno `Status`. Ako vam je stara kolona bila uključena, nova je zauzela njeno mesto.

| Status | Šta znači |
|---|---|
| `Pending` | Predračun ili narudžbenica još čeka na vas: nešto na njoj nije ni fakturisano ni isporučeno |
| `Completed` | Predračun ili narudžbenica je obavila svoj posao |
| `Cancelled` | Vi ste je otkazali |

Uz to daje i bolje odgovore nego stara kolona:

- Predračun za usluge, gde nema šta da se isporuči, ranije je prikazivao `Delivered` od trenutka kada ste ga kreirali. Sada ostaje `Pending` dok ga ne fakturišete.
- Otkazan predračun sada prikazuje `Cancelled`.

Uverite se sami u razliku:

<div data-widget="order-status"></div>

Predračun za robu dobija status `Completed` čim je svaka stavka na njemu fakturisana *ili* isporučena, šta god bude prvo. To može da zvuči prerano, ali je namerno. Predračun je obećanje. Kada fakturišete ili isporučite, obećanje je postalo nešto stvarno, i Manager ga nastavlja da prati za vas kod kupca: u koloni `Qty to deliver` ako ste prvo fakturisali, u koloni `Qty to invoice` ako ste prvo isporučili. Ništa ne ostaje nepokriveno.

::: action
Ako ste sačuvali napredni upit koji traži predračune ili narudžbenice sa starim statusom `Delivered`, otvorite ga i proverite da li i dalje prikazuje ono što očekujete.
:::

Više u vodičima: [ponude kupcima i predračuni](https://guides.manager.io/sales/quotes-and-orders/) i [narudžbenice](https://guides.manager.io/purchases/purchase-orders/).

## Uredniji prevodi na 62 jezika

Manager prevode volonteri širom sveta. Tokom godina nakupile su se sitne mane: natpis uokviren suvišnim navodnicima, višak razmaka, poneka reč koja je završila u datoteci pogrešnog jezika.

Prošli smo kroz sva 62 jezika i to počistili. Nijedna formulacija nije promenjena. Tamo gde je natpis završio u pogrešnom jeziku, prikazuje se na engleskom dok ga prevodilac ne popuni. Novi natpis `Qty awaiting invoice` takođe je za sada na engleskom.

Od sada automatska provera sprečava da ovakve mane ponovo uđu u neku verziju.
