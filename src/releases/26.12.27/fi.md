---
title: "Ennen laskua liikkuneet tavarat pysyvät nyt aina näkyvissä"
navTitle: "Laskuttamattomat tavarat ja tilauksen tila"
description: "Kaksi uutta saraketta näyttää, mitä olet toimittanut mutta et vielä laskuttanut, ja mitä olet vastaanottanut mutta mistä sinua ei ole vielä laskutettu. Tilaukset saavat yhden selkeän tilan. Ja 62 kielen käännökset siistittiin."
sourceHash: "c7ffec6f8009"
strings:
  "10 chairs (an inventory item)": "10 tuolia (varastonimike)"
  "10 hours of consulting": "10 tuntia konsultointia"
  "A cancelled order now says so. Before, it was shown like any other order.": "Peruutettu tilaus kertoo sen nyt itse. Ennen se näytettiin kuin mikä tahansa muu tilaus."
  "Before": "Ennen"
  "Before, the {0} delivered without an invoice were taken off the {1} you still owe, leaving {2}. Now you see both facts: {1} to deliver and {0} to invoice.": "Ennen ilman laskua toimitetut {0} tuolia vähennettiin niistä {1} tuolista, jotka olet vielä velkaa, ja jäljelle jäi {2}. Nyt näet molemmat tiedot: toimitettavana {1} ja laskutettavana {0}."
  "Before: Delivery Status": "Ennen: Toimituksen tila"
  "Cancelled": "Peruutettu"
  "Chairs, and two customers": "Tuoleja ja kaksi asiakasta"
  "Completed": "Valmis"
  "Customer A": "Asiakas A"
  "Customer B": "Asiakas B"
  "Deliver 2 chairs": "Toimita 2 tuolia"
  "Delivered": "Toimitettu"
  "Delivered, waiting for {0} to be invoiced": "Toimitettu, laskutusta odottaa {0}"
  "Every customer has been invoiced first, so both versions agree: {0} chairs to deliver.": "Jokainen asiakas on laskutettu ensin, joten molemmat versiot näyttävät saman: toimitettavana {0} tuolia."
  "Everything invoiced has been delivered and everything delivered has been invoiced. Nothing to chase.": "Kaikki laskutettu on toimitettu ja kaikki toimitettu on laskutettu. Mitään ei tarvitse perätä."
  "Invoice 2 chairs": "Laskuta 2 tuolia"
  "Invoiced": "Laskutettu"
  "Invoiced and delivered. Nothing left to do.": "Laskutettu ja toimitettu. Mitään ei ole enää tekemättä."
  "Invoiced in full, so the order is Completed.": "Laskutettu kokonaan, joten tilauksen tila on Valmis."
  "Invoiced, waiting for {0} to be delivered": "Laskutettu, toimitusta odottaa {0}"
  "Nothing has happened yet. The chairs are reserved for this customer and the order is waiting for you.": "Mitään ei ole vielä tapahtunut. Tuolit on varattu tälle asiakkaalle, ja tilaus odottaa sinua."
  "Nothing is waiting to be delivered, but {0} chairs have left without an invoice. Before, that showed as a puzzling {1} to deliver. Now it is a clear reminder to invoice.": "Mikään ei odota toimitusta, mutta {0} tuolia on lähtenyt ilman laskua. Ennen se näkyi hämmentävänä toimitettavana määränä {1}. Nyt se on selkeä muistutus laskuttaa."
  "Nothing outstanding": "Ei mitään avoinna"
  "Now": "Nyt"
  "Now: Status": "Nyt: Tila"
  "One sales order": "Yksi myyntitilaus"
  "Pending": "Odottaa"
  "Qty to deliver": "Toimitettava määrä"
  "Qty to invoice": "Laskutettava määrä"
  "Start again": "Aloita alusta"
  "The item's columns": "Nimikkeen sarakkeet"
  "The order has done its job. The chairs still to be billed are now in Qty to invoice for this customer.": "Tilaus on tehnyt tehtävänsä. Vielä laskuttamatta olevat tuolit ovat nyt tämän asiakkaan sarakkeessa Laskutettava määrä."
  "The order has done its job. The chairs still to be handed over are now in Qty to deliver for this customer. The old column said Delivered, which they were not.": "Tilaus on tehnyt tehtävänsä. Vielä luovuttamatta olevat tuolit ovat nyt tämän asiakkaan sarakkeessa Toimitettava määrä. Vanhassa sarakkeessa luki Toimitettu, vaikka niitä ei ollut toimitettu."
  "The order is for": "Tilauksen sisältö"
  "There is nothing to deliver, so the old column called this order Delivered the moment it was created. Now it stays Pending until you invoice it.": "Toimitettavaa ei ole, joten vanha sarake antoi tälle tilaukselle tilan Toimitettu heti, kun se luotiin. Nyt tilana pysyy Odottaa, kunnes laskutat sen."
  "What has happened": "Mitä on tapahtunut"
  "no column": "ei saraketta"
labels:
  "Qty to invoice": "Laskutettava määrä"
  "Customers": "Asiakkaat"
  "Inventory Items": "Varastonimikkeet"
  "Suppliers": "Toimittajat"
  "Edit columns": "Muuta sarakkeita"
  "Qty to deliver": "Toimitettava määrä"
  "Qty to receive": "Vastaanotettava määrä"
  "Sales Orders": "Myyntitilaukset"
  "Purchase Orders": "Ostotilaukset"
  "Delivery Status": "Toimituksen tila"
  "Status": "Tila"
  "Pending": "Odottaa"
  "Completed": "Valmis"
  "Cancelled": "Peruutettu"
  "Delivered": "Toimitettu"
---
Tosielämässä tavarat liikkuvat usein ennen papereita. Annat tuolit asiakkaalle tänään ja laskutat kuun lopussa. Toimittaja tuo lavan, ja lasku seuraa viikkoa myöhemmin.

Manager on aina kirjannut tämän oikein. Sen *näyttämisessä* se ei kuitenkaan ollut hyvä. Tämä julkaisu korjaa asian.

## Kaksi uutta saraketta tavaroille, joilla ei ole laskua

| Uusi sarake | Mistä sen löytää | Mitä se kertoo |
|---|---|---|
| `Qty to invoice` | `Customers`, `Inventory Items` | Olet toimittanut tavaran. Et ole vielä laskuttanut sitä. |
| `Qty awaiting invoice` | `Suppliers`, `Inventory Items` | Olet vastaanottanut tavaran. Toimittaja ei ole vielä laskuttanut sinua. |

Ota ne käyttöön painikkeella `Edit columns`. Napsauta mitä tahansa lukua, niin näet, mitkä asiakkaat, toimittajat ja nimikkeet sen takana ovat, ja napsauta uudelleen, niin itse asiakirjat avautuvat.

**Miksi tämä on parempi:** juuri nämä tavarat unohtuvat. Varastosta ilman laskua lähtenyt tavara on rahaa, jota et ole vielä pyytänyt. Ilman laskua saapunut tavara on lasku, joka on tulossa. Nyt kummallakin on luku, jonka näet yhdellä silmäyksellä, ja luettelo, jonka voit käydä läpi.

## Se, mitä olet vielä velkaa, ei enää jää piiloon

Tähän asti Manager näytti laskuttamattomat toimitukset *vähentämällä* ne sarakkeesta `Qty to deliver`. Se saattoi peittää sen, mitä olit vielä velkaa jollekulle toiselle.

::: example
Laskutit asiakkaalta A 10 tuolia etkä ole vielä toimittanut niitä. Toimitit asiakkaalle B 4 tuolia etkä ole vielä laskuttanut niitä.

| Tuolin sarakkeet | Ennen | Nyt |
|---|---:|---:|
| `Qty to deliver` | 6 | 10 |
| `Qty to invoice` | ei saraketta | 4 |

Olet velkaa asiakkaalle A 10 tuolia. Se, mitä asiakkaan B kanssa tapahtui, ei muuta sitä.
:::

Kokeile itse. Laskuta ja toimita missä järjestyksessä tahansa ja seuraa molempia versioita:

<div data-widget="uninvoiced-goods"></div>

Sama koskee toimittajia: `Qty to receive` näyttää nyt kaiken, mitä vielä odotat, ja etuajassa saapuneet tavarat lasketaan erikseen sarakkeeseen `Qty awaiting invoice`.

::: note
Jos `Qty to deliver` tai `Qty to receive` kasvoi päivityksen jälkeen, mikään ei ole vialla. Ero on aina ollut olemassa. Nyt se näytetään viereisessä uudessa sarakkeessa eikä sitä vähennetä kokonaismäärästä.
:::

Tämä ei vaikuta varastosaldoosi, varastosi arvoon eikä tileihisi. Vain tapa, jolla nämä määrät esitetään, muuttui. Opas [Managerin seuraamista määristä](https://guides.manager.io/inventory/quantities/) selittää ne kaikki.

## Tilaukset saavat yhden selkeän tilan

Näkymissä `Sales Orders` ja `Purchase Orders` sarake `Delivery Status` on nyt yksinkertaisesti `Status`. Jos vanha sarake oli sinulla käytössä, uusi on tullut sen tilalle.

| Tila | Mitä se tarkoittaa |
|---|---|
| `Pending` | Tilaus tarvitsee vielä sinua: jotakin siinä ei ole laskutettu eikä toimitettu |
| `Completed` | Tilaus on tehnyt tehtävänsä |
| `Cancelled` | Peruutit sen |

Se antaa myös parempia vastauksia kuin vanha sarake:

- Palvelutilaus, jossa ei ole mitään toimitettavaa, näytti ennen tilaa `Delivered` heti luomishetkestä alkaen. Nyt sen tilana pysyy `Pending`, kunnes laskutat sen.
- Peruutetun tilauksen tilana on nyt `Cancelled`.

Katso ero itse:

<div data-widget="order-status"></div>

Tavaratilauksen tila on `Completed` heti, kun jokainen sen nimike on laskutettu *tai* toimitettu, kumpi vain tapahtuu ensin. Se voi kuulostaa aikaiselta, mutta se on tarkoituksellista. Tilaus on lupaus. Kun laskutat tai toimitat, lupauksesta on tullut jotakin todellista, ja Manager seuraa sitä puolestasi asiakkaan kohdalla: sarakkeessa `Qty to deliver`, jos laskutit ensin, ja sarakkeessa `Qty to invoice`, jos toimitit ensin. Mikään ei pääse livahtamaan ohi.

::: action
Jos olet tallentanut tarkennetun haun, joka etsii tilauksia vanhalla tilalla `Delivered`, avaa se ja tarkista, että se näyttää edelleen sen, mitä odotat.
:::

Lisää oppaissa: [myyntitarjoukset ja -tilaukset](https://guides.manager.io/sales/quotes-and-orders/) sekä [ostotilaukset](https://guides.manager.io/purchases/purchase-orders/).

## Siistimmät käännökset 62 kielellä

Manageria kääntävät vapaaehtoiset eri puolilla maailmaa. Vuosien varrella oli kertynyt pieniä kauneusvirheitä: ylimääräisiin lainausmerkkeihin kääritty nimi, ylimääräisiä välilyöntejä ja muutama sana, joka oli päätynyt väärän kielen tiedostoon.

Kävimme läpi kaikki 62 kieltä ja siivosimme nämä pois. Yhtään sanamuotoa ei muutettu. Jos nimi oli päätynyt väärälle kielelle, se näytetään englanniksi, kunnes kääntäjä täydentää sen. Myös uusi nimi `Qty awaiting invoice` on toistaiseksi englanniksi.

Tästä eteenpäin automaattinen tarkistus estää tällaisia kauneusvirheitä pääsemästä julkaisuun uudelleen.
