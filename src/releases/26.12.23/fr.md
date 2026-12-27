---
title: "Une entreprise réparée s'ouvre tout de suite"
navTitle: "Une entreprise réparée s'ouvre tout de suite"
description: "Après la mise à niveau ou la réparation d'un fichier d'entreprise, Manager pouvait continuer d'afficher l'ancienne erreur jusqu'à ce que vous le redémarriez. Désormais, l'entreprise s'ouvre, tout simplement."
sourceHash: "209551868144"
labels:
  "Upgrade": "Mettre à niveau"
  "Corrupt Database": "Base de données corrompue"
---
Une petite correction pour un moment déjà bien assez stressant.

## Ce qui se passait avant

Très rarement, Manager ne peut pas ouvrir une entreprise telle quelle et propose de la remettre en état :

- Le fichier est dans un ancien format, issu d'une génération précédente de Manager. Vous voyez un bouton `Upgrade`.
- Le fichier est endommagé, par exemple après un problème de disque. Vous voyez `Corrupt Database` et, lorsque c'est possible, un bouton `Repair`.

Vous cliquiez sur le bouton, Manager faisait le travail, puis vous montrait de nouveau le même écran d'erreur. On aurait dit que l'opération avait échoué.

Ce n'était pas le cas. Votre entreprise avait bien été mise à niveau ou réparée. Manager continuait seulement d'afficher ce qu'il avait vu un instant plus tôt, et cela tant que vous ne l'aviez pas fermé puis redémarré.

## Ce qui se passe maintenant

Quand la mise à niveau ou la réparation est terminée, Manager examine de nouveau le fichier. L'entreprise s'ouvre tout de suite.

**Pourquoi c'est important :** quand une réparation semble échouer, on recommence, ou l'on va chercher une ancienne sauvegarde dont on n'avait pas besoin. Désormais, ce que vous voyez correspond à ce qui s'est réellement passé.

Rien ne change pour une entreprise qui s'ouvre normalement, c'est-à-dire presque toutes, presque tout le temps. Une réparation doit rester votre dernier recours, pas votre plan : le guide sur les [sauvegardes](https://guides.manager.io/admin/backup/) montre comment être à l'abri.
