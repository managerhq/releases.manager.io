---
title: "Els apunts amb data endarrerida ara surten a totes les dates"
navTitle: "Apunts endarrerits a totes les dates"
description: "Si introduíeu una transacció amb una data anterior a tot el que ja hi havia en un compte, els saldos de les dates intermèdies podien no incloure-la. Ara són correctes a totes les dates."
sourceHash: "eb3049252941"
strings:
  "1 March": "1 de març"
  "10 January": "10 de gener"
  "15 March": "15 de març"
  "28 February": "28 de febrer"
  "31 December": "31 de desembre"
  "31 January": "31 de gener"
  "31 March": "31 de març"
  "A forgotten payment, entered late": "Un pagament oblidat, introduït tard"
  "Amount": "Quantitat"
  "Before the fix": "Abans de la correcció"
  "Date": "Data"
  "From 1 March onwards the January rent was always counted. Only earlier dates were affected.": "A partir de l'1 de març, el lloguer de gener sempre es comptava. Només es veien afectades les dates anteriors."
  "Money put into the account": "Diners ingressats al compte"
  "Nothing had happened yet on this date, so zero is right, before and now.": "En aquesta data encara no havia passat res, de manera que zero és correcte, abans i ara."
  "Now": "Ara"
  "Rent paid (entered late)": "Lloguer pagat (introduït tard)"
  "Sale received": "Venda cobrada"
  "Show the balance as at": "Mostra el saldo a data de"
  "This date is before 1 March, which used to be the account's first day. Manager acted as if nothing could have happened that early and left the January rent out.": "Aquesta data és anterior a l'1 de març, que abans era el primer dia del compte. Manager feia com si no hagués pogut passar res tan aviat i deixava fora el lloguer de gener."
  "Transaction": "Transacció"
---
Una sola correcció en aquesta versió, per a una situació poc freqüent en què Manager mostrava un saldo al qual faltava una transacció que havíeu introduït.

## Què podíeu haver vist

Posem que la primera transacció d'un compte bancari té data de l'1 de març. Més endavant recordeu un pagament de lloguer del 10 de gener i l'introduïu.

Si demanàveu el saldo a final de març, el pagament de gener hi era. Si demanàveu el saldo a final de gener, Manager mostrava zero, com si el pagament no existís.

| Saldo a data de | Abans de la correcció | Ara |
|---|---|---|
| 31 de març | Inclou el pagament de gener | Inclou el pagament de gener |
| 31 de gener | Zero | Inclou el pagament de gener |

Trieu una data i compareu:

<div data-widget="early-balance"></div>

Un informe d'un període podia estar equivocat de la mateixa manera, quan el període començava en aquell tram inicial.

## Qui s'hi podia trobar

Només si introduíeu alguna cosa amb data *anterior* a la transacció més antiga que ja hi havia en aquell compte, i després miràveu una data intermèdia. Això passa sobretot quan sou nous a Manager i introduïu el vostre historial desordenadament, o quan corregiu alguna cosa d'abans que comencessin els vostres llibres.

No es limitava als comptes bancaris. Podia passar el mateix amb qualsevol compte, i amb els saldos dels treballadors, dels actius fixos i dels articles d'inventari.

## Les vostres dades sempre han estat segures

No s'ha perdut res ni s'ha desat res malament. La transacció es va desar exactament com la vau introduir. Manager manté uns totals acumulats perquè els saldos apareguin a l'instant, i un d'aquests totals passava per alt l'apunt nou a les dates primerenques.

## Què ha canviat

Ara Manager compta un apunt amb data endarrerida a totes les dates a partir del dia que porta, de seguida. No heu de fer res després d'actualitzar.
