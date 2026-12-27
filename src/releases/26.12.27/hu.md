---
title: "Többé nem veszíti szem elől azt az árut, amely a számla előtt indult útnak"
navTitle: "Számlázatlan áruk és rendelési állapot"
description: "Két új oszlop mutatja, mit szállított már ki, de még nem számlázott ki, és mit vett már át, amiről még nem kapott számlát. A rendelések egyetlen, világos Állapotot kapnak. A 62 nyelvű fordításokat pedig rendbe tettük."
sourceHash: "c7ffec6f8009"
strings:
  "10 chairs (an inventory item)": "10 szék (készletcikk)"
  "10 hours of consulting": "10 óra tanácsadás"
  "A cancelled order now says so. Before, it was shown like any other order.": "A törölt rendelésen ez mostantól látszik is. Eddig ugyanúgy jelent meg, mint bármelyik másik rendelés."
  "Before": "Eddig"
  "Before, the {0} delivered without an invoice were taken off the {1} you still owe, leaving {2}. Now you see both facts: {1} to deliver and {0} to invoice.": "Eddig a számla nélkül kiszállított mennyiséget ({0}) a Manager levonta abból, amivel még tartozik ({1}), így {2} maradt. Most mindkét tényt látja: {1} szállítandó és {0} számlázandó."
  "Before: Delivery Status": "Eddig: Szállítási állapot"
  "Cancelled": "Törölve"
  "Chairs, and two customers": "Székek és két ügyfél"
  "Completed": "Befejezett"
  "Customer A": "A ügyfél"
  "Customer B": "B ügyfél"
  "Deliver 2 chairs": "2 szék kiszállítása"
  "Delivered": "Szállítva"
  "Delivered, waiting for {0} to be invoiced": "Kiszállítva, számlázásra vár: {0}"
  "Every customer has been invoiced first, so both versions agree: {0} chairs to deliver.": "Minden ügyfélnek előbb számlázott, így a két változat megegyezik: {0} szék vár kiszállításra."
  "Everything invoiced has been delivered and everything delivered has been invoiced. Nothing to chase.": "Minden, amit kiszámlázott, ki van szállítva, és minden, amit kiszállított, ki van számlázva. Nincs minek utánajárni."
  "Invoice 2 chairs": "2 szék kiszámlázása"
  "Invoiced": "Számlázott"
  "Invoiced and delivered. Nothing left to do.": "Kiszámlázva és kiszállítva. Nincs több teendő."
  "Invoiced in full, so the order is Completed.": "Teljes egészében ki van számlázva, így a rendelés állapota Befejezett."
  "Invoiced, waiting for {0} to be delivered": "Kiszámlázva, kiszállításra vár: {0}"
  "Nothing has happened yet. The chairs are reserved for this customer and the order is waiting for you.": "Még semmi sem történt. A székek le vannak foglalva ennek az ügyfélnek, és a rendelés Önre vár."
  "Nothing is waiting to be delivered, but {0} chairs have left without an invoice. Before, that showed as a puzzling {1} to deliver. Now it is a clear reminder to invoice.": "Semmi sem vár kiszállításra, de {0} szék számla nélkül távozott. Eddig ez érthetetlen módon úgy jelent meg, hogy {1} a szállítandó. Most világos emlékeztető arra, hogy számlázni kell."
  "Nothing outstanding": "Nincs függő tétel"
  "Now": "Most"
  "Now: Status": "Most: Állapot"
  "One sales order": "Egy értékesítési rendelés"
  "Pending": "Függőben"
  "Qty to deliver": "Szállítandó mennyiség"
  "Qty to invoice": "Számlázandó mennyiség"
  "Start again": "Újrakezdés"
  "The item's columns": "A cikk oszlopai"
  "The order has done its job. The chairs still to be billed are now in Qty to invoice for this customer.": "A rendelés betöltötte a szerepét. A még kiszámlázandó székek mostantól ennél az ügyfélnél a Számlázandó mennyiség oszlopban szerepelnek."
  "The order has done its job. The chairs still to be handed over are now in Qty to deliver for this customer. The old column said Delivered, which they were not.": "A rendelés betöltötte a szerepét. A még átadandó székek mostantól ennél az ügyfélnél a Szállítandó mennyiség oszlopban szerepelnek. A régi oszlopban az állt: Szállítva, pedig nem voltak kiszállítva."
  "The order is for": "A rendelés tárgya"
  "There is nothing to deliver, so the old column called this order Delivered the moment it was created. Now it stays Pending until you invoice it.": "Nincs mit szállítani, ezért a régi oszlop ezt a rendelést már a létrehozása pillanatában így jelölte: Szállítva. Most Függőben marad, amíg ki nem számlázza."
  "What has happened": "Mi történt"
  "no column": "nincs oszlop"
labels:
  "Qty to invoice": "Számlázandó mennyiség"
  "Customers": "Ügyfelek"
  "Inventory Items": "Készletcikkek"
  "Suppliers": "Beszállítók"
  "Edit columns": "Oszlopok szerkesztése"
  "Qty to deliver": "Szállítandó mennyiség"
  "Qty to receive": "Fogadandó mennyiség"
  "Sales Orders": "Értékesítési rendelések"
  "Purchase Orders": "Beszerzési megrendelések"
  "Delivery Status": "Szállítási állapot"
  "Status": "Állapot"
  "Pending": "Függőben"
  "Completed": "Befejezett"
  "Cancelled": "Törölve"
  "Delivered": "Szállítva"
---
A való életben az áru gyakran előbb mozdul, mint a papírmunka. Ma átadja a székeket az ügyfélnek, és a hónap végén számláz. A beszállító lerak egy raklapot, a számlája pedig egy héttel később érkezik.

A Manager ezt mindig is helyesen rögzítette. Amit nem csinált jól, az a *megmutatása* volt. Ez a kiadás ezt hozza rendbe.

## Két új oszlop a számla nélküli árukhoz

| Új oszlop | Hol találja | Mit árul el |
|---|---|---|
| `Qty to invoice` | `Customers`, `Inventory Items` | Kiszállította. Még nem számlázta ki. |
| `Qty awaiting invoice` | `Suppliers`, `Inventory Items` | Átvette. A beszállító még nem küldött róla számlát. |

Az `Edit columns` gombbal kapcsolhatja be őket. Kattintson bármelyik számra, hogy lássa, mely ügyfelek, beszállítók és cikkek állnak mögötte, majd kattintson újra, hogy megnyissa magukat a bizonylatokat.

**Miért jobb ez:** pontosan ezekről az árukról szokás megfeledkezni. A számla nélkül távozott készlet olyan pénz, amelyet még nem kért el. A számla nélkül érkezett készlet olyan számla, amely már úton van. Mostantól mindkettőhöz tartozik egy szám, amelyre elég rápillantani, és egy lista, amelyen végig lehet menni.

## Amivel még tartozik, az többé nincs elrejtve

A Manager eddig úgy mutatta a számlázatlan szállításokat, hogy *kivonta* őket a `Qty to deliver` oszlop értékéből. Ez elrejthette, hogy valaki másnak mivel tartozik még.

::: example
Az A ügyfélnek kiszámlázott 10 széket, de még nem szállította ki őket. A B ügyfélnek kiszállított 4 széket, de még nem számlázta ki őket.

| A szék oszlopai | Eddig | Most |
|---|---:|---:|
| `Qty to deliver` | 6 | 10 |
| `Qty to invoice` | nincs oszlop | 4 |

Az A ügyfélnek 10 székkel tartozik. Ezen nem változtat az, ami a B ügyféllel történt.
:::

Próbálja ki saját maga. Számlázzon és szállítson tetszőleges sorrendben, és figyelje mindkét változatot:

<div data-widget="uninvoiced-goods"></div>

Ugyanez érvényes a beszállítókra is: a `Qty to receive` oszlop mostantól mindent megmutat, amire még vár, a korábban megérkezett árukat pedig külön számolja a `Qty awaiting invoice` oszlop.

::: note
Ha a frissítés után megnőtt a `Qty to deliver` vagy a `Qty to receive` oszlop értéke, nincs semmi baj. A különbség mindig is megvolt. Most a mellette lévő új oszlopban látszik, és nincs levonva az összesenből.
:::

A készleten lévő mennyiséget, a készletértéket és a számláit ez nem érinti. Csak az változott, ahogyan ezek a mennyiségek megjelennek. A [Manager által követett mennyiségekről](https://guides.manager.io/inventory/quantities/) szóló útmutató mindegyiket elmagyarázza.

## A rendelések egyetlen, világos Állapotot kapnak

A `Sales Orders` és a `Purchase Orders` fülön a `Delivery Status` oszlop neve mostantól egyszerűen `Status`. Ha a régi oszlop be volt kapcsolva, az új átvette a helyét.

| Állapot | Mit jelent |
|---|---|
| `Pending` | A rendeléssel még dolga van: valami még se kiszámlázva, se kiszállítva nincs rajta |
| `Completed` | A rendelés betöltötte a szerepét |
| `Cancelled` | Ön törölte |

Ráadásul jobb válaszokat is ad, mint a régi oszlop:

- A szolgáltatásokra szóló rendelés, amelyen nincs mit szállítani, eddig a létrehozása pillanatától a `Delivered` állapotot mutatta. Mostantól `Pending` marad, amíg ki nem számlázza.
- A törölt rendelésnél mostantól ez áll: `Cancelled`.

Nézze meg a különbséget saját maga:

<div data-widget="order-status"></div>

Az árukra szóló rendelés állapota `Completed` lesz, amint minden tétele ki van számlázva *vagy* ki van szállítva, amelyik előbb megtörténik. Ez korainak hangozhat, de szándékos. A rendelés ígéret. Amint számláz vagy szállít, az ígéretből valóság lett, és a Manager az ügyfélnél követi tovább Ön helyett: a `Qty to deliver` oszlopban, ha előbb számlázott, és a `Qty to invoice` oszlopban, ha előbb szállított. Semmi sem sikkad el.

::: action
Ha elmentett olyan speciális lekérdezést, amely a régi `Delivered` állapotú rendeléseket keresi, nyissa meg, és ellenőrizze, hogy még mindig azt mutatja-e, amire számít.
:::

További részletek az útmutatókban: [értékesítési árajánlatok és rendelések](https://guides.manager.io/sales/quotes-and-orders/) és [beszerzési megrendelések](https://guides.manager.io/purchases/purchase-orders/).

## Rendezettebb fordítások 62 nyelven

A Managert önkéntesek fordítják a világ minden táján. Az évek során apró szépséghibák gyűltek össze: egy felesleges idézőjelek közé került felirat, fölös szóközök, néhány szó, amely rossz nyelv fájljában kötött ki.

Végigmentünk mind a 62 nyelven, és kitakarítottuk ezeket. A szövegezésen nem változtattunk. Ahol egy felirat rossz nyelvbe került, ott angolul jelenik meg, amíg egy fordító ki nem tölti. Az új `Qty awaiting invoice` felirat egyelőre szintén angolul látható.

Mostantól egy automatikus ellenőrzés akadályozza meg, hogy ilyen szépséghibák újra bekerüljenek egy kiadásba.
