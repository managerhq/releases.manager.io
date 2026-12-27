---
title: "Accessi più sicuri, e un Manager che resta veloce anche sotto carico"
navTitle: "Accessi più sicuri, più stabile sotto carico"
description: "Uscire e cambiare la password ora valgono su tutti i dispositivi da cui hai effettuato l'accesso. E quando un altro programma inonda Manager di richieste, chi lo sta usando non deve più aspettare."
sourceHash: "62fe0dbb7bfb"
strings:
  "A copy of the laptop's login": "Una copia dell'accesso del portatile"
  "Before": "Prima"
  "Change password on the office computer": "Cambia la password sul computer dell'ufficio"
  "Every device must log in again with the new password. Before, a device that was already logged in was not affected by the reset at all.": "Ogni dispositivo deve accedere di nuovo con la nuova password. Prima, la reimpostazione non aveva alcun effetto su un dispositivo già connesso."
  "Laptop": "Portatile"
  "Log out on the laptop": "Esci sul portatile"
  "Logged in": "Connesso"
  "Logged out": "Disconnesso"
  "Now": "Ora"
  "Office computer": "Computer dell'ufficio"
  "Phone": "Telefono"
  "Pick one of the three to see what happens to each device.": "Scegli una delle tre azioni per vedere che cosa succede a ciascun dispositivo."
  "Refused": "Rifiutato"
  "Reset a forgotten password": "Reimposta una password dimenticata"
  "Start again": "Ricomincia"
  "Still works": "Funziona ancora"
  "The laptop is logged out either way, and your other devices are left alone. The difference is behind the scenes: before, the laptop only forgot its login, and a copy of that login would still have been accepted. Now the login itself is cancelled.": "Il portatile viene disconnesso in entrambi i casi, e gli altri tuoi dispositivi non vengono toccati. La differenza è dietro le quinte: prima il portatile si limitava a dimenticare il proprio accesso, e una copia di quell'accesso sarebbe stata ancora accettata. Ora è l'accesso stesso a essere annullato."
  "The office computer, where you made the change, stays logged in. The laptop and the phone must log in again with the new password. Before, they simply carried on.": "Il computer dell'ufficio, dove hai fatto la modifica, resta connesso. Il portatile e il telefono devono accedere di nuovo con la nuova password. Prima continuavano semplicemente come se nulla fosse."
  "What do you do?": "Che cosa fai?"
  "You are logged in on three devices": "Hai effettuato l'accesso su tre dispositivi"
labels:
  "Logout": "Esci"
---
Tre miglioramenti per le aziende che usano Manager online: l'edizione cloud e l'edizione server. Due rendono più sicuro il tuo accesso. Il terzo mantiene Manager veloce per le persone mentre altri programmi lo tengono impegnato.

## Cambiare la password protegge tutti i dispositivi

Di solito si cambia una password perché si teme che qualcun altro la conosca. Finora, cambiarla non aveva alcun effetto su chi aveva già effettuato l'accesso. Restava semplicemente dentro.

Da questa versione:

- **Cambi la password**, e vieni disconnesso da tutti gli altri dispositivi. Quello su cui hai fatto la modifica resta connesso.
- **Reimposti una password dimenticata**, e vieni disconnesso ovunque. Accedi di nuovo con la nuova password.

Provalo:

<div data-widget="sessions"></div>

| Cosa fai | Gli altri dispositivi, prima | Gli altri dispositivi, ora |
|---|---|---|
| Cambi la password | Restano connessi | Disconnessi |
| Reimposti una password dimenticata | Restano connessi | Disconnessi |

::: action
Non c'è nulla da configurare. Aspettati solo di dover accedere di nuovo sugli altri dispositivi dopo aver cambiato la password.
:::

## Uscire significa uscire davvero

`Logout` ora annulla il tuo accesso in Manager stesso, non solo nel browser che stai usando.

Prima, il browser dimenticava che avevi effettuato l'accesso, ma Manager avrebbe comunque accettato quello stesso accesso se qualcuno fosse riuscito a copiarlo. Ci volevano impegno e cattive intenzioni, ma su un computer condiviso o preso in prestito è proprio ciò che vuoi escludere. Ora è escluso: una volta che esci, quell'accesso è chiuso ovunque.

## Manager resta veloce quando altri programmi sono al lavoro

Molte aziende collegano altri software a Manager: un negozio online che crea fatture, uno script che importa le transazioni bancarie durante la notte. Questi programmi possono inviare richieste molto più in fretta di quanto una persona riesca a fare clic.

Sono cambiate due cose, perché chi lavora in Manager non se ne accorga:

- **Le richieste dei programmi aspettano il proprio turno.** Quando un programma ne invia più di quante il server possa gestire in una volta, quelle in eccesso attendono in una breve coda. Il programma riceve semplicemente le risposte un po' più tardi. Chi usa Manager in un browser non aspetta mai in quella coda.
- **I programmi vengono riconosciuti più in fretta.** Verificare una password è lento di proposito, per togliere ogni speranza a chi prova a indovinarla. Prima un programma passava per quella verifica a ogni singola richiesta. Ora Manager si ricorda di un programma che ha già fatto entrare, quindi la verifica si fa una volta sola. Le password sbagliate vengono comunque verificate per intero, ogni volta.

**Perché è importante:** un'importazione notturna o un'integrazione molto attiva non dovrebbero mai essere il motivo per cui il tuo schermo sembra lento.

::: note Per gli sviluppatori
Invia poche richieste alla volta, non centinaia. Se Manager risponde che è troppo occupato (stato ``429``), aspetta un secondo e invia di nuovo la richiesta. Vedi [la guida all'API](https://guides.manager.io/admin/api/).
:::
