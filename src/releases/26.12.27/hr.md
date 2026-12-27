---
title: "Roba koja je krenula prije računa više vam neće promaknuti"
navTitle: "Nefakturirana roba i status narudžbi"
description: "Dva nova stupca pokazuju što ste isporučili, a još niste fakturirali, i što ste zaprimili, a još vam nije fakturirano. Narudžbe dobivaju jedan jasan Status. A prijevodi na 62 jezika su pospremljeni."
sourceHash: "c7ffec6f8009"
strings:
  "10 chairs (an inventory item)": "10 stolica (artikl)"
  "10 hours of consulting": "10 sati savjetovanja"
  "A cancelled order now says so. Before, it was shown like any other order.": "Otkazana narudžba sada to i pokazuje. Prije je bila prikazana kao i svaka druga narudžba."
  "Before": "Prije"
  "Before, the {0} delivered without an invoice were taken off the {1} you still owe, leaving {2}. Now you see both facts: {1} to deliver and {0} to invoice.": "Prije se količina isporučena bez računa ({0}) oduzimala od količine koju još dugujete ({1}), pa je ostajalo {2}. Sada vidite obje činjenice: {1} za dostavu i {0} za fakturiranje."
  "Before: Delivery Status": "Prije: Status dostave"
  "Cancelled": "Otkazano"
  "Chairs, and two customers": "Stolice i dva kupca"
  "Completed": "Završeno"
  "Customer A": "Kupac A"
  "Customer B": "Kupac B"
  "Deliver 2 chairs": "Isporuči 2 stolice"
  "Delivered": "Dostavljeno"
  "Delivered, waiting for {0} to be invoiced": "Isporučeno, čeka se fakturiranje: {0}"
  "Every customer has been invoiced first, so both versions agree: {0} chairs to deliver.": "Svakom je kupcu prvo izdan račun, pa se obje verzije slažu. Stolica za dostavu: {0}."
  "Everything invoiced has been delivered and everything delivered has been invoiced. Nothing to chase.": "Sve što je fakturirano je isporučeno i sve što je isporučeno je fakturirano. Nema se što ganjati."
  "Invoice 2 chairs": "Fakturiraj 2 stolice"
  "Invoiced": "Fakturirano"
  "Invoiced and delivered. Nothing left to do.": "Fakturirano i isporučeno. Nema više posla."
  "Invoiced in full, so the order is Completed.": "Fakturirano u cijelosti, pa narudžba ima status Završeno."
  "Invoiced, waiting for {0} to be delivered": "Fakturirano, čeka se isporuka: {0}"
  "Nothing has happened yet. The chairs are reserved for this customer and the order is waiting for you.": "Još se ništa nije dogodilo. Stolice su rezervirane za ovog kupca i narudžba čeka na vas."
  "Nothing is waiting to be delivered, but {0} chairs have left without an invoice. Before, that showed as a puzzling {1} to deliver. Now it is a clear reminder to invoice.": "Ništa ne čeka dostavu, ali bez računa je otišlo ovoliko stolica: {0}. Prije se to prikazivalo kao zbunjujućih {1} za dostavu. Sada je to jasan podsjetnik da treba izdati račun."
  "Nothing outstanding": "Ništa nije otvoreno"
  "Now": "Sada"
  "Now: Status": "Sada: Status"
  "One sales order": "Jedna narudžba kupca"
  "Pending": "Na čekanju"
  "Qty to deliver": "Količina za dostavu"
  "Qty to invoice": "Količina"
  "Start again": "Kreni ispočetka"
  "The item's columns": "Stupci artikla"
  "The order has done its job. The chairs still to be billed are now in Qty to invoice for this customer.": "Narudžba je obavila svoj posao. Stolice koje još treba fakturirati sada su kod ovog kupca u stupcu Količina."
  "The order has done its job. The chairs still to be handed over are now in Qty to deliver for this customer. The old column said Delivered, which they were not.": "Narudžba je obavila svoj posao. Stolice koje još treba predati sada su kod ovog kupca u stupcu Količina za dostavu. Stari je stupac govorio Dostavljeno, a nisu bile dostavljene."
  "The order is for": "Narudžba je za"
  "There is nothing to deliver, so the old column called this order Delivered the moment it was created. Now it stays Pending until you invoice it.": "Nema ničega za isporuku, pa je stari stupac ovu narudžbu označio kao Dostavljeno čim je izrađena. Sada ostaje Na čekanju dok je ne fakturirate."
  "What has happened": "Što se dogodilo"
  "no column": "nema stupca"
labels:
  "Qty to invoice": "Količina"
  "Customers": "Kupci"
  "Inventory Items": "Artikli"
  "Suppliers": "Dobavljači"
  "Edit columns": "Uredi stupce"
  "Qty to deliver": "Količina za dostavu"
  "Qty to receive": "Količina za primku"
  "Sales Orders": "Narudžbe kupaca"
  "Purchase Orders": "Narudžbe dobavljačima"
  "Delivery Status": "Status dostave"
  "Pending": "Na čekanju"
  "Completed": "Završeno"
  "Cancelled": "Otkazano"
  "Delivered": "Dostavljeno"
---
U stvarnom životu roba često krene prije papira. Kupcu danas predate stolice, a račun izdate na kraju mjeseca. Dobavljač istovari paletu, a njegov račun stigne tjedan dana kasnije.

Manager je to oduvijek ispravno bilježio. Ono što nije radio dobro bilo je to *prikazati*. Ovo izdanje to ispravlja.

## Dva nova stupca za robu bez računa

| Novi stupac | Gdje ga pronaći | Što vam govori |
|---|---|---|
| `Qty to invoice` | `Customers`, `Inventory Items` | Isporučili ste. Još niste fakturirali. |
| `Qty awaiting invoice` | `Suppliers`, `Inventory Items` | Zaprimili ste. Dobavljač vam još nije izdao račun. |

Uključite ih naredbom `Edit columns`. Kliknite bilo koji broj da vidite koji kupci, dobavljači i artikli stoje iza njega, a kliknite ponovno da otvorite same dokumente.

**Zašto je ovo bolje:** upravo se ta roba zaboravlja. Zaliha koja je otišla bez računa novac je koji još niste zatražili. Zaliha koja je stigla bez računa račun je koji je na putu. Sada za svaku imate broj koji možete vidjeti jednim pogledom i popis koji možete redom riješiti.

## Ono što još dugujete više nije skriveno

Dosad je Manager nefakturirane isporuke prikazivao tako da ih je *oduzimao* od stupca `Qty to deliver`. To je moglo sakriti ono što još dugujete nekom drugom.

::: example
Kupcu A fakturirali ste 10 stolica i još ih niste isporučili. Kupcu B isporučili ste 4 stolice i još ih niste fakturirali.

| Stupci za stolicu | Prije | Sada |
|---|---:|---:|
| `Qty to deliver` | 6 | 10 |
| `Qty to invoice` | nema stupca | 4 |

Kupcu A dugujete 10 stolica. Ono što se dogodilo s kupcem B to ne mijenja.
:::

Isprobajte sami. Fakturirajte i isporučujte bilo kojim redom i pratite obje verzije:

<div data-widget="uninvoiced-goods"></div>

Isto vrijedi i za dobavljače: stupac `Qty to receive` sada prikazuje sve što još čekate, a roba koja je stigla ranije broji se zasebno u stupcu `Qty awaiting invoice`.

::: note
Ako se nakon ažuriranja povećala vrijednost u stupcu `Qty to deliver` ili `Qty to receive`, ništa nije pogrešno. Razlika je oduvijek postojala. Sada je prikazana u novom stupcu pokraj, a nije oduzeta od ukupnog iznosa.
:::

Vaša količina na raspolaganju, vrijednost zaliha i vaši računi nisu promijenjeni. Promijenio se samo način na koji se te količine prikazuju. Vodič o [količinama koje Manager prati](https://guides.manager.io/inventory/quantities/) objašnjava ih sve.

## Narudžbe dobivaju jedan jasan Status

Na karticama `Sales Orders` i `Purchase Orders` stupac `Delivery Status` sada se zove jednostavno `Status`. Ako ste imali uključen stari stupac, novi je zauzeo njegovo mjesto.

| Status | Što znači |
|---|---|
| `Pending` | Narudžba vas još treba: nešto na njoj nije ni fakturirano ni isporučeno |
| `Completed` | Narudžba je obavila svoj posao |
| `Cancelled` | Otkazali ste je |

Uz to daje i bolje odgovore od starog stupca:

- Narudžba za usluge, na kojoj nema ničega za isporuku, prije je prikazivala `Delivered` od trenutka kada ste je izradili. Sada ostaje `Pending` dok je ne fakturirate.
- Otkazana narudžba sada ima status `Cancelled`.

Uvjerite se sami u razliku:

<div data-widget="order-status"></div>

Narudžba za robu dobiva status `Completed` čim je svaka stavka na njoj fakturirana *ili* isporučena, što god bude prije. To može zvučati prerano, ali je namjerno. Narudžba je obećanje. Kada fakturirate ili isporučite, obećanje je postalo nešto stvarno i Manager ga nastavlja pratiti za vas kod kupca: u stupcu `Qty to deliver` ako ste prvo fakturirali, u stupcu `Qty to invoice` ako ste prvo isporučili. Ništa vam ne može promaknuti.

::: action
Ako ste spremili napredni upit koji traži narudžbe sa starim statusom `Delivered`, otvorite ga i provjerite prikazuje li i dalje ono što očekujete.
:::

Više u vodičima: [ponude i narudžbe kupaca](https://guides.manager.io/sales/quotes-and-orders/) i [narudžbe dobavljačima](https://guides.manager.io/purchases/purchase-orders/).

## Uredniji prijevodi na 62 jezika

Manager prevode volonteri širom svijeta. Tijekom godina nakupile su se sitne nepravilnosti: natpis omotan suvišnim navodnicima, razmaci viška, pokoja riječ koja je završila u datoteci pogrešnog jezika.

Prošli smo kroz sva 62 jezika i to počistili. Nijedan tekst nije promijenjen. Gdje je natpis završio u pogrešnom jeziku, prikazuje se na engleskom dok ga prevoditelj ne upiše. Novi natpis `Qty awaiting invoice` zasad je također na engleskom.

Odsad automatska provjera sprječava da takve nepravilnosti ponovno uđu u neko izdanje.
