---
title: "Korjattu yritys avautuu heti"
navTitle: "Korjattu yritys avautuu heti"
description: "Kun Manager oli päivittänyt tai korjannut yritystiedoston, se saattoi näyttää vanhaa virhettä, kunnes käynnistit sen uudelleen. Nyt yritys yksinkertaisesti avautuu."
sourceHash: "209551868144"
labels:
  "Upgrade": "Päivittää"
  "Corrupt Database": "Vahingoittunut tietokanta"
---
Pieni korjaus hetkeen, joka on jo muutenkin tarpeeksi stressaava.

## Mitä ennen tapahtui

Hyvin harvoin Manager ei pysty avaamaan yritystä sellaisenaan ja tarjoutuu korjaamaan sen:

- Tiedosto on vanhassa muodossa, joka on peräisin Managerin aiemmalta sukupolvelta. Näet painikkeen `Upgrade`.
- Tiedosto on vahingoittunut, esimerkiksi levyongelman jälkeen. Näet ilmoituksen `Corrupt Database` ja, jos mahdollista, painikkeen `Repair`.

Napsautit painiketta, Manager teki työn ja näytti sitten saman virhenäytön uudelleen. Näytti siltä, että korjaus oli epäonnistunut.

Ei ollut. Yrityksesi päivitettiin tai korjattiin oikein. Manager vain näytti edelleen sitä, mitä se oli nähnyt hetkeä aiemmin, ja jatkoi niin, kunnes suljit sen ja käynnistit sen uudelleen.

## Mitä nyt tapahtuu

Kun päivitys tai korjaus valmistuu, Manager katsoo tiedostoa uusin silmin. Yritys avautuu heti.

**Miksi tällä on merkitystä:** kun korjaus näyttää epäonnistuvan, ihmiset yrittävät uudelleen tai tarttuvat vanhaan varmuuskopioon, jota he eivät olisi tarvinneet. Nyt se, mitä näet, vastaa sitä, mitä oikeasti tapahtui.

Mikään ei muutu yritykselle, joka avautuu normaalisti, eli lähes kaikille, lähes aina. Korjauksen pitäisi silti olla viimeinen keinosi eikä suunnitelmasi: [varmuuskopioiden](https://guides.manager.io/admin/backup/) opas näyttää, miten varmistat selustasi.
