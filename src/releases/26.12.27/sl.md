---
title: "Nikoli več ne izgubite pregleda nad blagom, ki je šlo na pot pred računom"
navTitle: "Blago brez računa in status naročil"
description: "Dva nova stolpca pokažeta, kaj ste dostavili, a še niste zaračunali, in kaj ste prejeli, a vam še ni bilo zaračunano. Naročila dobijo en sam, jasen status. In prevode v 62 jezikih smo pospravili."
sourceHash: "c7ffec6f8009"
strings:
  "10 chairs (an inventory item)": "10 stolov (artikel na zalogi)"
  "10 hours of consulting": "10 ur svetovanja"
  "A cancelled order now says so. Before, it was shown like any other order.": "Preklicano naročilo zdaj to tudi pove. Prej je bilo prikazano kot vsako drugo naročilo."
  "Before": "Prej"
  "Before, the {0} delivered without an invoice were taken off the {1} you still owe, leaving {2}. Now you see both facts: {1} to deliver and {0} to invoice.": "Prej se je količina, dostavljena brez računa ({0}), odštela od količine, ki jo še dolgujete ({1}), in ostalo je {2}. Zdaj vidite oba podatka: za dostavo {1} in za izdajo računa {0}."
  "Before: Delivery Status": "Prej: Status dostave"
  "Cancelled": "Preklican"
  "Chairs, and two customers": "Stoli in dve stranki"
  "Completed": "Zaključen"
  "Customer A": "Stranka A"
  "Customer B": "Stranka B"
  "Deliver 2 chairs": "Dostavi 2 stola"
  "Delivered": "Dostavljen"
  "Delivered, waiting for {0} to be invoiced": "Dostavljeno, na račun še čaka: {0}"
  "Every customer has been invoiced first, so both versions agree: {0} chairs to deliver.": "Vsaki stranki ste najprej izdali račun, zato se različici ujemata. Število stolov za dostavo: {0}."
  "Everything invoiced has been delivered and everything delivered has been invoiced. Nothing to chase.": "Vse zaračunano je dostavljeno in vse dostavljeno je zaračunano. Ničesar ni treba loviti."
  "Invoice 2 chairs": "Zaračunaj 2 stola"
  "Invoiced": "Račun izdan"
  "Invoiced and delivered. Nothing left to do.": "Zaračunano in dostavljeno. Nič več ni treba storiti."
  "Invoiced in full, so the order is Completed.": "Zaračunano v celoti, zato ima naročilo status Zaključen."
  "Invoiced, waiting for {0} to be delivered": "Račun izdan, na dostavo še čaka: {0}"
  "Nothing has happened yet. The chairs are reserved for this customer and the order is waiting for you.": "Zgodilo se ni še nič. Stoli so rezervirani za to stranko in naročilo čaka na vas."
  "Nothing is waiting to be delivered, but {0} chairs have left without an invoice. Before, that showed as a puzzling {1} to deliver. Now it is a clear reminder to invoice.": "Nič ne čaka na dostavo, vendar so brez računa odšli stoli, in sicer {0}. Prej je bilo to prikazano kot begajočih {1} za dostavo. Zdaj je to jasen opomnik, da izdate račun."
  "Nothing outstanding": "Nič odprtega"
  "Now": "Zdaj"
  "Now: Status": "Zdaj: Status"
  "One sales order": "Eno naročilo"
  "Pending": "Čakajoč"
  "Qty to deliver": "Količina za dostavo"
  "Qty to invoice": "Količina, za katero je potrebno izdati račun"
  "Start again": "Začni znova"
  "The item's columns": "Stolpci artikla"
  "The order has done its job. The chairs still to be billed are now in Qty to invoice for this customer.": "Naročilo je opravilo svojo nalogo. Stoli, ki jih je treba še zaračunati, so zdaj pri tej stranki v stolpcu Količina, za katero je potrebno izdati račun."
  "The order has done its job. The chairs still to be handed over are now in Qty to deliver for this customer. The old column said Delivered, which they were not.": "Naročilo je opravilo svojo nalogo. Stoli, ki jih je treba še izročiti, so zdaj pri tej stranki v stolpcu Količina za dostavo. Stari stolpec je kazal Dostavljen, čeprav niso bili dostavljeni."
  "The order is for": "Naročilo je za"
  "There is nothing to deliver, so the old column called this order Delivered the moment it was created. Now it stays Pending until you invoice it.": "Ničesar ni treba dostaviti, zato je stari stolpec to naročilo označil kot Dostavljen takoj, ko je bilo ustvarjeno. Zdaj ostane v statusu Čakajoč, dokler zanj ne izdate računa."
  "What has happened": "Kaj se je zgodilo"
  "no column": "ni stolpca"
labels:
  "Qty to invoice": "Količina, za katero je potrebno izdati račun"
  "Customers": "Stranke"
  "Inventory Items": "Blago na zalogi"
  "Suppliers": "Dobavitelji"
  "Edit columns": "Uredi stolpce"
  "Qty to deliver": "Količina za dostavo"
  "Qty to receive": "Količina za prejem"
  "Sales Orders": "Naročila"
  "Purchase Orders": "Naročilnice"
  "Delivery Status": "Status dostave"
  "Pending": "Čakajoč"
  "Completed": "Zaključen"
  "Cancelled": "Preklican"
  "Delivered": "Dostavljen"
---
V resničnem življenju se blago pogosto premakne prej kot papirji. Stranki danes izročite stole, račun pa izdate konec meseca. Dobavitelj pripelje paleto, njegov račun pa pride teden dni pozneje.

Manager je to vedno pravilno zabeležil. Ni pa tega znal dobro *pokazati*. Ta izdaja to popravlja.

## Dva nova stolpca za blago brez računa

| Novi stolpec | Kje ga najdete | Kaj vam pove |
|---|---|---|
| `Qty to invoice` | `Customers`, `Inventory Items` | Blago ste dostavili. Računa zanj še niste izdali. |
| `Qty awaiting invoice` | `Suppliers`, `Inventory Items` | Blago ste prejeli. Dobavitelj vam računa zanj še ni izdal. |

Vklopite ju z ukazom `Edit columns`. Kliknite katerokoli številko in videli boste, katere stranke, dobavitelji in artikli stojijo za njo, s še enim klikom pa odprete same dokumente.

**Zakaj je to bolje:** prav na to blago se najraje pozabi. Zaloga, ki je odšla brez računa, je denar, ki ga še niste zahtevali. Zaloga, ki je prišla brez računa, je račun, ki je že na poti. Zdaj ima vsako od tega svojo številko, ki jo vidite na prvi pogled, in seznam, ki ga lahko postopoma uredite.

## Kar še dolgujete, ni več skrito

Doslej je Manager dostave brez računa prikazoval tako, da jih je *odštel* od stolpca `Qty to deliver`. To je lahko skrilo, kaj še dolgujete komu drugemu.

::: example
Stranki A ste izdali račun za 10 stolov in jih še niste dostavili. Stranki B ste dostavili 4 stole in zanje še niste izdali računa.

| Stolpci stola | Prej | Zdaj |
|---|---:|---:|
| `Qty to deliver` | 6 | 10 |
| `Qty to invoice` | ni stolpca | 4 |

Stranki A dolgujete 10 stolov. Kar se je zgodilo s stranko B, tega ne spremeni.
:::

Preizkusite sami. Izdajajte račune in dostavljajte v poljubnem vrstnem redu ter opazujte obe različici:

<div data-widget="uninvoiced-goods"></div>

Enako velja za dobavitelje: stolpec `Qty to receive` zdaj prikazuje vse, na kar še čakate, blago, ki je prispelo pred računom, pa se šteje posebej v stolpcu `Qty awaiting invoice`.

::: note
Če se je vrednost v stolpcu `Qty to deliver` ali `Qty to receive` po posodobitvi povečala, ni nič narobe. Razlika je bila tam ves čas. Zdaj je prikazana v novem stolpcu zraven in se ne odšteje več od skupne količine.
:::

Na vašo količino na zalogi, vrednost zaloge in vaše konte to ne vpliva. Spremenil se je le način prikaza teh količin. Navodila o [količinah, ki jih spremlja Manager](https://guides.manager.io/inventory/quantities/), pojasnijo vse.

## Naročila dobijo en sam, jasen status

Na zavihkih `Sales Orders` in `Purchase Orders` se stolpec `Delivery Status` zdaj imenuje preprosto `Status`. Če ste imeli stari stolpec vklopljen, je novi zasedel njegovo mesto.

| Status | Kaj pomeni |
|---|---|
| `Pending` | Naročilo vas še potrebuje: nekaj na njem še ni niti zaračunano niti dostavljeno |
| `Completed` | Naročilo je opravilo svojo nalogo |
| `Cancelled` | Preklicali ste ga |

Poleg tega daje boljše odgovore kot stari stolpec:

- Naročilo storitev, pri katerem ni česa dostaviti, je imelo status `Delivered` od trenutka, ko ste ga ustvarili. Zdaj ostane v statusu `Pending`, dokler zanj ne izdate računa.
- Preklicano naročilo ima zdaj status `Cancelled`.

Oglejte si razliko sami:

<div data-widget="order-status"></div>

Naročilo blaga dobi status `Completed`, takoj ko je vsaka postavka na njem zaračunana *ali* dostavljena, kar se pač zgodi prej. To se morda sliši zgodaj, vendar je namerno. Naročilo je obljuba. Ko izdate račun ali dostavite, je obljuba postala nekaj resničnega in Manager ji še naprej sledi namesto vas pri stranki: v stolpcu `Qty to deliver`, če ste najprej izdali račun, in v stolpcu `Qty to invoice`, če ste najprej dostavili. Nič se ne izmuzne.

::: action
Če ste shranili napredno poizvedbo, ki išče naročila s starim statusom `Delivered`, jo odprite in preverite, ali še vedno prikazuje to, kar pričakujete.
:::

Več v navodilih: [prodajne ponudbe in naročila](https://guides.manager.io/sales/quotes-and-orders/) ter [naročilnice](https://guides.manager.io/purchases/purchase-orders/).

## Urejenejši prevodi v 62 jezikih

Manager prevajajo prostovoljci z vsega sveta. Z leti so se nabrale drobne nepravilnosti: oznaka, ujeta v odvečne narekovaje, odvečni presledki, nekaj besed, ki so pristale v datoteki napačnega jezika.

Pregledali smo vseh 62 jezikov in to počistili. Nobeno besedilo ni bilo spremenjeno. Kjer je oznaka končala v napačnem jeziku, je prikazana v angleščini, dokler je prevajalec ne dopolni. Tudi nova oznaka `Qty awaiting invoice` je za zdaj v angleščini.

Odslej samodejno preverjanje preprečuje, da bi takšne nepravilnosti še kdaj zašle v izdajo.
