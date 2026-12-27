---
title: "I permessi degli utenti ora vengono fatti rispettare in più punti"
description: "Un aggiornamento di sicurezza per le aziende con più di un utente. In diversi punti, Manager si affidava al fatto di non proporre a un utente ciò che non può fare. Ora ricontrolla i limiti che hai impostato quando la richiesta arriva."
labels:
  "Delete": "Elimina"
  "Users": "Utenti"
sourceHash: "097f54acedef"
---
Se condividi Manager con i collaboratori o con un commercialista, sei tu a decidere che cosa ciascuno può vedere e fare. Questa versione chiude diverse falle per cui quei limiti reggevano nelle schermate che le persone usano normalmente, ma non di fronte a una richiesta inviata direttamente a Manager.

Dopo l'aggiornamento nulla ha un aspetto diverso, e nessuno perde l'accesso che gli era stato dato.

::: action
Se usi l'edizione server e hai utenti con accesso limitato, aggiorna a questa versione. L'edizione cloud è già aggiornata. L'edizione desktop ha un solo utente e non è interessata.
:::

## Che cosa è stato rafforzato

Quando un utente non è autorizzato a fare qualcosa, Manager non glielo propone: la scheda manca, oppure il pulsante `Delete` non c'è. Questo funziona per chiunque usi Manager normalmente.

Ma una persona determinata e con qualche competenza tecnica non è obbligata a usare i pulsanti. Poteva inviare a Manager una richiesta che non le era mai stata proposta. In diversi punti, Manager si affidava al pulsante mancante e non chiedeva di nuovo se l'utente fosse autorizzato.

In quei punti, ora lo chiede. È come controllare il biglietto anche all'ingresso, oltre che alla biglietteria.

## Che cosa viene ora controllato

- **Eliminare.** Solo gli utenti a cui hai permesso di eliminare possono eliminare. Vale per i singoli record, per l'eliminazione di più record insieme e per la rimozione degli allegati.
- **Creare.** Un utente che può modificare i record esistenti, ma non crearne di nuovi, non può creare un record passando dalla porta di servizio.
- **Ognuno nel proprio ambito.** Il permesso per un tipo di record non può essere usato per modificarne un altro. Un utente che può modificare solo le fatture di vendita non può arrivare a clienti, impostazioni o altro passando dalla schermata delle fatture.
- **Visualizzare.** Una schermata che un utente non può visualizzare ora viene rifiutata anche quando ne viene richiesta solo una parte, come le parti di una pagina che Manager carica separatamente.
- **L'azienda giusta.** Un utente può lavorare solo nelle aziende che gli hai assegnato.

Le stesse regole valgono per i token di accesso usati da altri programmi.

## Devi fare qualcosa?

Per quasi tutti: aggiorna, e basta così.

È comunque un buon momento per aprire `Users` e ripassare chi può fare che cosa. La guida a [utenti e permessi](https://guides.manager.io/admin/users-and-permissions/) ti accompagna tra le opzioni.

::: note Per gli sviluppatori
Un programma che si collega a Manager con un token di accesso continua a funzionare finché resta entro i permessi di quel token. Se si ferma dopo questo aggiornamento, vuol dire che creava o eliminava record senza averne ricevuto il permesso. Dai al token il permesso che gli serve. Vedi [la guida all'API](https://guides.manager.io/admin/api/).
:::
