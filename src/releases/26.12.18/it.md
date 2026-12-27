---
title: "Le registrazioni retrodatate ora compaiono a ogni data"
navTitle: "Registrazioni retrodatate a ogni data"
description: "Se inserivi una transazione con una data precedente a tutto ciò che era già presente in un conto, i saldi alle date intermedie potevano non includerla. Ora sono corretti a ogni data."
sourceHash: "eb3049252941"
strings:
  "1 March": "1º marzo"
  "10 January": "10 gennaio"
  "15 March": "15 marzo"
  "28 February": "28 febbraio"
  "31 December": "31 dicembre"
  "31 January": "31 gennaio"
  "31 March": "31 marzo"
  "A forgotten payment, entered late": "Un pagamento dimenticato, inserito in ritardo"
  "Amount": "Importo"
  "Before the fix": "Prima della correzione"
  "Date": "Data"
  "From 1 March onwards the January rent was always counted. Only earlier dates were affected.": "Dal 1º marzo in poi l'affitto di gennaio è sempre stato conteggiato. Il problema riguardava solo le date precedenti."
  "Money put into the account": "Denaro versato sul conto"
  "Nothing had happened yet on this date, so zero is right, before and now.": "A questa data non era ancora successo nulla, quindi zero è corretto, prima come ora."
  "Now": "Ora"
  "Rent paid (entered late)": "Affitto pagato (inserito in ritardo)"
  "Sale received": "Incasso di una vendita"
  "Show the balance as at": "Mostra il saldo al"
  "This date is before 1 March, which used to be the account's first day. Manager acted as if nothing could have happened that early and left the January rent out.": "Questa data è precedente al 1º marzo, che prima era il primo giorno del conto. Manager si comportava come se così presto non potesse essere successo nulla e lasciava fuori l'affitto di gennaio."
  "Transaction": "Transazione"
---
Una sola correzione in questa versione, per una situazione rara in cui Manager mostrava un saldo a cui mancava una transazione che avevi inserito.

## Che cosa potresti aver visto

Supponiamo che la prima transazione di un conto bancario sia datata 1º marzo. Più tardi ti ricordi di un pagamento dell'affitto del 10 gennaio e lo inserisci.

Chiedevi il saldo a fine marzo, e il pagamento di gennaio c'era. Chiedevi il saldo a fine gennaio, e Manager mostrava zero, come se il pagamento non esistesse.

| Saldo al | Prima della correzione | Ora |
|---|---|---|
| 31 marzo | Include il pagamento di gennaio | Include il pagamento di gennaio |
| 31 gennaio | Zero | Include il pagamento di gennaio |

Scegli una data e confronta:

<div data-widget="early-balance"></div>

Un rendiconto relativo a un periodo poteva essere sbagliato allo stesso modo, quando il periodo iniziava in quel tratto iniziale.

## Chi poteva imbattersi nel problema

Solo chi inseriva qualcosa con una data *precedente* alla transazione più vecchia già presente in quel conto, e poi guardava una data intermedia. Succede soprattutto quando hai appena iniziato a usare Manager e inserisci lo storico non in ordine, oppure quando correggi qualcosa di anteriore all'inizio della tua contabilità.

Non riguardava solo i conti bancari. Lo stesso poteva succedere con qualsiasi conto, e con i saldi di dipendenti, immobilizzazioni e articoli di inventario.

## I tuoi dati sono sempre stati al sicuro

Nulla è andato perso né è stato salvato in modo errato. La transazione veniva salvata esattamente come l'avevi inserita. Manager tiene dei totali progressivi perché i saldi compaiano all'istante, e a uno di quei totali sfuggiva la nuova registrazione per le date più vecchie.

## Che cosa è cambiato

Ora Manager conteggia subito una registrazione retrodatata a ogni data, a partire dal giorno a cui è datata. Dopo l'aggiornamento non devi fare nulla.
