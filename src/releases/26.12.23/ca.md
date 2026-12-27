---
title: "Una empresa reparada s'obre de seguida"
navTitle: "L'empresa reparada s'obre de seguida"
description: "Després que Manager actualitzés o reparés el fitxer d'una empresa, podia continuar mostrant l'error antic fins que el reiniciàveu. Ara l'empresa simplement s'obre."
sourceHash: "209551868144"
labels:
  "Upgrade": "Actualitzar"
  "Corrupt Database": "Base de dades corrupta"
---
Una petita correcció per a un moment que ja és prou estressant.

## Què passava abans

Molt de tant en tant, Manager no pot obrir una empresa tal com està i s'ofereix a arreglar-la:

- El fitxer és en un format antic, d'una generació anterior de Manager. Veieu un botó `Upgrade`.
- El fitxer està malmès, per exemple després d'un problema de disc. Veieu `Corrupt Database` i, quan és possible, un botó `Repair`.

Fèieu clic al botó, Manager feia la feina i tot seguit us tornava a mostrar la mateixa pantalla d'error. Semblava que l'arranjament havia fallat.

No havia fallat. La vostra empresa s'havia actualitzat o reparat correctament. Manager simplement continuava mostrant el que havia vist un moment abans, i ho feia fins que el tancàveu i el tornàveu a obrir.

## Què passa ara

Quan l'actualització o la reparació acaba, Manager torna a mirar el fitxer des de zero. L'empresa s'obre de seguida.

**Per què és important:** quan sembla que una reparació ha fallat, la gent ho torna a provar o recorre a una còpia de seguretat antiga que no li calia. Ara el que veieu coincideix amb el que ha passat de debò.

No canvia res per a una empresa que s'obre amb normalitat, que són gairebé totes, gairebé sempre. Una reparació ha de continuar sent el vostre últim recurs i no el vostre pla: la guia sobre [còpies de seguretat](https://guides.manager.io/admin/backup/) explica com estar coberts.
