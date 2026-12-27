---
title: "Turvallisempi kirjautuminen, ja kiireiset ohjelmat hidastavat Manageria vähemmän"
description: "Uloskirjautuminen ja salasanan vaihtaminen ulottuvat nyt jokaiseen laitteeseen, jolla olet kirjautuneena. Ja kun toinen ohjelma lähettää Managerille pyyntöjä tulvimalla, nuo pyynnöt odottavat nyt vuoroaan, joten Manageria käyttävät ihmiset joutuvat odottamaan vähemmän."
strings:
  "A copy of the laptop's login": "Kopio kannettavan kirjautumisesta"
  "Before": "Ennen"
  "Change password on the office computer": "Vaihda salasana toimiston tietokoneella"
  "Every device must log in again with the new password. Before, a device that was already logged in was not affected by the reset at all.": "Jokaisella laitteella on kirjauduttava uudelleen uudella salasanalla. Ennen nollaus ei vaikuttanut lainkaan laitteeseen, joka oli jo kirjautuneena."
  "Laptop": "Kannettava"
  "Log out on the laptop": "Kirjaudu ulos kannettavalla"
  "Logged in": "Kirjautuneena"
  "Logged out": "Kirjattu ulos"
  "Now": "Nyt"
  "Office computer": "Toimiston tietokone"
  "Phone": "Puhelin"
  "Pick one of the three to see what happens to each device.": "Valitse yksi kolmesta, niin näet, mitä kullekin laitteelle tapahtuu."
  "Refused": "Hylätty"
  "Reset a forgotten password": "Nollaa unohtunut salasana"
  "Start again": "Aloita alusta"
  "Still works": "Toimii yhä"
  "The laptop is logged out either way, and your other devices are left alone. The difference is behind the scenes: before, the laptop only forgot its login, and a copy of that login would still have been accepted. Now the login itself is cancelled.": "Kannettava kirjataan ulos kummassakin tapauksessa, ja muut laitteesi jätetään rauhaan. Ero on kulissien takana: ennen kannettava vain unohti kirjautumisensa, ja kopio siitä kirjautumisesta olisi yhä hyväksytty. Nyt itse kirjautuminen mitätöidään."
  "The office computer, where you made the change, stays logged in. The laptop and the phone must log in again with the new password. Before, they simply carried on.": "Toimiston tietokone, jolla teit muutoksen, pysyy kirjautuneena. Kannettavalla ja puhelimella on kirjauduttava uudelleen uudella salasanalla. Ennen ne vain jatkoivat entiseen tapaan."
  "What do you do?": "Mitä teet?"
  "You are logged in on three devices": "Olet kirjautuneena kolmella laitteella"
labels:
  "Logout": "Kirjaudu ulos"
sourceHash: "3e71089c334a"
---
Kolme parannusta yrityksille, jotka käyttävät Manageria verkossa: pilviversiota ja palvelinversiota. Kaksi niistä tekee kirjautumisestasi turvallisempaa. Kolmannen ansiosta ihmiset joutuvat odottamaan vähemmän silloin, kun muut ohjelmat kuormittavat Manageria.

## Salasanan vaihtaminen kirjaa muut laitteesi ulos

Yleensä salasana vaihdetaan, koska epäillään jonkun muun tietävän sen. Tähän asti vaihtaminen ei vaikuttanut mitenkään niihin, jotka olivat jo kirjautuneina. He yksinkertaisesti pysyivät sisällä.

Tästä versiosta alkaen:

- **Vaihdat salasanasi**, ja sinut kirjataan ulos kaikkialta muualta. Laite, jolla teit muutoksen, pysyy kirjautuneena.
- **Nollaat unohtuneen salasanan**, ja sinut kirjataan ulos kaikkialta. Kirjaudut uudelleen sisään uudella salasanalla.

Kokeile:

<div data-widget="sessions"></div>

| Teet näin | Muut laitteet ennen | Muut laitteet nyt |
|---|---|---|
| Vaihdat salasanasi | Pysyvät kirjautuneina | Kirjataan ulos |
| Nollaat unohtuneen salasanan | Pysyvät kirjautuneina | Kirjataan ulos |

::: action
Mitään ei tarvitse määrittää. Varaudu vain siihen, että salasanan vaihtamisen jälkeen kirjaudut uudelleen sisään muilla laitteillasi.
:::

## Uloskirjautuminen kirjaa sinut todella ulos

`Logout` mitätöi nyt kirjautumisesi Managerissa itsessään, ei vain käyttämässäsi selaimessa.

Aiemmin selain unohti, että olit kirjautuneena, mutta Manager olisi yhä hyväksynyt saman kirjautumisen, jos joku olisi onnistunut kopioimaan sen. Se vaati vaivaa ja pahoja aikeita, mutta jaetulla tai lainatulla tietokoneella juuri sen haluat sulkea pois. Nyt se on suljettu pois: kun kirjaudut ulos, kyseinen kirjautuminen päättyy kaikkialla.

## Kiireiset ohjelmat hidastavat Manageria vähemmän

Moni yritys yhdistää Manageriin muita ohjelmia: verkkokaupan, joka luo laskuja, tai skriptin, joka tuo pankkitapahtumat yön aikana. Tällaiset ohjelmat voivat lähettää pyyntöjä paljon nopeammin kuin ihminen ehtii napsauttaa.

Kaksi asiaa muuttui, jotta Managerissa työskentelevät ihmiset huomaavat sitä vähemmän:

- **Ohjelmien pyynnöt odottavat vuoroaan.** Kun ohjelma lähettää enemmän pyyntöjä kuin palvelin pystyy käsittelemään kerralla, ylimääräiset pyynnöt odottavat lyhyessä jonossa. Ohjelma vain saa vastauksensa hieman myöhemmin. Manageria selaimessa käyttävät ihmiset eivät odota tuossa jonossa.
- **Ohjelmat tunnistetaan nopeammin.** Salasanan tarkistaminen on tarkoituksella hidasta, jotta salasanaa arvaamaan pyrkivä joutuisi etenemään hitaasti. Ennen ohjelma kävi tämän tarkistuksen läpi jokaisella pyynnöllä. Nyt Manager muistaa ohjelman, jonka se on jo päästänyt sisään, joten tarkistus tehdään kerran. Väärät salasanat tarkistetaan edelleen kokonaan, joka kerta.

**Miksi tällä on merkitystä:** yöllinen tuonti tai vilkas integraatio ei saa koskaan olla syy siihen, että näyttösi tuntuu hitaalta.

::: note Kehittäjille
Lähetä kourallinen pyyntöjä kerrallaan, älä satoja. Jos Manager vastaa olevansa liian kiireinen (tila ``429``), odota sekunti ja lähetä pyyntö uudelleen. Katso [API-opas](https://guides.manager.io/admin/api/).
:::
