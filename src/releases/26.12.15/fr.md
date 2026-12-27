---
title: "Des connexions plus sûres, et des programmes très actifs qui ralentissent moins Manager"
description: "Se déconnecter et changer de mot de passe agissent désormais sur tous les appareils où vous êtes connecté. Et lorsqu'un autre programme envoie à Manager une avalanche de requêtes, ces requêtes passent désormais chacune à leur tour, si bien que les personnes qui utilisent Manager sont moins retardées."
strings:
  "A copy of the laptop's login": "Une copie de la connexion du portable"
  "Before": "Avant"
  "Change password on the office computer": "Changer le mot de passe sur l'ordinateur du bureau"
  "Every device must log in again with the new password. Before, a device that was already logged in was not affected by the reset at all.": "Chaque appareil doit se reconnecter avec le nouveau mot de passe. Avant, la réinitialisation n'avait aucun effet sur un appareil déjà connecté."
  "Laptop": "Portable"
  "Log out on the laptop": "Se déconnecter sur le portable"
  "Logged in": "Connecté"
  "Logged out": "Déconnecté"
  "Now": "Maintenant"
  "Office computer": "Ordinateur du bureau"
  "Phone": "Téléphone"
  "Pick one of the three to see what happens to each device.": "Choisissez l'une des trois actions pour voir ce qui arrive à chaque appareil."
  "Refused": "Refusée"
  "Reset a forgotten password": "Réinitialiser un mot de passe oublié"
  "Start again": "Recommencer"
  "Still works": "Fonctionne encore"
  "The laptop is logged out either way, and your other devices are left alone. The difference is behind the scenes: before, the laptop only forgot its login, and a copy of that login would still have been accepted. Now the login itself is cancelled.": "Dans les deux cas, le portable est déconnecté et vos autres appareils ne sont pas touchés. La différence se joue en coulisses : avant, le portable oubliait seulement sa connexion, et une copie de cette connexion aurait encore été acceptée. Maintenant, c'est la connexion elle-même qui est annulée."
  "The office computer, where you made the change, stays logged in. The laptop and the phone must log in again with the new password. Before, they simply carried on.": "L'ordinateur du bureau, où vous avez fait le changement, reste connecté. Le portable et le téléphone doivent se reconnecter avec le nouveau mot de passe. Avant, ils continuaient comme si de rien n'était."
  "What do you do?": "Que faites-vous ?"
  "You are logged in on three devices": "Vous êtes connecté sur trois appareils"
labels:
  "Logout": "Déconnexion"
sourceHash: "3e71089c334a"
---
Trois améliorations pour les entreprises qui utilisent Manager en ligne : l'édition Cloud et l'édition serveur. Deux rendent votre connexion plus sûre. La troisième fait que les personnes sont moins retardées pendant que d'autres programmes sollicitent Manager.

## Changer de mot de passe déconnecte vos autres appareils

En général, on change de mot de passe parce qu'on craint que quelqu'un d'autre le connaisse. Jusqu'ici, ce changement n'avait aucun effet sur une personne déjà connectée. Elle restait tout simplement connectée.

À partir de cette version :

- **Changez votre mot de passe**, et vous êtes déconnecté partout ailleurs. L'appareil sur lequel vous avez fait le changement reste connecté.
- **Réinitialisez un mot de passe oublié**, et vous êtes déconnecté partout. Vous vous reconnectez avec le nouveau mot de passe.

Essayez :

<div data-widget="sessions"></div>

| Ce que vous faites | Les autres appareils, avant | Les autres appareils, maintenant |
|---|---|---|
| Changer votre mot de passe | Restent connectés | Déconnectés |
| Réinitialiser un mot de passe oublié | Restent connectés | Déconnectés |

::: action
Rien à configurer. Attendez-vous simplement à devoir vous reconnecter sur vos autres appareils après avoir changé votre mot de passe.
:::

## Se déconnecter vous déconnecte vraiment

`Logout` annule désormais votre connexion dans Manager lui-même, et plus seulement dans le navigateur que vous utilisez.

Auparavant, le navigateur oubliait que vous étiez connecté, mais Manager aurait encore accepté cette même connexion si quelqu'un avait réussi à la copier. Il fallait pour cela des efforts et de mauvaises intentions, mais sur un ordinateur partagé ou emprunté, c'est exactement ce que l'on veut exclure. C'est maintenant exclu : dès que vous vous déconnectez, cette connexion est terminée partout.

## Les programmes très actifs ralentissent moins Manager

Beaucoup d'entreprises relient d'autres logiciels à Manager : une boutique en ligne qui crée des factures, un script qui importe les transactions bancaires pendant la nuit. Ces programmes peuvent envoyer des requêtes bien plus vite qu'une personne ne clique.

Deux choses ont changé pour que les personnes qui travaillent dans Manager le ressentent moins :

- **Les requêtes des programmes passent chacune à leur tour.** Quand un programme en envoie plus que le serveur ne peut en traiter à la fois, les requêtes en trop patientent dans une courte file d'attente. Le programme reçoit simplement ses réponses un peu plus tard. Les personnes qui utilisent Manager dans un navigateur n'attendent pas dans cette file.
- **Les programmes sont reconnus plus vite.** La vérification d'un mot de passe est volontairement lente, pour ralentir quiconque essaie de le deviner. Un programme subissait cette vérification à chaque requête. Désormais, Manager se souvient d'un programme qu'il a déjà laissé entrer, et la vérification n'est faite qu'une fois. Les mots de passe erronés sont toujours vérifiés entièrement, à chaque fois.

**Pourquoi c'est important :** une importation nocturne ou une intégration très active ne devrait jamais être la raison pour laquelle votre écran vous paraît lent.

::: note Pour les développeurs
Envoyez quelques requêtes à la fois, pas des centaines. Si Manager répond qu'il est trop occupé (statut ``429``), attendez une seconde et renvoyez la requête. Voir [le guide de l'API](https://guides.manager.io/admin/api/).
:::
