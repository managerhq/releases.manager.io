---
title: "Enne arvet liikunud kaup ei kao enam silmist"
navTitle: "Arveta kaup ja tellimuse staatus"
description: "Kaks uut veergu näitavad, mida olete tarninud, kuid mille eest pole veel arvet esitanud, ja mida olete kätte saanud, kuid mille eest pole teile veel arvet esitatud. Tellimused saavad ühe selge staatuse. Ja 62 keele tõlked said korrastatud."
sourceHash: "c7ffec6f8009"
strings:
  "10 chairs (an inventory item)": "10 tooli (laoartikkel)"
  "10 hours of consulting": "10 tundi nõustamist"
  "A cancelled order now says so. Before, it was shown like any other order.": "Tühistatud tellimuse juures on see nüüd ka kirjas. Varem näidati seda nagu iga teist tellimust."
  "Before": "Enne"
  "Before, the {0} delivered without an invoice were taken off the {1} you still owe, leaving {2}. Now you see both facts: {1} to deliver and {0} to invoice.": "Varem arvati arveta tarnitud {0} tooli maha {1} toolist, mida te veel võlgnete, ja järele jäi {2}. Nüüd näete mõlemat: tarnida on {1} ja arve tuleb esitada {0} eest."
  "Before: Delivery Status": "Enne: Tarnestaatus"
  "Cancelled": "Tühistatud"
  "Chairs, and two customers": "Toolid ja kaks klienti"
  "Completed": "Lõpetatud"
  "Customer A": "Klient A"
  "Customer B": "Klient B"
  "Deliver 2 chairs": "Tarni 2 tooli"
  "Delivered": "Kohale toimetatud"
  "Delivered, waiting for {0} to be invoiced": "Tarnitud, arvet ootab {0}"
  "Every customer has been invoiced first, so both versions agree: {0} chairs to deliver.": "Igale kliendile on enne esitatud arve, seega näitavad mõlemad versioonid sama: tarnida on {0} tooli."
  "Everything invoiced has been delivered and everything delivered has been invoiced. Nothing to chase.": "Kõik, mille eest on arve esitatud, on tarnitud, ja kõige tarnitu eest on arve esitatud. Midagi pole vaja taga ajada."
  "Invoice 2 chairs": "Esita arve 2 tooli eest"
  "Invoiced": "Arve esitatud"
  "Invoiced and delivered. Nothing left to do.": "Arve esitatud ja kaup tarnitud. Midagi pole enam teha."
  "Invoiced in full, so the order is Completed.": "Arve on esitatud täies mahus, seega on tellimuse staatus Lõpetatud."
  "Invoiced, waiting for {0} to be delivered": "Arve esitatud, tarnimist ootab {0}"
  "Nothing has happened yet. The chairs are reserved for this customer and the order is waiting for you.": "Veel pole midagi juhtunud. Toolid on sellele kliendile reserveeritud ja tellimus ootab teid."
  "Nothing is waiting to be delivered, but {0} chairs have left without an invoice. Before, that showed as a puzzling {1} to deliver. Now it is a clear reminder to invoice.": "Tarnimist ei oota midagi, kuid {0} tooli on lahkunud ilma arveta. Varem näidati seda mõistatusliku tarnitava kogusena {1}. Nüüd on see selge meeldetuletus arve esitada."
  "Nothing outstanding": "Midagi pole lahtist"
  "Now": "Nüüd"
  "Now: Status": "Nüüd: Staatus"
  "One sales order": "Üks müügitellimus"
  "Pending": "Ootel"
  "Qty to deliver": "Kogus saatmiseks"
  "Qty to invoice": "Kogus arvele"
  "Start again": "Alusta uuesti"
  "The item's columns": "Artikli veerud"
  "The order has done its job. The chairs still to be billed are now in Qty to invoice for this customer.": "Tellimus on oma töö teinud. Toolid, mille eest tuleb veel arve esitada, on nüüd selle kliendi veerus Kogus arvele."
  "The order has done its job. The chairs still to be handed over are now in Qty to deliver for this customer. The old column said Delivered, which they were not.": "Tellimus on oma töö teinud. Toolid, mis tuleb veel üle anda, on nüüd selle kliendi veerus Kogus saatmiseks. Vana veerg ütles Kohale toimetatud, kuigi seda need ei olnud."
  "The order is for": "Tellimuse sisu"
  "There is nothing to deliver, so the old column called this order Delivered the moment it was created. Now it stays Pending until you invoice it.": "Tarnida pole midagi, seega andis vana veerg sellele tellimusele kohe loomise hetkel staatuse Kohale toimetatud. Nüüd jääb staatuseks Ootel, kuni esitate arve."
  "What has happened": "Mis on juhtunud"
  "no column": "veergu pole"
labels:
  "Qty to invoice": "Kogus arvele"
  "Customers": "Kliendid"
  "Inventory Items": "Laoartiklid"
  "Suppliers": "Tarnijad"
  "Edit columns": "Muuda veerge"
  "Qty to deliver": "Kogus saatmiseks"
  "Qty to receive": "Kogus saada"
  "Sales Orders": "Müügitellimused"
  "Purchase Orders": "Ostutellimused"
  "Delivery Status": "Tarnestaatus"
  "Status": "Staatus"
  "Pending": "Ootel"
  "Completed": "Lõpetatud"
  "Cancelled": "Tühistatud"
  "Delivered": "Kohale toimetatud"
---
Päriselus liigub kaup sageli enne pabereid. Annate toolid kliendile üle täna ja esitate arve kuu lõpus. Tarnija toob kaubaaluse kohale ja tema arve tuleb nädal hiljem.

Manager on seda alati õigesti kirja pannud. Hästi ei tulnud tal aga välja selle *näitamine*. See väljalase teeb selle korda.

## Kaks uut veergu arveta kauba jaoks

| Uus veerg | Kust selle leiab | Mida see ütleb |
|---|---|---|
| `Qty to invoice` | `Customers`, `Inventory Items` | Olete kauba tarninud. Arvet pole te veel esitanud. |
| `Qty awaiting invoice` | `Suppliers`, `Inventory Items` | Olete kauba kätte saanud. Tarnija pole teile veel arvet esitanud. |

Lülitage need sisse nupuga `Edit columns`. Klõpsake mis tahes arvul, et näha, millised kliendid, tarnijad ja artiklid selle taga on, ja klõpsake uuesti, et avada dokumendid ise.

**Miks see on parem:** just see kaup kipubki ununema. Arveta lahkunud kaup on raha, mida te pole veel küsinud. Arveta saabunud kaup on arve, mis on teel. Nüüd on kummalgi arv, millele saab pilgu heita, ja nimekiri, mille saab läbi käia.

## See, mida te veel võlgnete, ei jää enam varju

Seni näitas Manager arveta tarneid nii, et *lahutas* need veerust `Qty to deliver`. See võis varjata, mida te kellelegi teisele veel võlgnesite.

::: example
Esitasite kliendile A arve 10 tooli eest ega ole neid veel tarninud. Kliendile B tarnisite 4 tooli ega ole nende eest veel arvet esitanud.

| Tooli veerud | Enne | Nüüd |
|---|---:|---:|
| `Qty to deliver` | 6 | 10 |
| `Qty to invoice` | veergu pole | 4 |

Te võlgnete kliendile A 10 tooli. See, mis juhtus kliendiga B, seda ei muuda.
:::

Proovige ise. Esitage arveid ja tarnige mis tahes järjekorras ning jälgige mõlemat versiooni:

<div data-widget="uninvoiced-goods"></div>

Sama kehtib tarnijate kohta: `Qty to receive` näitab nüüd kõike, mida te veel ootate, ja varem saabunud kaup loetakse eraldi kokku veerus `Qty awaiting invoice`.

::: note
Kui `Qty to deliver` või `Qty to receive` pärast uuendamist suurenes, pole midagi valesti. See vahe oli alati olemas. Nüüd näidatakse seda kõrvalolevas uues veerus, mitte ei arvata kogusummast maha.
:::

Teie laoseisu, lao väärtust ega kontosid see ei mõjuta. Muutus ainult see, kuidas neid koguseid näidatakse. Juhend [koguste kohta, mida Manager jälgib](https://guides.manager.io/inventory/quantities/), selgitab neid kõiki.

## Tellimused saavad ühe selge staatuse

Vaadetes `Sales Orders` ja `Purchase Orders` on veeru `Delivery Status` nimi nüüd lihtsalt `Status`. Kui vana veerg oli teil sisse lülitatud, on uus selle asemele tulnud.

| Staatus | Mida see tähendab |
|---|---|
| `Pending` | Tellimus vajab veel teie tähelepanu: midagi sellel on nii arveta kui ka tarnimata |
| `Completed` | Tellimus on oma töö teinud |
| `Cancelled` | Te tühistasite selle |

See annab ka paremaid vastuseid kui vana veerg:

- Teenuste tellimus, kus pole midagi tarnida, näitas varem staatust `Delivered` juba loomise hetkest. Nüüd jääb selle staatuseks `Pending`, kuni esitate arve.
- Tühistatud tellimuse staatus on nüüd `Cancelled`.

Vaadake erinevust ise:

<div data-widget="order-status"></div>

Kaubatellimuse staatus on `Completed` kohe, kui iga selle artikli eest on arve esitatud *või* artikkel tarnitud, olenevalt sellest, kumb juhtub enne. See võib tunduda vara, aga nii ongi mõeldud. Tellimus on lubadus. Kui esitate arve või tarnite, on lubadusest saanud midagi päris, ja Manager jälgib seda teie eest edasi kliendi juures: veerus `Qty to deliver`, kui esitasite enne arve, ja veerus `Qty to invoice`, kui tarnisite enne. Miski ei jää kahe silma vahele.

::: action
Kui olete salvestanud detailse päringu, mis otsib tellimusi vana staatusega `Delivered`, avage see ja kontrollige, kas see näitab endiselt seda, mida ootate.
:::

Rohkem juhendites: [müügipakkumised ja -tellimused](https://guides.manager.io/sales/quotes-and-orders/) ning [ostutellimused](https://guides.manager.io/purchases/purchase-orders/).

## Korrastatud tõlked 62 keeles

Manageri tõlgivad vabatahtlikud üle kogu maailma. Aastate jooksul oli kogunenud väikseid iluvigu: mõni silt oli sattunud liigsete jutumärkide vahele, kuskil oli üleliigseid tühikuid ja mõni sõna oli maandunud vale keele failis.

Käisime kõik 62 keelt läbi ja tegime need korda. Ühtegi sõnastust ei muudetud. Kui mõni silt oli sattunud valesse keelde, näidatakse seda inglise keeles, kuni tõlkija selle ära täidab. Ka uus silt `Qty awaiting invoice` on esialgu inglise keeles.

Edaspidi hoiab automaatne kontroll ära, et sellised iluvead uuesti mõnda väljalaskesse satuksid.
