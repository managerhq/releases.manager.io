---
title: "Behalten Sie Waren im Blick, die vor der Rechnung unterwegs waren"
navTitle: "Nicht berechnete Waren und Auftragsstatus"
description: "Zwei neue Spalten zeigen, was Sie geliefert, aber noch nicht berechnet haben, und was Sie erhalten haben, wofür aber noch keine Rechnung gekommen ist. Aufträge bekommen einen klaren Status. Und die Übersetzungen in 62 Sprachen wurden aufgeräumt."
sourceHash: "c7ffec6f8009"
strings:
  "10 chairs (an inventory item)": "10 Stühle (ein Lagerartikel)"
  "10 hours of consulting": "10 Stunden Beratung"
  "A cancelled order now says so. Before, it was shown like any other order.": "Ein stornierter Auftrag sagt das jetzt auch. Bisher wurde er wie jeder andere Auftrag angezeigt."
  "Before": "Bisher"
  "Before, the {0} delivered without an invoice were taken off the {1} you still owe, leaving {2}. Now you see both facts: {1} to deliver and {0} to invoice.": "Bisher wurden die {0}, die ohne Rechnung geliefert wurden, von den {1} abgezogen, die Sie noch schulden, und es blieben {2}. Jetzt sehen Sie beide Tatsachen: {1} zu liefern und {0} zu berechnen."
  "Before: Delivery Status": "Bisher: Lieferstatus"
  "Cancelled": "Storniert"
  "Chairs, and two customers": "Stühle und zwei Kunden"
  "Completed": "vollständig"
  "Customer A": "Kunde A"
  "Customer B": "Kunde B"
  "Deliver 2 chairs": "2 Stühle liefern"
  "Delivered": "Geliefert"
  "Delivered, waiting for {0} to be invoiced": "Geliefert, {0} müssen noch berechnet werden"
  "Every customer has been invoiced first, so both versions agree: {0} chairs to deliver.": "Jedem Kunden wurde zuerst die Rechnung gestellt, deshalb stimmen beide Versionen überein: {0} Stühle zu liefern."
  "Everything invoiced has been delivered and everything delivered has been invoiced. Nothing to chase.": "Alles Berechnete wurde geliefert, und alles Gelieferte wurde berechnet. Es gibt nichts nachzuverfolgen."
  "Invoice 2 chairs": "2 Stühle berechnen"
  "Invoiced": "Fakturiert"
  "Invoiced and delivered. Nothing left to do.": "Berechnet und geliefert. Es bleibt nichts zu tun."
  "Invoiced in full, so the order is Completed.": "Vollständig berechnet, deshalb steht der Auftrag auf „vollständig“."
  "Invoiced, waiting for {0} to be delivered": "Berechnet, {0} müssen noch geliefert werden"
  "Nothing has happened yet. The chairs are reserved for this customer and the order is waiting for you.": "Noch ist nichts passiert. Die Stühle sind für diesen Kunden reserviert, und der Auftrag wartet auf Sie."
  "Nothing is waiting to be delivered, but {0} chairs have left without an invoice. Before, that showed as a puzzling {1} to deliver. Now it is a clear reminder to invoice.": "Es wartet nichts auf Lieferung, aber {0} Stühle sind ohne Rechnung hinausgegangen. Bisher erschien das als rätselhafte {1} zu liefern. Jetzt ist es eine klare Erinnerung, die Rechnung zu stellen."
  "Nothing outstanding": "Nichts offen"
  "Now": "Jetzt"
  "Now: Status": "Jetzt: Status"
  "One sales order": "Eine Auftragsbestätigung"
  "Pending": "Ausstehend"
  "Qty to deliver": "Menge zu liefern"
  "Qty to invoice": "Abzurechnende Menge"
  "Start again": "Neu beginnen"
  "The item's columns": "Die Spalten des Artikels"
  "The order has done its job. The chairs still to be billed are now in Qty to invoice for this customer.": "Der Auftrag hat seine Aufgabe erfüllt. Die Stühle, die noch zu berechnen sind, stehen jetzt bei diesem Kunden unter „Abzurechnende Menge“."
  "The order has done its job. The chairs still to be handed over are now in Qty to deliver for this customer. The old column said Delivered, which they were not.": "Der Auftrag hat seine Aufgabe erfüllt. Die Stühle, die noch zu übergeben sind, stehen jetzt bei diesem Kunden unter „Menge zu liefern“. In der alten Spalte stand „Geliefert“, und das waren sie nicht."
  "The order is for": "Der Auftrag umfasst"
  "There is nothing to deliver, so the old column called this order Delivered the moment it was created. Now it stays Pending until you invoice it.": "Es gibt nichts zu liefern, deshalb nannte die alte Spalte diesen Auftrag „Geliefert“, sobald er erstellt war. Jetzt bleibt er bei „Ausstehend“, bis Sie ihn berechnen."
  "What has happened": "Was passiert ist"
  "no column": "keine Spalte"
labels:
  "Qty to invoice": "Abzurechnende Menge"
  "Customers": "Kunden"
  "Inventory Items": "Warenlager"
  "Suppliers": "Lieferanten"
  "Edit columns": "Spalten ändern"
  "Qty to deliver": "Menge zu liefern"
  "Qty to receive": "Ausstehend"
  "Sales Orders": "Auftragsbestätigungen"
  "Purchase Orders": "Bestellungen"
  "Delivery Status": "Lieferstatus"
  "Pending": "Ausstehend"
  "Completed": "vollständig"
  "Cancelled": "Storniert"
  "Delivered": "Geliefert"
---
Im wirklichen Leben sind Waren oft schneller als der Papierkram. Sie übergeben einem Kunden heute Stühle und stellen die Rechnung am Monatsende. Ein Lieferant lädt eine Palette ab, und seine Rechnung folgt eine Woche später.

Manager hat das schon immer richtig erfasst. Was es nicht gut konnte, war, es zu *zeigen*. Diese Version behebt das.

## Zwei neue Spalten für Waren ohne Rechnung

| Neue Spalte | Wo Sie sie finden | Was sie Ihnen sagt |
|---|---|---|
| `Qty to invoice` | `Customers`, `Inventory Items` | Sie haben es geliefert. Sie haben es noch nicht berechnet. |
| `Qty awaiting invoice` | `Suppliers`, `Inventory Items` | Sie haben es erhalten. Der Lieferant hat es Ihnen noch nicht berechnet. |

Schalten Sie sie über `Edit columns` ein. Klicken Sie auf eine Zahl, um zu sehen, welche Kunden, Lieferanten und Artikel dahinterstecken, und klicken Sie noch einmal, um die Belege selbst zu öffnen.

**Warum das besser ist:** Genau diese Waren werden vergessen. Ware, die ohne Rechnung hinausging, ist Geld, das Sie noch nicht eingefordert haben. Ware, die ohne Rechnung ankam, ist eine Rechnung, die noch unterwegs ist. Jetzt gibt es für beides eine Zahl, die Sie auf einen Blick sehen, und eine Liste, die Sie abarbeiten können.

## Was Sie noch schulden, bleibt nicht mehr verborgen

Bisher zeigte Manager nicht berechnete Lieferungen, indem es sie von `Qty to deliver` *abzog*. Das konnte verbergen, was Sie jemand anderem noch schuldeten.

::: example
Sie haben Kunde A 10 Stühle berechnet und sie noch nicht geliefert. Sie haben Kunde B 4 Stühle geliefert und sie noch nicht berechnet.

| Die Spalten des Stuhls | Bisher | Jetzt |
|---|---:|---:|
| `Qty to deliver` | 6 | 10 |
| `Qty to invoice` | keine Spalte | 4 |

Sie schulden Kunde A 10 Stühle. Was mit Kunde B passiert ist, ändert daran nichts.
:::

Probieren Sie es selbst aus. Berechnen und liefern Sie in beliebiger Reihenfolge und beobachten Sie beide Versionen:

<div data-widget="uninvoiced-goods"></div>

Dasselbe gilt für Lieferanten: `Qty to receive` zeigt jetzt alles, worauf Sie noch warten, und Waren, die früh angekommen sind, werden getrennt in `Qty awaiting invoice` gezählt.

::: note
Wenn `Qty to deliver` oder `Qty to receive` nach dem Update gestiegen ist, ist alles in Ordnung. Die Differenz war schon immer da. Sie wird jetzt in der neuen Spalte daneben gezeigt und nicht mehr von der Summe abgezogen.
:::

Ihr Lagerbestand, Ihr Lagerwert und Ihre Konten sind nicht betroffen. Geändert hat sich nur, wie diese Mengen dargestellt werden. Die Anleitung zu [den Mengen, die Manager verfolgt](https://guides.manager.io/inventory/quantities/), erklärt sie alle.

## Aufträge bekommen einen klaren Status

Unter `Sales Orders` und `Purchase Orders` heißt die Spalte `Delivery Status` jetzt einfach `Status`. Wenn Sie die alte Spalte eingeschaltet hatten, steht die neue an ihrer Stelle.

| Status | Was er bedeutet |
|---|---|
| `Pending` | Der Auftrag braucht Sie noch: Etwas darauf wurde weder berechnet noch geliefert |
| `Completed` | Der Auftrag hat seine Aufgabe erfüllt |
| `Cancelled` | Sie haben ihn storniert |

Er gibt auch bessere Antworten als die alte Spalte:

- Ein Auftrag über Dienstleistungen, bei dem es nichts zu liefern gibt, zeigte bisher `Delivered`, sobald Sie ihn erstellt hatten. Jetzt bleibt er bei `Pending`, bis Sie ihn berechnen.
- Bei einem stornierten Auftrag steht jetzt `Cancelled`.

Sehen Sie sich den Unterschied selbst an:

<div data-widget="order-status"></div>

Ein Auftrag über Waren steht auf `Completed`, sobald jeder Artikel darauf berechnet *oder* geliefert ist, je nachdem, was zuerst kommt. Das mag früh klingen, ist aber Absicht. Ein Auftrag ist ein Versprechen. Sobald Sie berechnen oder liefern, ist aus dem Versprechen etwas Handfestes geworden, und Manager verfolgt es für Sie beim Kunden weiter: in `Qty to deliver`, wenn Sie zuerst berechnet haben, in `Qty to invoice`, wenn Sie zuerst geliefert haben. Nichts geht unter.

::: action
Wenn Sie eine erweiterte Abfrage gespeichert haben, die nach Aufträgen mit dem alten Status `Delivered` sucht, öffnen Sie sie und prüfen Sie, ob sie noch zeigt, was Sie erwarten.
:::

Mehr in den Anleitungen: [Angebote und Auftragsbestätigungen](https://guides.manager.io/sales/quotes-and-orders/) und [Bestellungen](https://guides.manager.io/purchases/purchase-orders/).

## Aufgeräumte Übersetzungen in 62 Sprachen

Manager wird von Freiwilligen auf der ganzen Welt übersetzt. Über die Jahre hatten sich kleine Schönheitsfehler angesammelt: eine Beschriftung in überflüssigen Anführungszeichen, zusätzliche Leerzeichen, ein paar Wörter, die in der Datei der falschen Sprache gelandet waren.

Wir sind alle 62 Sprachen durchgegangen und haben das bereinigt. Kein Wortlaut wurde geändert. Wo eine Beschriftung in der falschen Sprache gelandet war, wird sie auf Englisch angezeigt, bis ein Übersetzer sie ergänzt. Auch die neue Beschriftung `Qty awaiting invoice` ist vorerst auf Englisch.

Von nun an verhindert eine automatische Prüfung, dass solche Schönheitsfehler noch einmal in eine Version gelangen.
