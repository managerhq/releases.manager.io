---
title: "Ne perdez plus jamais de vue les marchandises parties avant la facture"
navTitle: "Marchandises non facturées et statut des commandes"
description: "Deux nouvelles colonnes montrent ce que vous avez livré sans l'avoir encore facturé, et ce que vous avez reçu sans qu'on vous l'ait encore facturé. Les commandes ont désormais un seul Statut, clair. Et les traductions dans 62 langues ont été remises au propre."
sourceHash: "c7ffec6f8009"
strings:
  "10 chairs (an inventory item)": "10 chaises (un item d'inventaire)"
  "10 hours of consulting": "10 heures de conseil"
  "A cancelled order now says so. Before, it was shown like any other order.": "Une commande annulée l'indique désormais. Avant, elle s'affichait comme n'importe quelle autre commande."
  "Before": "Avant"
  "Before, the {0} delivered without an invoice were taken off the {1} you still owe, leaving {2}. Now you see both facts: {1} to deliver and {0} to invoice.": "Avant, les {0} chaises livrées sans facture étaient retranchées des {1} que vous devez encore, ce qui donnait {2}. Maintenant, vous voyez les deux réalités : {1} à livrer et {0} à facturer."
  "Before: Delivery Status": "Avant : Statut de livraison"
  "Cancelled": "Annulé"
  "Chairs, and two customers": "Des chaises, et deux clients"
  "Completed": "Terminé"
  "Customer A": "Client A"
  "Customer B": "Client B"
  "Deliver 2 chairs": "Livrer 2 chaises"
  "Delivered": "Livré"
  "Delivered, waiting for {0} to be invoiced": "Livré, {0} en attente de facturation"
  "Every customer has been invoiced first, so both versions agree: {0} chairs to deliver.": "Chaque client a d'abord été facturé, donc les deux versions concordent : {0} chaises à livrer."
  "Everything invoiced has been delivered and everything delivered has been invoiced. Nothing to chase.": "Tout ce qui est facturé a été livré et tout ce qui est livré a été facturé. Rien à relancer."
  "Invoice 2 chairs": "Facturer 2 chaises"
  "Invoiced": "Facturé"
  "Invoiced and delivered. Nothing left to do.": "Facturé et livré. Il ne reste rien à faire."
  "Invoiced in full, so the order is Completed.": "Entièrement facturée, la commande est donc « Terminé »."
  "Invoiced, waiting for {0} to be delivered": "Facturé, {0} en attente de livraison"
  "Nothing has happened yet. The chairs are reserved for this customer and the order is waiting for you.": "Rien ne s'est encore passé. Les chaises sont réservées pour ce client et la commande vous attend."
  "Nothing is waiting to be delivered, but {0} chairs have left without an invoice. Before, that showed as a puzzling {1} to deliver. Now it is a clear reminder to invoice.": "Rien n'attend d'être livré, mais {0} chaises sont parties sans facture. Avant, cela donnait un déroutant {1} à livrer. Maintenant, c'est un rappel clair : il faut facturer."
  "Nothing outstanding": "Rien en suspens"
  "Now": "Maintenant"
  "Now: Status": "Maintenant : Statut"
  "One sales order": "Une commande client"
  "Pending": "En attente"
  "Qty to deliver": "Qté à livrer"
  "Qty to invoice": "Qté à facturer"
  "Start again": "Recommencer"
  "The item's columns": "Les colonnes de l'item"
  "The order has done its job. The chairs still to be billed are now in Qty to invoice for this customer.": "La commande a rempli son rôle. Les chaises qui restent à facturer figurent maintenant dans « Qté à facturer » pour ce client."
  "The order has done its job. The chairs still to be handed over are now in Qty to deliver for this customer. The old column said Delivered, which they were not.": "La commande a rempli son rôle. Les chaises qui restent à remettre figurent maintenant dans « Qté à livrer » pour ce client. L'ancienne colonne indiquait « Livré », ce qui n'était pas le cas."
  "The order is for": "La commande porte sur"
  "There is nothing to deliver, so the old column called this order Delivered the moment it was created. Now it stays Pending until you invoice it.": "Il n'y a rien à livrer : l'ancienne colonne indiquait donc « Livré » pour cette commande dès sa création. Maintenant, elle reste « En attente » jusqu'à ce que vous la facturiez."
  "What has happened": "Ce qui s'est passé"
  "no column": "pas de colonne"
labels:
  "Qty to invoice": "Qté à facturer"
  "Customers": "Clients"
  "Inventory Items": "Items d'inventaire"
  "Suppliers": "Fournisseurs"
  "Edit columns": "Modifier les colonnes"
  "Qty to deliver": "Qté à livrer"
  "Qty to receive": "Qté à recevoir"
  "Sales Orders": "Commandes clients"
  "Purchase Orders": "Bons de commande"
  "Delivery Status": "Statut de livraison"
  "Status": "Statut"
  "Pending": "En attente"
  "Completed": "Terminé"
  "Cancelled": "Annulé"
  "Delivered": "Livré"
---
Dans la vraie vie, les marchandises circulent souvent avant les papiers. Vous remettez des chaises à un client aujourd'hui et vous facturez à la fin du mois. Un fournisseur dépose une palette et sa facture suit une semaine plus tard.

Manager a toujours enregistré cela correctement. Ce qu'il faisait moins bien, c'était le *montrer*. Cette version y remédie.

## Deux nouvelles colonnes pour les marchandises sans facture

| Nouvelle colonne | Où la trouver | Ce qu'elle vous dit |
|---|---|---|
| `Qty to invoice` | `Customers`, `Inventory Items` | Vous l'avez livré. Vous ne l'avez pas encore facturé. |
| `Qty awaiting invoice` | `Suppliers`, `Inventory Items` | Vous l'avez reçu. Le fournisseur ne vous l'a pas encore facturé. |

Activez-les avec `Edit columns`. Cliquez sur un chiffre pour voir quels clients, fournisseurs et items se cachent derrière, puis cliquez encore pour ouvrir les documents eux-mêmes.

**Pourquoi c'est mieux :** ce sont précisément ces marchandises-là que l'on oublie. Du stock parti sans facture, c'est de l'argent que vous n'avez pas réclamé. Du stock arrivé sans facture, c'est une facture en chemin. Désormais, chacun a son chiffre, visible d'un coup d'œil, et sa liste, à traiter ligne par ligne.

## Ce que vous devez encore n'est plus masqué

Jusqu'ici, Manager montrait les livraisons non facturées en les *soustrayant* de `Qty to deliver`. Cela pouvait masquer ce que vous deviez encore à quelqu'un d'autre.

::: example
Vous avez facturé 10 chaises au client A et vous ne les avez pas encore livrées. Vous avez livré 4 chaises au client B et vous ne les avez pas encore facturées.

| Les colonnes de la chaise | Avant | Maintenant |
|---|---:|---:|
| `Qty to deliver` | 6 | 10 |
| `Qty to invoice` | pas de colonne | 4 |

Vous devez 10 chaises au client A. Ce qui s'est passé avec le client B n'y change rien.
:::

Essayez vous-même. Facturez et livrez dans l'ordre que vous voulez, et observez les deux versions :

<div data-widget="uninvoiced-goods"></div>

Il en va de même pour les fournisseurs : `Qty to receive` indique désormais tout ce que vous attendez encore, et les marchandises arrivées en avance sont comptées à part dans `Qty awaiting invoice`.

::: note
Si `Qty to deliver` ou `Qty to receive` a augmenté après la mise à jour, il n'y a aucun problème. La différence a toujours existé. Elle apparaît maintenant dans la nouvelle colonne voisine, au lieu d'être retranchée du total.
:::

Votre stock disponible, la valeur de votre stock et vos comptes ne sont pas touchés. Seule la présentation de ces quantités a changé. Le guide sur [les quantités que Manager suit](https://guides.manager.io/inventory/quantities/) les explique toutes.

## Les commandes ont un seul Statut, clair

Dans `Sales Orders` et `Purchase Orders`, la colonne `Delivery Status` s'appelle désormais simplement `Status`. Si vous aviez activé l'ancienne colonne, la nouvelle a pris sa place.

| Statut | Ce que cela signifie |
|---|---|
| `Pending` | La commande a encore besoin de vous : un de ses éléments n'a été ni facturé ni livré |
| `Completed` | La commande a rempli son rôle |
| `Cancelled` | Vous l'avez annulée |

Il donne aussi de meilleures réponses que l'ancienne colonne :

- Une commande de services, sans rien à livrer, affichait `Delivered` dès sa création. Elle reste désormais `Pending` jusqu'à ce que vous la facturiez.
- Une commande annulée indique maintenant `Cancelled`.

Voyez la différence par vous-même :

<div data-widget="order-status"></div>

Une commande de marchandises passe à `Completed` dès que chacun de ses articles est facturé *ou* livré, selon ce qui arrive en premier. Cela peut sembler tôt, mais c'est voulu. Une commande est une promesse. Dès que vous facturez ou livrez, la promesse est devenue quelque chose de concret, et Manager continue de la suivre pour vous au niveau du client : dans `Qty to deliver` si vous avez facturé d'abord, dans `Qty to invoice` si vous avez livré d'abord. Rien ne passe entre les mailles du filet.

::: action
Si vous avez enregistré une requête avancée qui recherche les commandes ayant l'ancien statut `Delivered`, ouvrez-la et vérifiez qu'elle affiche toujours ce que vous attendez.
:::

Pour en savoir plus, consultez les guides : [devis et commandes clients](https://guides.manager.io/sales/quotes-and-orders/) et [bons de commande](https://guides.manager.io/purchases/purchase-orders/).

## Des traductions plus soignées dans 62 langues

Manager est traduit par des bénévoles du monde entier. Au fil des années, de petits défauts s'étaient accumulés : un libellé entouré de guillemets superflus, des espaces en trop, quelques mots qui avaient atterri dans le fichier d'une autre langue.

Nous avons passé en revue les 62 langues et corrigé tout cela. Aucune formulation n'a été modifiée. Là où un libellé s'était retrouvé dans la mauvaise langue, il s'affiche en anglais jusqu'à ce qu'un traducteur le complète. Le nouveau libellé `Qty awaiting invoice` est lui aussi en anglais pour le moment.

À l'avenir, un contrôle automatique empêchera des défauts de ce genre de se glisser à nouveau dans une version.
