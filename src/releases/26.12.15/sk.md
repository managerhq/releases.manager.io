---
title: "Bezpečnejšie prihlásenie a vyťažené programy spomaľujú Manager menej"
description: "Odhlásenie a zmena hesla sa teraz prejavia na každom zariadení, na ktorom ste prihlásení. A keď iný program zahltí Manager požiadavkami, tieto požiadavky teraz čakajú, kým na ne príde rad, takže ľudí, ktorí s Managerom pracujú, to zdržiava menej."
strings:
  "A copy of the laptop's login": "Kópia prihlásenia z notebooku"
  "Before": "Predtým"
  "Change password on the office computer": "Zmeniť heslo na počítači v kancelárii"
  "Every device must log in again with the new password. Before, a device that was already logged in was not affected by the reset at all.": "Každé zariadenie sa musí znova prihlásiť novým heslom. Predtým sa obnovenie hesla zariadenia, ktoré už bolo prihlásené, vôbec nedotklo."
  "Laptop": "Notebook"
  "Log out on the laptop": "Odhlásiť sa na notebooku"
  "Logged in": "Prihlásené"
  "Logged out": "Odhlásené"
  "Now": "Teraz"
  "Office computer": "Počítač v kancelárii"
  "Phone": "Telefón"
  "Pick one of the three to see what happens to each device.": "Vyberte jednu z troch možností a uvidíte, čo sa stane s každým zariadením."
  "Refused": "Odmietnuté"
  "Reset a forgotten password": "Obnoviť zabudnuté heslo"
  "Start again": "Začať odznova"
  "Still works": "Stále funguje"
  "The laptop is logged out either way, and your other devices are left alone. The difference is behind the scenes: before, the laptop only forgot its login, and a copy of that login would still have been accepted. Now the login itself is cancelled.": "Notebook je odhlásený tak či tak a ostatné zariadenia zostanú nedotknuté. Rozdiel je v zákulisí: predtým notebook svoje prihlásenie len zabudol a kópia tohto prihlásenia by bola stále prijatá. Teraz sa zruší samotné prihlásenie."
  "The office computer, where you made the change, stays logged in. The laptop and the phone must log in again with the new password. Before, they simply carried on.": "Počítač v kancelárii, na ktorom ste zmenu urobili, zostane prihlásený. Notebook a telefón sa musia znova prihlásiť novým heslom. Predtým jednoducho pokračovali ďalej."
  "What do you do?": "Čo urobíte?"
  "You are logged in on three devices": "Ste prihlásení na troch zariadeniach"
labels:
  "Logout": "Odhlásiť sa"
sourceHash: "3e71089c334a"
---
Tri vylepšenia pre firmy, ktoré používajú Manager online, teda cloudovú alebo serverovú verziu. Dve z nich robia vaše prihlásenie bezpečnejším. Tretie znamená, že ľudí to zdržiava menej, keď Manager práve zamestnávajú iné programy.

## Zmena hesla vás odhlási na ostatných zariadeniach

Heslo si najčastejšie meníme vtedy, keď sa obávame, že ho pozná niekto ďalší. Doteraz však zmena hesla nijako nezasiahla toho, kto už bol prihlásený. Jednoducho zostal dnu.

Od tejto verzie:

- **Zmeníte si heslo** a všade inde vás Manager odhlási. Zariadenie, na ktorom ste zmenu urobili, zostane prihlásené.
- **Obnovíte zabudnuté heslo** a Manager vás odhlási všade. Znova sa prihlásite novým heslom.

Vyskúšajte si to:

<div data-widget="sessions"></div>

| Čo urobíte | Ostatné zariadenia predtým | Ostatné zariadenia teraz |
|---|---|---|
| Zmeníte si heslo | Zostanú prihlásené | Odhlásené |
| Obnovíte zabudnuté heslo | Zostanú prihlásené | Odhlásené |

::: action
Netreba nič nastavovať. Len počítajte s tým, že po zmene hesla sa na ostatných zariadeniach prihlásite znova.
:::

## Odhlásenie vás naozaj odhlási

Voľba `Logout` teraz zruší vaše prihlásenie priamo v Manageri, nielen v prehliadači, ktorý práve používate.

Predtým prehliadač zabudol, že ste prihlásení, ale Manager by to isté prihlásenie stále prijal, keby sa ho niekomu podarilo skopírovať. Vyžadovalo si to námahu a zlý úmysel, no na spoločnom alebo požičanom počítači chcete vylúčiť práve toto. Teraz je to vylúčené: len čo sa odhlásite, toto prihlásenie prestane platiť všade.

## Vyťažené programy spomaľujú Manager menej

Mnohé firmy prepájajú Manager s iným softvérom: s e-shopom, ktorý vytvára faktúry, alebo so skriptom, ktorý v noci importuje bankové transakcie. Takéto programy dokážu posielať požiadavky oveľa rýchlejšie, než človek stíha klikať.

Zmenili sa dve veci, aby to ľudia pracujúci v Manageri pociťovali menej:

- **Požiadavky od programov čakajú, kým na ne príde rad.** Keď program pošle viac požiadaviek, než server zvládne naraz, tie navyše počkajú v krátkom rade. Program jednoducho dostane odpovede o chvíľu neskôr. Ľudia, ktorí používajú Manager v prehliadači, v tomto rade nečakajú.
- **Programy sa rozpoznajú rýchlejšie.** Overenie hesla je zámerne pomalé, aby spomalilo každého, kto by sa ho pokúšal uhádnuť. Program týmto overením predtým prechádzal pri každej jednej požiadavke. Teraz si Manager zapamätá program, ktorý už raz vpustil, takže overenie prebehne iba raz. Nesprávne heslá sa stále overujú v plnom rozsahu, zakaždým.

**Prečo je to dôležité:** nočný import ani vyťažené prepojenie by nikdy nemali byť dôvodom, prečo sa vám obrazovka zdá pomalá.

::: note Pre vývojárov
Posielajte niekoľko požiadaviek naraz, nie stovky. Ak Manager odpovie, že je príliš zaneprázdnený (stav ``429``), počkajte sekundu a pošlite požiadavku znova. Pozrite si [príručku k API](https://guides.manager.io/admin/api/).
:::
