---
title: "Uporabniške pravice se zdaj uveljavljajo na več mestih kot prej"
description: "Varnostna posodobitev za podjeme z več kot enim uporabnikom. Na več mestih se je Manager zanašal na to, da uporabniku ne ponudi tistega, česar ne sme početi. Zdaj omejitve, ki ste jih določili, preveri še enkrat, ko zahteva prispe."
labels:
  "Delete": "Zbriši"
  "Users": "Uporabniki"
sourceHash: "097f54acedef"
---
Če Manager delite z zaposlenimi ali računovodjo, vi odločate, kaj sme vsak od njih videti in početi. Ta izdaja zapira več vrzeli, pri katerih so te omejitve držale na zaslonih, ki jih ljudje običajno uporabljajo, ne pa tudi pri zahtevi, poslani neposredno Managerju.

Po posodobitvi ni nič videti drugače in nihče ne izgubi dostopa, ki ste mu ga dodelili.

::: action
Če uporabljate strežniško različico in imate uporabnike z omejenim dostopom, posodobite na to različico. Oblačna različica je že posodobljena. Namizna različica ima enega uporabnika in je to ne zadeva.
:::

## Kaj smo zaostrili

Kadar uporabnik nečesa ne sme storiti, mu Manager tega ne ponudi: zavihka ni ali pa ni gumba `Delete`. To deluje za vse, ki Manager uporabljajo na običajen način.

Toda odločnemu človeku z nekaj tehničnega znanja gumbov ni treba uporabljati. Managerju je lahko poslal zahtevo, ki mu je Manager nikoli ni ponudil. Na več mestih se je Manager zanašal na to, da gumba ni, in ni še enkrat vprašal, ali uporabnik to sme.

Na teh mestih zdaj vpraša. Predstavljajte si, da se vstopnica ne preveri le pri blagajni, ampak tudi pri vhodu v dvorano.

## Kaj se zdaj preveri

- **Brisanje.** Brišejo lahko samo uporabniki, ki ste jim brisanje dovolili. To velja za posamezne zapise, za brisanje več zapisov hkrati in za odstranjevanje prilog.
- **Ustvarjanje.** Uporabnik, ki sme urejati obstoječe zapise, ne sme pa ustvarjati novih, zapisa ne more ustvariti skozi stranska vrata.
- **Vsak na svojem področju.** Pravice za eno vrsto zapisov ni mogoče uporabiti za spreminjanje druge vrste. Uporabnik, ki sme urejati samo izdane račune, prek zaslona računa ne more do strank, nastavitev ali česarkoli drugega.
- **Ogled.** Zaslon, ki si ga uporabnik ne sme ogledati, je zdaj zavrnjen tudi, kadar je zahtevan le njegov del, na primer deli strani, ki jih Manager naloži posebej.
- **Pravi podjem.** Uporabnik lahko dela samo v podjemih, ki ste mu jih dodelili.

Enaka pravila veljajo za dostopne žetone, ki jih uporabljajo drugi programi.

## Ali morate kaj storiti?

Za skoraj vse velja: posodobite in to je vse.

Kljub temu je to dober trenutek, da odprete zavihek `Users` in pregledate, kdo lahko kaj počne. Navodila za [uporabnike in pravice](https://guides.manager.io/admin/users-and-permissions/) vas vodijo skozi možnosti.

::: note Za razvijalce
Program, ki se z Managerjem povezuje z dostopnim žetonom, deluje naprej, dokler ostaja znotraj pravic tega žetona. Če po tej posodobitvi preneha delovati, je ustvarjal ali brisal zapise, ne da bi za to dobil pravico. Žetonu dodelite pravico, ki jo potrebuje. Oglejte si [navodila za API](https://guides.manager.io/admin/api/).
:::
