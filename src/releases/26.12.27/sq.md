---
title: "Mos e humbni kurrë gjurmën e mallrave që lëvizën para faturës"
navTitle: "Mallrat e pafaturuara dhe statusi i porosive"
description: "Dy kolona të reja tregojnë çfarë keni dorëzuar, por ende nuk e keni faturuar, dhe çfarë keni pranuar, por ende nuk ju është faturuar. Porositë marrin një Status të vetëm e të qartë. Dhe përkthimet në 62 gjuhë u vunë në rregull."
sourceHash: "c7ffec6f8009"
strings:
  "10 chairs (an inventory item)": "10 karrige (një artikull stoku)"
  "10 hours of consulting": "10 orë konsulencë"
  "A cancelled order now says so. Before, it was shown like any other order.": "Një porosi e anuluar tani e tregon këtë. Më parë shfaqej si çdo porosi tjetër."
  "Before": "Më parë"
  "Before, the {0} delivered without an invoice were taken off the {1} you still owe, leaving {2}. Now you see both facts: {1} to deliver and {0} to invoice.": "Më parë, {0} të dorëzuara pa faturë zbriteshin nga {1} që ende keni borxh, duke lënë {2}. Tani i shihni të dyja faktet: {1} për t'u dorëzuar dhe {0} për t'u faturuar."
  "Before: Delivery Status": "Më parë: Statusi i dergeses"
  "Cancelled": "Anuluar"
  "Chairs, and two customers": "Karrige dhe dy klientë"
  "Completed": "Përfunduar"
  "Customer A": "Klienti A"
  "Customer B": "Klienti B"
  "Deliver 2 chairs": "Dorëzo 2 karrige"
  "Delivered": "Dorëzuar"
  "Delivered, waiting for {0} to be invoiced": "Dorëzuar, në pritje të faturimit: {0}"
  "Every customer has been invoiced first, so both versions agree: {0} chairs to deliver.": "Çdo klienti i është faturuar së pari, prandaj të dy versionet përputhen: {0} karrige për t'u dorëzuar."
  "Everything invoiced has been delivered and everything delivered has been invoiced. Nothing to chase.": "Gjithçka e faturuar është dorëzuar dhe gjithçka e dorëzuar është faturuar. Nuk ka asgjë për të ndjekur."
  "Invoice 2 chairs": "Faturo 2 karrige"
  "Invoiced": "E faturuar"
  "Invoiced and delivered. Nothing left to do.": "E faturuar dhe e dorëzuar. Nuk ka mbetur asgjë për të bërë."
  "Invoiced in full, so the order is Completed.": "E faturuar plotësisht, prandaj porosia është Përfunduar."
  "Invoiced, waiting for {0} to be delivered": "E faturuar, në pritje të dorëzimit: {0}"
  "Nothing has happened yet. The chairs are reserved for this customer and the order is waiting for you.": "Ende nuk ka ndodhur asgjë. Karriget janë rezervuar për këtë klient dhe porosia po ju pret."
  "Nothing is waiting to be delivered, but {0} chairs have left without an invoice. Before, that showed as a puzzling {1} to deliver. Now it is a clear reminder to invoice.": "Asgjë nuk pret të dorëzohet, por {0} karrige kanë dalë pa faturë. Më parë, kjo shfaqej si një sasi e çuditshme prej {1} për t'u dorëzuar. Tani është një kujtesë e qartë për të faturuar."
  "Nothing outstanding": "Asgjë e papërfunduar"
  "Now": "Tani"
  "Now: Status": "Tani: Statusi"
  "One sales order": "Një porosi shitjeje"
  "Pending": "Në pritje"
  "Qty to deliver": "Sasia për dergim"
  "Qty to invoice": "Sasia për tu faturuar"
  "Start again": "Fillo nga e para"
  "The item's columns": "Kolonat e artikullit"
  "The order has done its job. The chairs still to be billed are now in Qty to invoice for this customer.": "Porosia e ka kryer punën e vet. Karriget që mbeten për t'u faturuar tani janë te Sasia për tu faturuar për këtë klient."
  "The order has done its job. The chairs still to be handed over are now in Qty to deliver for this customer. The old column said Delivered, which they were not.": "Porosia e ka kryer punën e vet. Karriget që mbeten për t'u dorëzuar tani janë te Sasia për dergim për këtë klient. Kolona e vjetër thoshte Dorëzuar, por ato nuk ishin dorëzuar."
  "The order is for": "Porosia është për"
  "There is nothing to deliver, so the old column called this order Delivered the moment it was created. Now it stays Pending until you invoice it.": "Nuk ka asgjë për të dorëzuar, prandaj kolona e vjetër e quante këtë porosi Dorëzuar që në çastin kur krijohej. Tani mbetet Në pritje derisa ta faturoni."
  "What has happened": "Çfarë ka ndodhur"
  "no column": "nuk ka kolonë"
labels:
  "Qty to invoice": "Sasia për tu faturuar"
  "Customers": "Klientët"
  "Inventory Items": "Artikujt e stoku"
  "Suppliers": "Furnitorët"
  "Edit columns": "Ndrysho kolonen"
  "Qty to deliver": "Sasia për dergim"
  "Qty to receive": "Sasia për furnizim"
  "Sales Orders": "Porositë e Shitjeve"
  "Purchase Orders": "Porositë e Furnizimit"
  "Delivery Status": "Statusi i dergeses"
  "Status": "Statusi"
  "Pending": "Në pritje"
  "Completed": "Përfunduar"
  "Cancelled": "Anuluar"
  "Delivered": "Dorëzuar"
---
Në jetën reale, mallrat shpesh lëvizin para dokumenteve. Sot i dorëzoni karrige një klienti dhe faturoni në fund të muajit. Një furnitor shkarkon një paletë dhe fatura e tij vjen një javë më vonë.

Manager-i e ka regjistruar gjithmonë saktë këtë. Ajo që nuk e bënte mirë ishte ta *tregonte*. Ky version e rregullon.

## Dy kolona të reja për mallrat pa faturë

| Kolona e re | Ku gjendet | Çfarë ju tregon |
|---|---|---|
| `Qty to invoice` | `Customers`, `Inventory Items` | E keni dorëzuar. Ende nuk e keni faturuar. |
| `Qty awaiting invoice` | `Suppliers`, `Inventory Items` | E keni pranuar. Furnitori ende nuk ju ka faturuar. |

Aktivizojini me `Edit columns`. Klikoni mbi cilëndo shifër për të parë cilët klientë, furnitorë dhe artikuj qëndrojnë pas saj, dhe klikoni përsëri për të hapur vetë dokumentet.

**Pse është më mirë kështu:** pikërisht këto mallra harrohen. Stoku që ka dalë pa faturë është para që nuk i keni kërkuar. Stoku që ka ardhur pa faturë është një faturë që është rrugës. Tani secili ka një numër që e shihni me një shikim dhe një listë që mund ta kaloni radhazi.

## Ajo që ende keni borxh nuk fshihet më

Deri tani, Manager-i i tregonte dorëzimet e pafaturuara duke i *zbritur* nga `Qty to deliver`. Kjo mund të fshihte atë që ende i kishit borxh dikujt tjetër.

::: example
I keni faturuar klientit A 10 karrige dhe ende nuk ia keni dorëzuar. I keni dorëzuar klientit B 4 karrige dhe ende nuk ia keni faturuar.

| Kolonat e karriges | Më parë | Tani |
|---|---:|---:|
| `Qty to deliver` | 6 | 10 |
| `Qty to invoice` | nuk ka kolonë | 4 |

Klientit A i keni borxh 10 karrige. Ajo që ndodhi me klientin B nuk e ndryshon këtë.
:::

Provojeni vetë. Faturoni dhe dorëzoni në çfarëdo radhe dhe ndiqni të dy versionet:

<div data-widget="uninvoiced-goods"></div>

E njëjta gjë vlen për furnitorët: `Qty to receive` tani tregon gjithçka që ende po prisni, ndërsa mallrat që erdhën më herët numërohen veçmas te `Qty awaiting invoice`.

::: note
Nëse `Qty to deliver` ose `Qty to receive` është rritur pas përditësimit, asgjë nuk është gabim. Diferenca ka qenë gjithmonë aty. Tani ajo shfaqet në kolonën e re përbri dhe nuk zbritet nga totali.
:::

Sasia juaj në stok, vlera e stokut dhe llogaritë tuaja nuk preken. Ka ndryshuar vetëm mënyra si paraqiten këto sasi. Udhëzuesi për [sasitë që ndjek Manager-i](https://guides.manager.io/inventory/quantities/) i shpjegon të gjitha.

## Porositë marrin një Status të vetëm e të qartë

Te `Sales Orders` dhe `Purchase Orders`, kolona `Delivery Status` tani quhet thjesht `Status`. Nëse e kishit të aktivizuar kolonën e vjetër, e reja ia ka zënë vendin.

| Statusi | Çfarë do të thotë |
|---|---|
| `Pending` | Porosia ende ka nevojë për ju: diçka në të nuk është as faturuar, as dorëzuar |
| `Completed` | Porosia e ka kryer punën e vet |
| `Cancelled` | E keni anuluar ju |

Ajo jep edhe përgjigje më të mira sesa kolona e vjetër:

- Një porosi për shërbime, ku nuk ka asgjë për të dorëzuar, më parë shfaqte `Delivered` që nga çasti kur e krijonit. Tani mbetet `Pending` derisa ta faturoni.
- Një porosi e anuluar tani shfaq `Cancelled`.

Shiheni vetë ndryshimin:

<div data-widget="order-status"></div>

Një porosi për mallra merr statusin `Completed` sapo çdo artikull në të të jetë faturuar *ose* dorëzuar, cilado të ndodhë e para. Kjo mund të tingëllojë e parakohshme, por është e qëllimshme. Një porosi është një premtim. Sapo faturoni ose dorëzoni, premtimi është bërë diçka reale dhe Manager-i vazhdon ta ndjekë për ju te klienti: te `Qty to deliver` nëse keni faturuar së pari, te `Qty to invoice` nëse keni dorëzuar së pari. Asgjë nuk mbetet pa u ndjekur.

::: action
Nëse keni ruajtur një pyetje të avancuar që kërkon porosi me statusin e vjetër `Delivered`, hapeni dhe kontrolloni nëse ende tregon atë që prisni.
:::

Më shumë te udhëzuesit: [ofertat dhe porositë e shitjeve](https://guides.manager.io/sales/quotes-and-orders/) dhe [porositë e furnizimit](https://guides.manager.io/purchases/purchase-orders/).

## Përkthime më të rregullta në 62 gjuhë

Manager-i përkthehet nga vullnetarë anembanë botës. Me kalimin e viteve ishin mbledhur të meta të vogla: një etiketë e mbështjellë me thonjëza të tepërta, hapësira të tepërta, disa fjalë që kishin përfunduar në skedarin e gjuhës së gabuar.

I kaluam të 62 gjuhët dhe i pastruam këto. Asnjë formulim nuk u ndryshua. Aty ku një etiketë kishte përfunduar në gjuhën e gabuar, ajo shfaqet në anglisht derisa ta plotësojë një përkthyes. Edhe etiketa e re `Qty awaiting invoice` është tani për tani në anglisht.

Tani e tutje, një kontroll automatik nuk i lë më të meta të tilla të hyjnë në një version.
