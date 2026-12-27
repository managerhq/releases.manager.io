---
title: "Popravljen podjem se odpre takoj"
navTitle: "Popravljen podjem se odpre takoj"
description: "Ko je Manager nadgradil ali popravil datoteko podjema, je lahko še naprej prikazoval staro napako, dokler ga niste znova zagnali. Zdaj se podjem preprosto odpre."
sourceHash: "209551868144"
labels:
  "Upgrade": "Nadgradi"
  "Corrupt Database": "Spremenjena podatkovna baza"
---
Majhen popravek za trenutek, ki je že sam po sebi dovolj stresen.

## Kaj se je dogajalo prej

Zelo redko se zgodi, da Manager podjema ne more odpreti takšnega, kot je, in ponudi, da ga popravi:

- Datoteka je v stari obliki iz prejšnje generacije Managerja. Prikaže se gumb `Upgrade`.
- Datoteka je poškodovana, na primer po težavi z diskom. Prikaže se sporočilo `Corrupt Database` in, kjer je to mogoče, gumb `Repair`.

Kliknili ste gumb, Manager je opravil delo, nato pa vam znova prikazal isti zaslon z napako. Videti je bilo, kot da popravilo ni uspelo.

Pa je uspelo. Vaš podjem je bil pravilno nadgrajen ali popravljen. Manager je le še naprej prikazoval tisto, kar je videl trenutek prej, in to počel, dokler ga niste zaprli in znova zagnali.

## Kaj se zgodi zdaj

Ko se nadgradnja ali popravilo konča, si Manager datoteko ogleda na novo. Podjem se odpre takoj.

**Zakaj je to pomembno:** ko je videti, da popravilo ni uspelo, ljudje poskusijo znova ali posežejo po stari varnostni kopiji, ki je sploh niso potrebovali. Zdaj se to, kar vidite, ujema s tem, kar se je res zgodilo.

Za podjem, ki se odpre normalno, se nič ne spremeni, in takšni so skoraj vsi, skoraj vedno. Popravilo naj bo še naprej vaš izhod v sili in ne vaš načrt: navodila za [varnostne kopije](https://guides.manager.io/admin/backup/) pokažejo, kako se zavarujete.
