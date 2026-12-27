---
title: "Misstu aldrei sjónar á vörum sem fóru af stað á undan reikningnum"
navTitle: "Óreikningsfærðar vörur og staða pantana"
description: "Tveir nýir dálkar sýna hvað þú hefur afhent en ekki enn reikningsfært, og hvað þú hefur tekið við en ekki enn fengið reikning fyrir. Pantanir fá eina skýra stöðu. Og tekið var til í þýðingunum á 62 tungumálum."
sourceHash: "c7ffec6f8009"
strings:
  "10 chairs (an inventory item)": "10 stólar (birgðavara)"
  "10 hours of consulting": "10 klukkustundir af ráðgjöf"
  "A cancelled order now says so. Before, it was shown like any other order.": "Nú sést á pöntun að hætt var við hana. Áður var hún sýnd eins og hver önnur pöntun."
  "Before": "Áður"
  "Before, the {0} delivered without an invoice were taken off the {1} you still owe, leaving {2}. Now you see both facts: {1} to deliver and {0} to invoice.": "Áður var talan {0}, það sem var afhent án reiknings, dregin frá tölunni {1}, því sem þú átt enn eftir að afhenda, svo eftir stóð {2}. Nú sérðu hvort tveggja: {1} til afhendingar og {0} til reikningsfærslu."
  "Before: Delivery Status": "Áður: Staða afhendingar"
  "Cancelled": "Hætt við"
  "Chairs, and two customers": "Stólar og tveir viðskiptamenn"
  "Completed": "Lokið"
  "Customer A": "Viðskiptamaður A"
  "Customer B": "Viðskiptamaður B"
  "Deliver 2 chairs": "Afhenda 2 stóla"
  "Delivered": "Afhent"
  "Delivered, waiting for {0} to be invoiced": "Afhent, {0} bíða reikningsfærslu"
  "Every customer has been invoiced first, so both versions agree: {0} chairs to deliver.": "Allir viðskiptamenn fengu reikning fyrst, svo báðar útgáfur eru sammála: {0} stólar til afhendingar."
  "Everything invoiced has been delivered and everything delivered has been invoiced. Nothing to chase.": "Allt sem var reikningsfært hefur verið afhent og allt sem var afhent hefur verið reikningsfært. Ekkert sem þarf að reka á eftir."
  "Invoice 2 chairs": "Reikningsfæra 2 stóla"
  "Invoiced": "Reikningsfært"
  "Invoiced and delivered. Nothing left to do.": "Reikningsfært og afhent. Ekkert eftir að gera."
  "Invoiced in full, so the order is Completed.": "Reikningsfært að fullu, svo staða pöntunarinnar er Lokið."
  "Invoiced, waiting for {0} to be delivered": "Reikningsfært, {0} bíða afhendingar"
  "Nothing has happened yet. The chairs are reserved for this customer and the order is waiting for you.": "Ekkert hefur gerst enn. Stólarnir eru fráteknir fyrir þennan viðskiptamann og pöntunin bíður eftir þér."
  "Nothing is waiting to be delivered, but {0} chairs have left without an invoice. Before, that showed as a puzzling {1} to deliver. Now it is a clear reminder to invoice.": "Ekkert bíður afhendingar, en {0} stólar hafa farið út án reiknings. Áður birtist það sem torskilin tala, {1} til afhendingar. Nú er það skýr áminning um að reikningsfæra."
  "Nothing outstanding": "Ekkert útistandandi"
  "Now": "Núna"
  "Now: Status": "Núna: Staða"
  "One sales order": "Ein sölupöntun"
  "Pending": "Í bið"
  "Qty to deliver": "Magn afhenda"
  "Qty to invoice": "Magn reikningsfæra"
  "Start again": "Byrja aftur"
  "The item's columns": "Dálkar vörunnar"
  "The order has done its job. The chairs still to be billed are now in Qty to invoice for this customer.": "Pöntunin hefur gegnt sínu hlutverki. Stólarnir sem á eftir að rukka fyrir eru nú í dálkinum Magn reikningsfæra hjá þessum viðskiptamanni."
  "The order has done its job. The chairs still to be handed over are now in Qty to deliver for this customer. The old column said Delivered, which they were not.": "Pöntunin hefur gegnt sínu hlutverki. Stólarnir sem á eftir að afhenda eru nú í dálkinum Magn afhenda hjá þessum viðskiptamanni. Í gamla dálkinum stóð Afhent, sem þeir voru ekki."
  "The order is for": "Í pöntuninni eru"
  "There is nothing to deliver, so the old column called this order Delivered the moment it was created. Now it stays Pending until you invoice it.": "Ekkert er til að afhenda, svo í gamla dálkinum stóð Afhent við þessa pöntun um leið og hún var stofnuð. Nú stendur áfram Í bið þar til þú reikningsfærir hana."
  "What has happened": "Hvað hefur gerst"
  "no column": "enginn dálkur"
labels:
  "Qty to invoice": "Magn reikningsfæra"
  "Customers": "Viðskiptamenn"
  "Inventory Items": "Birgðir"
  "Suppliers": "Birgjar"
  "Edit columns": "Breyta dálkum"
  "Qty to deliver": "Magn afhenda"
  "Qty to receive": "Magn til móttöku"
  "Sales Orders": "Sölupantanir"
  "Purchase Orders": "Innkaupapantanir"
  "Delivery Status": "Staða afhendingar"
  "Status": "Staða"
  "Pending": "Í bið"
  "Completed": "Lokið"
  "Cancelled": "Hætt við"
  "Delivered": "Afhent"
---
Í raunveruleikanum fara vörur oft af stað á undan pappírunum. Þú afhendir viðskiptamanni stóla í dag og reikningsfærir í lok mánaðarins. Birgir skilar af sér vörubretti og reikningurinn hans kemur viku seinna.

Manager hefur alltaf skráð þetta rétt. Það sem gekk síður var að *sýna* það. Þessi útgáfa bætir úr því.

## Tveir nýir dálkar fyrir vörur án reiknings

| Nýr dálkur | Hvar hann er | Hvað hann segir þér |
|---|---|---|
| `Qty to invoice` | `Customers`, `Inventory Items` | Þú afhentir vöruna. Þú hefur ekki reikningsfært hana enn. |
| `Qty awaiting invoice` | `Suppliers`, `Inventory Items` | Þú tókst við vörunni. Birgirinn hefur ekki sent þér reikning enn. |

Kveiktu á þeim með `Edit columns`. Smelltu á hvaða tölu sem er til að sjá hvaða viðskiptamenn, birgjar og vörur standa á bak við hana, og smelltu aftur til að opna sjálf skjölin.

**Af hverju þetta er betra:** þetta eru einmitt vörurnar sem gleymast. Vörur sem fóru út án reiknings eru peningar sem þú hefur ekki beðið um. Vörur sem komu inn án reiknings eru reikningur á leiðinni. Nú á hvort um sig sína tölu sem þú getur litið á í fljótu bragði og lista sem þú getur unnið þig í gegnum.

## Það sem þú átt enn eftir að afhenda er ekki lengur falið

Hingað til sýndi Manager óreikningsfærðar afhendingar með því að *draga* þær frá í dálkinum `Qty to deliver`. Það gat falið það sem þú áttir enn eftir að afhenda einhverjum öðrum.

::: example
Þú reikningsfærðir 10 stóla á viðskiptamann A og hefur ekki afhent þá enn. Þú afhentir viðskiptamanni B 4 stóla og hefur ekki reikningsfært þá enn.

| Dálkar stólsins | Áður | Núna |
|---|---:|---:|
| `Qty to deliver` | 6 | 10 |
| `Qty to invoice` | enginn dálkur | 4 |

Þú skuldar viðskiptamanni A 10 stóla. Það sem gerðist hjá viðskiptamanni B breytir því ekki.
:::

Prófaðu þetta upp á eigin spýtur. Reikningsfærðu og afhentu í hvaða röð sem er og fylgstu með báðum útgáfum:

<div data-widget="uninvoiced-goods"></div>

Sama gildir um birgja: dálkurinn `Qty to receive` sýnir nú allt sem þú bíður enn eftir, og vörur sem komu snemma eru taldar sérstaklega í dálkinum `Qty awaiting invoice`.

::: note
Ef talan í `Qty to deliver` eða `Qty to receive` hækkaði eftir uppfærsluna er ekkert að. Mismunurinn var alltaf til staðar. Nú er hann sýndur í nýja dálkinum við hliðina en ekki dreginn frá heildartölunni.
:::

Þetta hefur engin áhrif á birgðastöðuna þína, birgðaverðmætið eða bókhaldslyklana. Aðeins framsetningin á þessum magntölum breyttist. Leiðbeiningarnar um [magntölurnar sem Manager heldur utan um](https://guides.manager.io/inventory/quantities/) útskýra þær allar.

## Pantanir fá eina skýra stöðu

Í `Sales Orders` og `Purchase Orders` heitir dálkurinn `Delivery Status` nú einfaldlega `Status`. Ef þú varst með kveikt á gamla dálkinum hefur sá nýi tekið við af honum.

| Staða | Hvað hún þýðir |
|---|---|
| `Pending` | Pöntunin þarf enn á þér að halda: eitthvað á henni hefur hvorki verið reikningsfært né afhent |
| `Completed` | Pöntunin hefur gegnt sínu hlutverki |
| `Cancelled` | Þú hættir við hana |

Nýi dálkurinn gefur líka betri svör en sá gamli gerði:

- Pöntun á þjónustu, þar sem ekkert er til að afhenda, sýndi áður `Delivered` frá því augnabliki sem þú stofnaðir hana. Nú stendur áfram `Pending` þar til þú reikningsfærir hana.
- Pöntun sem hætt var við sýnir nú `Cancelled`.

Sjáðu muninn með eigin augum:

<div data-widget="order-status"></div>

Pöntun á vörum fær stöðuna `Completed` um leið og hver vara á henni er reikningsfærð *eða* afhent, hvort sem gerist á undan. Það kann að hljóma snemmt en er með ráðum gert. Pöntun er loforð. Um leið og þú reikningsfærir eða afhendir er loforðið orðið að einhverju raunverulegu, og Manager heldur áfram að fylgjast með því fyrir þig undir viðskiptamanninum: í dálkinum `Qty to deliver` ef þú reikningsfærðir fyrst, í dálkinum `Qty to invoice` ef þú afhentir fyrst. Ekkert fellur milli skips og bryggju.

::: action
Ef þú vistaðir síu sem leitar að pöntunum með gömlu stöðuna `Delivered` skaltu opna hana og ganga úr skugga um að hún sýni enn það sem þú býst við.
:::

Meira í leiðbeiningunum: [tilboð og sölupantanir](https://guides.manager.io/sales/quotes-and-orders/) og [innkaupapantanir](https://guides.manager.io/purchases/purchase-orders/).

## Snyrtilegri þýðingar á 62 tungumálum

Manager er þýtt af sjálfboðaliðum um allan heim. Með árunum höfðu smávægilegir hnökrar safnast upp: heiti innan í óþörfum gæsalöppum, aukabil, nokkur orð sem höfðu lent í skrá rangs tungumáls.

Við fórum í gegnum öll 62 tungumálin og hreinsuðum þetta upp. Engu orðalagi var breytt. Þar sem heiti hafði lent í röngu tungumáli er það sýnt á ensku þar til þýðandi fyllir það út. Nýja heitið `Qty awaiting invoice` er líka á ensku í bili.

Héðan í frá kemur sjálfvirk athugun í veg fyrir að hnökrar af þessu tagi rati aftur inn í útgáfu.
