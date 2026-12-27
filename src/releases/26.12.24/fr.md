---
title: "Les autorisations des utilisateurs sont désormais appliquées à davantage d'endroits"
description: "Une mise à jour de sécurité pour les entreprises qui comptent plusieurs utilisateurs. À plusieurs endroits, Manager comptait sur le fait de ne pas proposer à un utilisateur ce qu'il n'a pas le droit de faire. Il vérifie désormais de nouveau les limites que vous avez fixées lorsque la requête arrive."
labels:
  "Delete": "Supprimer"
  "Users": "Utilisateurs"
sourceHash: "097f54acedef"
---
Si vous partagez Manager avec votre personnel ou un comptable, c'est vous qui décidez de ce que chacun peut voir et faire. Cette version comble plusieurs failles où ces limites tenaient sur les écrans que l'on utilise d'ordinaire, mais pas face à une requête envoyée directement à Manager.

Rien ne change d'aspect après la mise à jour, et personne ne perd un accès qui lui a été accordé.

::: action
Si vous utilisez l'édition serveur et que certains utilisateurs ont un accès limité, passez à cette version. L'édition Cloud est déjà à jour. L'édition de bureau n'a qu'un seul utilisateur et n'est pas concernée.
:::

## Ce qui a été renforcé

Quand un utilisateur n'a pas le droit de faire quelque chose, Manager ne le lui propose pas : l'onglet est absent, ou le bouton `Delete` n'est pas là. Cela suffit pour toutes les personnes qui utilisent Manager normalement.

Mais une personne déterminée, avec quelques compétences techniques, n'est pas obligée de passer par les boutons. Elle pouvait envoyer à Manager une requête qu'il ne lui avait jamais proposée. À plusieurs endroits, Manager se fiait à l'absence du bouton et ne redemandait pas si l'utilisateur en avait le droit.

À ces endroits, il le demande désormais. C'est comme contrôler le billet à l'entrée de la salle, et pas seulement au guichet.

## Ce qui est maintenant vérifié

- **La suppression.** Seuls les utilisateurs que vous avez autorisés à supprimer peuvent supprimer. Cela vaut pour un enregistrement seul, pour la suppression de plusieurs enregistrements à la fois et pour le retrait de pièces jointes.
- **La création.** Un utilisateur qui peut modifier des enregistrements existants, mais pas en créer de nouveaux, ne peut pas créer un enregistrement par une porte dérobée.
- **Chacun dans son domaine.** L'autorisation accordée pour un type d'enregistrement ne peut pas servir à en modifier un autre. Un utilisateur qui ne peut modifier que les factures de vente ne peut atteindre ni les clients, ni les paramètres, ni quoi que ce soit d'autre en passant par l'écran des factures.
- **L'affichage.** Un écran qu'un utilisateur n'a pas le droit d'afficher est désormais refusé aussi lorsqu'une partie seulement en est demandée, comme les parties d'une page que Manager charge séparément.
- **La bonne entreprise.** Un utilisateur ne peut travailler que dans les entreprises que vous lui avez attribuées.

Les mêmes règles s'appliquent aux jetons d'accès utilisés par d'autres programmes.

## Avez-vous quelque chose à faire ?

Pour presque tout le monde : mettez à jour, et c'est tout.

C'est tout de même une bonne occasion d'ouvrir `Users` et de passer en revue qui peut faire quoi. Le guide sur [les utilisateurs et les autorisations](https://guides.manager.io/admin/users-and-permissions/) présente les options une à une.

::: note Pour les développeurs
Un programme qui se connecte à Manager avec un jeton d'accès continue de fonctionner tant qu'il reste dans les limites des autorisations de ce jeton. S'il cesse de fonctionner après cette mise à jour, c'est qu'il créait ou supprimait des enregistrements sans en avoir reçu l'autorisation. Donnez au jeton l'autorisation dont il a besoin. Voir [le guide de l'API](https://guides.manager.io/admin/api/).
:::
