---
title: "Els permisos d'usuari ara s'apliquen en més llocs"
description: "Una actualització de seguretat per a les empreses amb més d'un usuari. En diversos llocs, Manager es refiava de no oferir a un usuari allò que no pot fer. Ara torna a comprovar els límits que heu fixat quan arriba la petició."
labels:
  "Delete": "Esborrar"
  "Users": "Usuaris"
sourceHash: "097f54acedef"
---
Si compartiu Manager amb el personal o amb un comptable, sou vosaltres qui decidiu què pot veure i fer cada persona. Aquesta versió tanca diverses escletxes en què aquests límits es mantenien a les pantalles que la gent fa servir normalment, però no davant d'una petició enviada directament a Manager.

Després d'actualitzar no es veu res diferent, i ningú perd l'accés que se li havia donat.

::: action
Si feu servir l'edició de servidor i teniu usuaris amb accés limitat, actualitzeu a aquesta versió. L'edició al núvol ja està al dia. L'edició d'escriptori té un sol usuari i no està afectada.
:::

## Què s'ha reforçat

Quan un usuari no té permís per fer alguna cosa, Manager no l'hi ofereix: la pestanya no hi és, o el botó `Delete` no apareix. Això funciona per a tothom qui fa servir Manager amb normalitat.

Però una persona decidida i amb certs coneixements tècnics no té per què fer servir els botons. Podia enviar a Manager una petició que mai se li havia ofert. En diversos llocs, Manager es refiava que el botó no hi era i no tornava a preguntar si l'usuari hi tenia permís.

En aquests llocs, ara ho pregunta. És com comprovar l'entrada a la porta a més de fer-ho a la taquilla.

## Què es comprova ara

- **Esborrar.** Només poden esborrar els usuaris a qui heu permès esborrar. Això inclou els registres individuals, esborrar-ne diversos alhora i treure adjunts.
- **Crear.** Un usuari que pot editar registres existents, però no crear-ne de nous, no pot crear un registre per la porta del darrere.
- **Cadascú a casa seva.** El permís per a un tipus de registre no es pot fer servir per modificar-ne un altre. Un usuari que només pot editar factures de venda no pot arribar als clients, a la configuració ni a res més a través de la pantalla de la factura.
- **Veure.** Una pantalla que un usuari no pot veure ara també es denega quan només se'n demana una part, com ara les parts d'una pàgina que Manager carrega per separat.
- **L'empresa correcta.** Un usuari només pot treballar a les empreses que li heu assignat.

Les mateixes regles s'apliquen als tokens d'accés que fan servir altres programes.

## Heu de fer alguna cosa?

Per a gairebé tothom: actualitzeu, i ja està.

Tot i així, és un bon moment per obrir `Users` i repassar qui pot fer què. La guia sobre [usuaris i permisos](https://guides.manager.io/admin/users-and-permissions/) us acompanya per les opcions.

::: note Per a desenvolupadors
Un programa que es connecta a Manager amb un token d'accés continua funcionant mentre es mantingui dins dels permisos d'aquell token. Si deixa de funcionar després d'aquesta actualització, és que creava o esborrava registres sense que se li hagués donat aquest permís. Doneu al token el permís que necessita. Consulteu [la guia de l'API](https://guides.manager.io/admin/api/).
:::
