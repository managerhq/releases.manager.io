---
title: "Les écritures antidatées apparaissent désormais à chaque date"
navTitle: "Écritures antidatées à chaque date"
description: "Si vous saisissiez une transaction datée d'avant tout ce que contenait déjà un compte, les soldes des dates intermédiaires pouvaient ne pas en tenir compte. Ils sont désormais justes à chaque date."
sourceHash: "eb3049252941"
strings:
  "1 March": "1er mars"
  "10 January": "10 janvier"
  "15 March": "15 mars"
  "28 February": "28 février"
  "31 December": "31 décembre"
  "31 January": "31 janvier"
  "31 March": "31 mars"
  "A forgotten payment, entered late": "Un paiement oublié, saisi après coup"
  "Amount": "Montant"
  "Before the fix": "Avant la correction"
  "Date": "Date"
  "From 1 March onwards the January rent was always counted. Only earlier dates were affected.": "À partir du 1er mars, le loyer de janvier a toujours été compté. Seules les dates antérieures étaient touchées."
  "Money put into the account": "Argent versé sur le compte"
  "Nothing had happened yet on this date, so zero is right, before and now.": "Rien ne s'était encore passé à cette date : zéro est donc juste, avant comme maintenant."
  "Now": "Maintenant"
  "Rent paid (entered late)": "Loyer payé (saisi après coup)"
  "Sale received": "Vente encaissée"
  "Show the balance as at": "Afficher le solde au"
  "This date is before 1 March, which used to be the account's first day. Manager acted as if nothing could have happened that early and left the January rent out.": "Cette date est antérieure au 1er mars, qui était auparavant le premier jour du compte. Manager faisait comme si rien n'avait pu se passer aussi tôt et laissait de côté le loyer de janvier."
  "Transaction": "Transaction"
---
Une seule correction dans cette version, pour une situation rare où Manager affichait un solde auquel il manquait une transaction que vous aviez saisie.

## Ce que vous avez pu constater

Supposons que la première transaction d'un compte bancaire soit datée du 1er mars. Plus tard, vous vous souvenez d'un loyer payé le 10 janvier et vous le saisissez.

Si vous demandiez le solde à fin mars, le paiement de janvier y figurait. Si vous demandiez le solde à fin janvier, Manager affichait zéro, comme si le paiement n'existait pas.

| Solde au | Avant la correction | Maintenant |
|---|---|---|
| 31 mars | Comprend le paiement de janvier | Comprend le paiement de janvier |
| 31 janvier | Zéro | Comprend le paiement de janvier |

Choisissez une date et comparez :

<div data-widget="early-balance"></div>

Un rapport portant sur une période pouvait être faussé de la même manière, lorsque la période commençait dans cet intervalle du début.

## Qui pouvait être concerné

Uniquement si vous aviez saisi quelque chose daté *avant* la plus ancienne transaction déjà présente dans ce compte, puis consulté une date intermédiaire. Cela arrive surtout quand vous débutez avec Manager et saisissez votre historique dans le désordre, ou quand vous corrigez quelque chose d'antérieur au début de votre comptabilité.

Cela ne se limitait pas aux comptes bancaires. La même chose pouvait se produire avec n'importe quel compte, ainsi qu'avec les soldes des employés, des immobilisations corporelles et des items d'inventaire.

## Vos données ont toujours été en sécurité

Rien n'a été perdu ni mal enregistré. La transaction était enregistrée exactement comme vous l'aviez saisie. Manager tient des totaux cumulés pour que les soldes s'affichent instantanément, et l'un de ces totaux ne tenait pas compte de la nouvelle écriture pour les dates anciennes.

## Ce qui a changé

Manager compte désormais une écriture antidatée à chaque date à partir du jour dont elle est datée, et cela immédiatement. Vous n'avez rien à faire après la mise à jour.
