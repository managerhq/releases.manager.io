---
title: "Non perdere più di vista la merce che si è mossa prima della fattura"
navTitle: "Merce non fatturata e stato degli ordini"
description: "Due nuove colonne mostrano ciò che hai consegnato ma non ancora fatturato, e ciò che hai ricevuto ma non ti è ancora stato fatturato. Gli ordini hanno un unico Stato, chiaro. E le traduzioni in 62 lingue sono state rimesse in ordine."
sourceHash: "c7ffec6f8009"
strings:
  "10 chairs (an inventory item)": "10 sedie (un articolo di inventario)"
  "10 hours of consulting": "10 ore di consulenza"
  "A cancelled order now says so. Before, it was shown like any other order.": "Un ordine annullato ora lo dice chiaramente. Prima veniva mostrato come un ordine qualsiasi."
  "Before": "Prima"
  "Before, the {0} delivered without an invoice were taken off the {1} you still owe, leaving {2}. Now you see both facts: {1} to deliver and {0} to invoice.": "Prima, le {0} consegnate senza fattura venivano tolte dalle {1} che devi ancora, e ne restavano {2}. Ora vedi entrambi i fatti: {1} da consegnare e {0} da fatturare."
  "Before: Delivery Status": "Prima: Stato della consegna"
  "Cancelled": "Annullato"
  "Chairs, and two customers": "Sedie, e due clienti"
  "Completed": "Completato"
  "Customer A": "Cliente A"
  "Customer B": "Cliente B"
  "Deliver 2 chairs": "Consegna 2 sedie"
  "Delivered": "Consegnato"
  "Delivered, waiting for {0} to be invoiced": "Consegnato, {0} in attesa di fattura"
  "Every customer has been invoiced first, so both versions agree: {0} chairs to deliver.": "Tutti i clienti sono stati prima fatturati, quindi le due versioni coincidono: {0} sedie da consegnare."
  "Everything invoiced has been delivered and everything delivered has been invoiced. Nothing to chase.": "Tutto ciò che è stato fatturato è stato consegnato e tutto ciò che è stato consegnato è stato fatturato. Niente da rincorrere."
  "Invoice 2 chairs": "Fattura 2 sedie"
  "Invoiced": "Fatturato"
  "Invoiced and delivered. Nothing left to do.": "Fatturato e consegnato. Non resta nulla da fare."
  "Invoiced in full, so the order is Completed.": "Fatturato per intero, quindi l'ordine è Completato."
  "Invoiced, waiting for {0} to be delivered": "Fatturato, {0} in attesa di consegna"
  "Nothing has happened yet. The chairs are reserved for this customer and the order is waiting for you.": "Non è ancora successo nulla. Le sedie sono riservate a questo cliente e l'ordine aspetta te."
  "Nothing is waiting to be delivered, but {0} chairs have left without an invoice. Before, that showed as a puzzling {1} to deliver. Now it is a clear reminder to invoice.": "Non c'è nulla in attesa di consegna, ma {0} sedie sono uscite senza fattura. Prima questo compariva come un enigmatico {1} da consegnare. Ora è un chiaro promemoria: c'è da fatturare."
  "Nothing outstanding": "Nulla in sospeso"
  "Now": "Ora"
  "Now: Status": "Ora: Stato"
  "One sales order": "Un ordine di vendita"
  "Pending": "In sospeso"
  "Qty to deliver": "Quantità da consegnare"
  "Qty to invoice": "Quantità da fatturare"
  "Start again": "Ricomincia"
  "The item's columns": "Le colonne dell'articolo"
  "The order has done its job. The chairs still to be billed are now in Qty to invoice for this customer.": "L'ordine ha fatto il suo dovere. Le sedie ancora da fatturare ora sono in Quantità da fatturare per questo cliente."
  "The order has done its job. The chairs still to be handed over are now in Qty to deliver for this customer. The old column said Delivered, which they were not.": "L'ordine ha fatto il suo dovere. Le sedie ancora da consegnare ora sono in Quantità da consegnare per questo cliente. La vecchia colonna diceva Consegnato, ma non lo erano."
  "The order is for": "L'ordine riguarda"
  "There is nothing to deliver, so the old column called this order Delivered the moment it was created. Now it stays Pending until you invoice it.": "Non c'è nulla da consegnare, quindi la vecchia colonna indicava questo ordine come Consegnato dal momento stesso della creazione. Ora resta In sospeso finché non lo fatturi."
  "What has happened": "Che cosa è successo"
  "no column": "nessuna colonna"
labels:
  "Qty to invoice": "Quantità da fatturare"
  "Customers": "Clienti"
  "Inventory Items": "Oggetti inventario"
  "Suppliers": "Fornitori"
  "Edit columns": "Modifica colonne"
  "Qty to deliver": "Quantità da consegnare"
  "Qty to receive": "Quantità da ricevere"
  "Sales Orders": "Preventivi"
  "Purchase Orders": "Ordini d'acquisto"
  "Delivery Status": "Stato della consegna"
  "Status": "Stato"
  "Pending": "In sospeso"
  "Completed": "Completato"
  "Cancelled": "Annullato"
  "Delivered": "Consegnato"
---
Nella vita reale, la merce si muove spesso prima dei documenti. Oggi consegni delle sedie a un cliente e fatturi a fine mese. Un fornitore scarica un bancale e la sua fattura arriva una settimana dopo.

Manager ha sempre registrato tutto questo correttamente. Quello che non faceva bene era *mostrarlo*. Questa versione rimedia.

## Due nuove colonne per la merce senza fattura

| Nuova colonna | Dove si trova | Che cosa ti dice |
|---|---|---|
| `Qty to invoice` | `Customers`, `Inventory Items` | L'hai consegnata. Non l'hai ancora fatturata. |
| `Qty awaiting invoice` | `Suppliers`, `Inventory Items` | L'hai ricevuta. Il fornitore non te l'ha ancora fatturata. |

Attivale con `Edit columns`. Fai clic su una cifra qualsiasi per vedere quali clienti, fornitori e articoli ci sono dietro, e fai clic di nuovo per aprire i documenti veri e propri.

**Perché è meglio:** è proprio questa la merce che si finisce per dimenticare. La merce uscita senza fattura è denaro che non hai ancora chiesto. La merce arrivata senza fattura è un conto in arrivo. Ora ciascuna ha un numero che puoi controllare a colpo d'occhio, e un elenco da smaltire una voce alla volta.

## Ciò che devi ancora consegnare non è più nascosto

Finora Manager mostrava le consegne non fatturate *sottraendole* da `Qty to deliver`. Questo poteva nascondere ciò che dovevi ancora a qualcun altro.

::: example
Hai fatturato 10 sedie al cliente A e non le hai ancora consegnate. Hai consegnato 4 sedie al cliente B e non le hai ancora fatturate.

| Le colonne della sedia | Prima | Ora |
|---|---:|---:|
| `Qty to deliver` | 6 | 10 |
| `Qty to invoice` | nessuna colonna | 4 |

Devi 10 sedie al cliente A. Quello che è successo con il cliente B non cambia le cose.
:::

Prova tu. Fattura e consegna nell'ordine che preferisci e osserva entrambe le versioni:

<div data-widget="uninvoiced-goods"></div>

Lo stesso vale per i fornitori: `Qty to receive` ora mostra tutto ciò che stai ancora aspettando, e la merce arrivata in anticipo viene contata a parte in `Qty awaiting invoice`.

::: note
Se `Qty to deliver` o `Qty to receive` è aumentata dopo l'aggiornamento, non c'è nulla che non va. La differenza c'è sempre stata. Ora è mostrata nella nuova colonna accanto, invece di essere tolta dal totale.
:::

Le tue giacenze, il valore del magazzino e i tuoi conti non cambiano. È cambiato solo il modo in cui queste quantità vengono presentate. La guida alle [quantità di cui Manager tiene traccia](https://guides.manager.io/inventory/quantities/) le spiega tutte.

## Gli ordini hanno un unico Stato, chiaro

In `Sales Orders` e `Purchase Orders`, la colonna `Delivery Status` ora si chiama semplicemente `Status`. Se avevi attivato la vecchia colonna, quella nuova ne ha preso il posto.

| Stato | Che cosa significa |
|---|---|
| `Pending` | L'ordine ha ancora bisogno di te: qualcosa al suo interno non è stato né fatturato né consegnato |
| `Completed` | L'ordine ha fatto il suo dovere |
| `Cancelled` | L'hai annullato |

Dà anche risposte migliori rispetto alla vecchia colonna:

- Un ordine di servizi, senza nulla da consegnare, mostrava `Delivered` dal momento stesso in cui lo creavi. Ora resta `Pending` finché non lo fatturi.
- Un ordine annullato ora riporta `Cancelled`.

Guarda tu stesso la differenza:

<div data-widget="order-status"></div>

Un ordine di merce è `Completed` non appena ogni articolo al suo interno è stato fatturato *oppure* consegnato, a seconda di cosa avviene prima. Può sembrare presto, ma è voluto. Un ordine è una promessa. Una volta che fatturi o consegni, la promessa è diventata qualcosa di concreto, e Manager continua a seguirla per te sotto il cliente: in `Qty to deliver` se hai fatturato prima, in `Qty to invoice` se hai consegnato prima. Niente va perso per strada.

::: action
Se hai salvato un'interrogazione avanzata che cerca gli ordini con il vecchio stato `Delivered`, aprila e controlla che mostri ancora ciò che ti aspetti.
:::

Per saperne di più, nelle guide: [preventivi e ordini di vendita](https://guides.manager.io/sales/quotes-and-orders/) e [ordini di acquisto](https://guides.manager.io/purchases/purchase-orders/).

## Traduzioni più ordinate in 62 lingue

Manager è tradotto da volontari di tutto il mondo. Negli anni si erano accumulate piccole imperfezioni: un'etichetta racchiusa tra virgolette di troppo, spazi in più, qualche parola finita nel file della lingua sbagliata.

Abbiamo passato in rassegna tutte le 62 lingue e le abbiamo ripulite. Nessuna formulazione è stata cambiata. Dove un'etichetta era finita nella lingua sbagliata, viene mostrata in inglese finché un traduttore non la completa. Anche la nuova etichetta `Qty awaiting invoice` per ora è in inglese.

D'ora in poi, un controllo automatico impedisce che imperfezioni come queste entrino di nuovo in una versione.
