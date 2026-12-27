---
title: "Käyttöoikeudet ovat nyt vedenpitävät"
navTitle: "Vedenpitävät käyttöoikeudet"
description: "Tietoturvapäivitys yrityksille, joilla on useampi kuin yksi käyttäjä. Kullekin käyttäjälle asettamasi rajat tarkistetaan nyt joka kerta kahteen kertaan, tulipa pyyntö Managerille mitä reittiä tahansa."
sourceHash: "ba3747cb1c78"
labels:
  "Delete": "Poista"
  "Users": "Käyttäjät"
---
Jos jaat Managerin henkilökunnan tai kirjanpitäjän kanssa, sinä päätät, mitä kukin saa nähdä ja tehdä. Tämä julkaisu varmistaa, että nuo rajat pitävät joka tilanteessa, eivät vain niissä näkymissä, joita ihmiset tavallisesti käyttävät.

Mikään ei näytä erilaiselta päivityksen jälkeen, eikä kukaan menetä pääsyä, joka hänelle on annettu.

::: action
Jos käytät palvelinversiota ja sinulla on käyttäjiä, joiden pääsyä on rajoitettu, päivitä tähän versioon. Pilviversio on jo ajan tasalla. Työpöytäversiossa on yksi käyttäjä, eikä asia koske sitä.
:::

## Mitä tiukennettiin

Kun käyttäjä ei saa tehdä jotakin, Manager ei tarjoa sitä: välilehti puuttuu tai painiketta `Delete` ei ole. Se toimii kaikille, jotka käyttävät Manageria tavalliseen tapaan.

Määrätietoisen ja teknisesti taitavan ihmisen ei kuitenkaan tarvitse käyttää painikkeita. Hän saattoi lähettää Managerille pyynnön, jota hänelle ei koskaan tarjottu. Useassa kohdassa Manager luotti puuttuvaan painikkeeseen eikä kysynyt uudelleen, oliko käyttäjällä lupa.

Nyt se kysyy aina. Ajattele sitä niin, että lippu tarkistetaan sekä lippuluukulla että ovella.

## Mikä nyt tarkistetaan joka kerta

- **Poistaminen.** Vain käyttäjät, joille olet antanut luvan poistaa, voivat poistaa. Tämä kattaa yksittäiset tietueet, usean tietueen poistamisen kerralla ja liitteiden poistamisen.
- **Luominen.** Käyttäjä, joka saa muokata olemassa olevia tietueita mutta ei luoda uusia, ei voi luoda tietuetta takaoven kautta.
- **Omalla tontilla pysyminen.** Yhdenlaisiin tietueisiin annettua oikeutta ei voi käyttää toisenlaisten muuttamiseen. Käyttäjä, joka saa muokata vain laskuja, ei pääse laskunäkymän kautta asiakkaisiin, asetuksiin eikä mihinkään muuhunkaan.
- **Katselu.** Näkymät, joita käyttäjä ei saa katsella, evätään joka muodossa, myös ne sivun osat, jotka Manager lataa erikseen.
- **Oikea yritys.** Käyttäjä voi työskennellä vain niissä yrityksissä, jotka olet hänelle määrittänyt.

Samat säännöt koskevat pääsyavaimia, joita muut ohjelmat käyttävät.

## Tarvitseeko sinun tehdä jotakin?

Lähes kaikille: päivitä, ja se on siinä.

Nyt on silti hyvä hetki avata `Users` ja käydä läpi, kuka voi tehdä mitäkin. Opas [käyttäjistä ja käyttöoikeuksista](https://guides.manager.io/admin/users-and-permissions/) käy vaihtoehdot läpi.

::: note Kehittäjille
Ohjelma, joka yhdistää Manageriin pääsyavaimella, toimii edelleen, kunhan se pysyy kyseisen pääsyavaimen oikeuksien rajoissa. Jos se lakkaa toimimasta tämän päivityksen jälkeen, se loi tai poisti tietueita, vaikka sille ei ollut annettu siihen oikeutta. Anna pääsyavaimelle sen tarvitsema oikeus. Katso [API-opas](https://guides.manager.io/admin/api/).
:::
