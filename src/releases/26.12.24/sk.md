---
title: "Používateľské povolenia sa teraz vynucujú na viac miestach"
description: "Bezpečnostná aktualizácia pre firmy s viac než jedným používateľom. Na viacerých miestach sa Manager spoliehal na to, že používateľovi neponúkne, čo robiť nesmie. Teraz obmedzenia, ktoré ste nastavili, overí znova, keď požiadavka príde."
labels:
  "Delete": "Vymazať"
  "Users": "Používatelia"
sourceHash: "097f54acedef"
---
Ak Manager zdieľate so zamestnancami alebo s účtovníkom, vy rozhodujete, čo smie každý z nich vidieť a robiť. Toto vydanie zatvára viacero medzier, pri ktorých tieto obmedzenia platili na obrazovkách, ktoré ľudia bežne používajú, ale nie pri požiadavke poslanej priamo Manageru.

Po aktualizácii nevyzerá nič inak a nikto nepríde o prístup, ktorý dostal.

::: action
Ak prevádzkujete serverovú verziu a máte používateľov s obmedzeným prístupom, aktualizujte na túto verziu. Cloudová verzia je už aktuálna. Desktopová verzia má jedného používateľa a netýka sa jej to.
:::

## Čo sa sprísnilo

Keď používateľ niečo nesmie urobiť, Manager mu to neponúkne: karta chýba alebo tam nie je tlačidlo `Delete`. Pre každého, kto používa Manager bežným spôsobom, to funguje.

Odhodlaný človek s istými technickými zručnosťami však tlačidlá používať nemusí. Mohol poslať Manageru požiadavku, ktorú mu Manager nikdy neponúkol. Na viacerých miestach sa Manager spoliehal na chýbajúce tlačidlo a znova sa nepýtal, či to používateľ smie.

Na týchto miestach sa teraz pýta. Je to ako kontrolovať lístok nielen pri pokladni, ale aj pri vstupe do sály.

## Čo sa teraz overuje

- **Mazanie.** Mazať môžu len používatelia, ktorým ste to povolili. Platí to pre jednotlivé záznamy, pre mazanie viacerých naraz aj pre odstraňovanie príloh.
- **Vytváranie.** Používateľ, ktorý smie upravovať existujúce záznamy, ale nesmie vytvárať nové, nevytvorí záznam ani zadnými dvierkami.
- **Každý vo svojej oblasti.** Povolenie pre jeden druh záznamov sa nedá použiť na zmenu iného druhu. Používateľ, ktorý smie upravovať iba predajné faktúry, sa cez obrazovku faktúry nedostane k zákazníkom, nastaveniam ani k ničomu inému.
- **Zobrazovanie.** Obrazovka, ktorú si používateľ nesmie zobraziť, je teraz odmietnutá aj vtedy, keď sa žiada iba jej časť, napríklad časti stránky, ktoré Manager načítava samostatne.
- **Správna firma.** Používateľ môže pracovať len vo firmách, ktoré ste mu pridelili.

Rovnaké pravidlá platia pre prístupové tokeny, ktoré používajú iné programy.

## Musíte niečo urobiť?

Takmer pre každého platí: aktualizujte a to je všetko.

Aj tak je to dobrá príležitosť otvoriť kartu `Users` a pozrieť si, kto čo môže robiť. Príručka o [používateľoch a povoleniach](https://guides.manager.io/admin/users-and-permissions/) vás prevedie možnosťami.

::: note Pre vývojárov
Program, ktorý sa k Manageru pripája pomocou prístupového tokenu, funguje ďalej, pokiaľ zostáva v rámci povolení tohto tokenu. Ak po tejto aktualizácii prestane fungovať, vytváral alebo mazal záznamy bez toho, aby na to dostal povolenie. Dajte tokenu povolenie, ktoré potrebuje. Pozrite si [príručku k API](https://guides.manager.io/admin/api/).
:::
