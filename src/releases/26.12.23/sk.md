---
title: "Opravená firma sa otvorí hneď"
navTitle: "Opravená firma sa otvorí hneď"
description: "Keď Manager upgradoval alebo opravil súbor firmy, mohol ďalej zobrazovať starú chybu, kým ste ho nereštartovali. Teraz sa firma jednoducho otvorí."
sourceHash: "209551868144"
labels:
  "Upgrade": "Upgradovať"
  "Corrupt Database": "Poškodená databáza"
---
Malá oprava pre chvíľu, ktorá je už aj tak dosť stresujúca.

## Čo sa dialo predtým

Veľmi zriedkavo sa stane, že Manager nedokáže firmu otvoriť v stave, v akom je, a ponúkne nápravu:

- Súbor je v starom formáte zo staršej generácie Managera. Zobrazí sa tlačidlo `Upgrade`.
- Súbor je poškodený, napríklad po probléme s diskom. Zobrazí sa hlásenie `Corrupt Database` a tam, kde je to možné, aj tlačidlo `Repair`.

Klikli ste na tlačidlo, Manager urobil svoju prácu a potom vám znova ukázal tú istú obrazovku s chybou. Vyzeralo to, akoby sa náprava nepodarila.

Podarila sa. Vaša firma bola správne upgradovaná alebo opravená. Manager len ďalej zobrazoval to, čo videl o chvíľu skôr, a robil to dovtedy, kým ste ho nezavreli a nespustili znova.

## Čo sa deje teraz

Keď sa upgrade alebo oprava dokončí, Manager sa na súbor pozrie nanovo. Firma sa otvorí hneď.

**Prečo je to dôležité:** keď sa zdá, že oprava zlyhala, ľudia to skúšajú znova alebo siahnu po starej zálohe, ktorú vôbec nepotrebovali. Teraz to, čo vidíte, zodpovedá tomu, čo sa naozaj stalo.

Pre firmu, ktorá sa otvára normálne, sa nič nemení, a to sú takmer všetky firmy takmer vždy. Oprava by aj naďalej mala byť vašou poslednou možnosťou, nie vaším plánom: príručka o [zálohách](https://guides.manager.io/admin/backup/) ukazuje, ako sa poistiť.
