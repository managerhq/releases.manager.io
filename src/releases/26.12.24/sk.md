---
title: "Používateľské povolenia sú teraz nepriestrelné"
navTitle: "Nepriestrelné používateľské povolenia"
description: "Bezpečnostná aktualizácia pre firmy s viac než jedným používateľom. Obmedzenia, ktoré nastavíte každému používateľovi, sa teraz zakaždým overujú dvakrát, nech sa požiadavka dostane do Managera akoukoľvek cestou."
sourceHash: "ba3747cb1c78"
labels:
  "Delete": "Vymazať"
  "Users": "Používatelia"
---
Ak Manager zdieľate so zamestnancami alebo s účtovníkom, vy rozhodujete, čo smie každý z nich vidieť a robiť. Toto vydanie zaručuje, že tieto obmedzenia platia v každej situácii, nielen na obrazovkách, ktoré ľudia bežne používajú.

Po aktualizácii nevyzerá nič inak a nikto nepríde o prístup, ktorý dostal.

::: action
Ak prevádzkujete serverovú verziu a máte používateľov s obmedzeným prístupom, aktualizujte na túto verziu. Cloudová verzia je už aktuálna. Desktopová verzia má jedného používateľa a netýka sa jej to.
:::

## Čo sa sprísnilo

Keď používateľ niečo nesmie urobiť, Manager mu to neponúkne: karta chýba alebo tam nie je tlačidlo `Delete`. Pre každého, kto používa Manager bežným spôsobom, to funguje.

Odhodlaný človek s istými technickými zručnosťami však tlačidlá používať nemusí. Mohol poslať Manageru požiadavku, ktorú mu Manager nikdy neponúkol. Na viacerých miestach sa Manager spoliehal na chýbajúce tlačidlo a znova sa nepýtal, či to používateľ smie.

Teraz sa pýta vždy. Je to ako kontrolovať lístok nielen pri pokladni, ale aj pri vstupe do sály.

## Čo sa teraz overuje zakaždým

- **Mazanie.** Mazať môžu len používatelia, ktorým ste to povolili. Platí to pre jednotlivé záznamy, pre mazanie viacerých naraz aj pre odstraňovanie príloh.
- **Vytváranie.** Používateľ, ktorý smie upravovať existujúce záznamy, ale nesmie vytvárať nové, nevytvorí záznam ani zadnými dvierkami.
- **Každý vo svojej oblasti.** Povolenie pre jeden druh záznamov sa nedá použiť na zmenu iného druhu. Používateľ, ktorý smie upravovať iba predajné faktúry, sa cez obrazovku faktúry nedostane k zákazníkom, nastaveniam ani k ničomu inému.
- **Zobrazovanie.** Obrazovky, ktoré si používateľ nesmie zobraziť, sú odmietnuté v každej podobe vrátane častí stránky, ktoré Manager načítava samostatne.
- **Správna firma.** Používateľ môže pracovať len vo firmách, ktoré ste mu pridelili.

Rovnaké pravidlá platia pre prístupové tokeny, ktoré používajú iné programy.

## Musíte niečo urobiť?

Takmer pre každého platí: aktualizujte a to je všetko.

Aj tak je to dobrá príležitosť otvoriť kartu `Users` a pozrieť si, kto čo môže robiť. Príručka o [používateľoch a povoleniach](https://guides.manager.io/admin/users-and-permissions/) vás prevedie možnosťami.

::: note Pre vývojárov
Program, ktorý sa k Manageru pripája pomocou prístupového tokenu, funguje ďalej, pokiaľ zostáva v rámci povolení tohto tokenu. Ak po tejto aktualizácii prestane fungovať, vytváral alebo mazal záznamy bez toho, aby na to dostal povolenie. Dajte tokenu povolenie, ktoré potrebuje. Pozrite si [príručku k API](https://guides.manager.io/admin/api/).
:::
