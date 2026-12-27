---
title: "Un'azienda riparata si apre subito"
navTitle: "L'azienda riparata si apre subito"
description: "Dopo aver aggiornato o riparato il file di un'azienda, Manager poteva continuare a mostrare il vecchio errore finché non lo riavviavi. Ora l'azienda si apre e basta."
sourceHash: "209551868144"
labels:
  "Upgrade": "Aggiornare"
  "Corrupt Database": "Database corrotta"
---
Una piccola correzione per un momento che è già abbastanza stressante di suo.

## Che cosa succedeva prima

Molto di rado, Manager non riesce ad aprire un'azienda così com'è e propone di sistemarla:

- Il file è in un vecchio formato, di una generazione precedente di Manager. Vedi un pulsante `Upgrade`.
- Il file è danneggiato, per esempio dopo un problema al disco. Vedi `Corrupt Database` e, quando è possibile, un pulsante `Repair`.

Facevi clic sul pulsante, Manager faceva il suo lavoro e poi ti mostrava di nuovo la stessa schermata di errore. Sembrava che la riparazione non fosse riuscita.

Non era così. La tua azienda era stata aggiornata o riparata correttamente. Manager continuava soltanto a mostrare ciò che aveva visto un attimo prima, e andava avanti così finché non lo chiudevi e lo riavviavi.

## Che cosa succede ora

Quando l'aggiornamento o la riparazione termina, Manager guarda di nuovo il file da capo. L'azienda si apre subito.

**Perché è importante:** quando una riparazione sembra fallire, le persone riprovano, oppure vanno a prendere un vecchio backup di cui non avevano bisogno. Ora ciò che vedi corrisponde a ciò che è successo davvero.

Non cambia nulla per un'azienda che si apre normalmente, cioè quasi tutte, quasi sempre. Una riparazione deve restare l'ultima risorsa e non il tuo piano: la guida ai [backup](https://guides.manager.io/admin/backup/) mostra come metterti al riparo.
