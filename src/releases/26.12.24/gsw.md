---
title: "Benutzerberechtigungen sind jetzt wasserdicht"
navTitle: "Wasserdichte Benutzerberechtigungen"
description: "Ein Sicherheitsupdate für Unternehmen mit mehr als einem Benutzer. Die Grenzen, die Sie für jeden Benutzer festlegen, werden jetzt jedes Mal doppelt geprüft, ganz gleich, auf welchem Weg eine Anfrage Manager erreicht."
sourceHash: "ba3747cb1c78"
labels:
  "Delete": "löschen"
  "Users": "Benutzer"
---
Wenn Sie Manager mit Mitarbeitenden oder einem Treuhänder teilen, entscheiden Sie, was jede Person sehen und tun darf. Diese Version stellt sicher, dass diese Grenzen in jeder Situation halten, nicht nur auf den Bildschirmen, die man normalerweise benutzt.

Nach dem Update sieht nichts anders aus, und niemand verliert einen Zugriff, den er erhalten hat.

::: action
Wenn Sie die Server-Edition betreiben und Benutzer mit eingeschränktem Zugriff haben, aktualisieren Sie auf diese Version. Die Cloud-Edition ist bereits auf dem neuesten Stand. Die Desktop-Edition hat nur einen Benutzer und ist nicht betroffen.
:::

## Was verschärft wurde

Wenn ein Benutzer etwas nicht tun darf, bietet Manager es nicht an: Der Reiter fehlt, oder die Schaltfläche `Delete` ist nicht da. Das funktioniert für alle, die Manager normal benutzen.

Aber eine entschlossene Person mit etwas technischem Geschick muss die Schaltflächen nicht benutzen. Sie konnte Manager eine Anfrage senden, die ihr nie angeboten wurde. An mehreren Stellen verliess sich Manager auf die fehlende Schaltfläche und fragte nicht noch einmal nach, ob der Benutzer das durfte.

Jetzt fragt es immer nach. Stellen Sie es sich so vor, als würde das Billett nicht nur an der Kasse, sondern auch am Eingang kontrolliert.

## Was jetzt jedes Mal geprüft wird

- **Löschen.** Nur Benutzer, denen Sie das Löschen erlaubt haben, können löschen. Das gilt für einzelne Datensätze, für das Löschen mehrerer auf einmal und für das Entfernen von Anhängen.
- **Erstellen.** Ein Benutzer, der bestehende Datensätze bearbeiten, aber keine neuen erstellen darf, kann auch durch die Hintertür keinen Datensatz erstellen.
- **Im eigenen Bereich bleiben.** Die Berechtigung für eine Art von Datensatz lässt sich nicht nutzen, um eine andere Art zu ändern. Ein Benutzer, der nur Debitorenrechnungen bearbeiten darf, kommt über den Rechnungsbildschirm nicht an Kunden, Einstellungen oder irgendetwas anderes heran.
- **Ansehen.** Bildschirme, die ein Benutzer nicht ansehen darf, werden in jeder Form verweigert, auch die Teile einer Seite, die Manager getrennt lädt.
- **Das richtige Unternehmen.** Ein Benutzer kann nur in den Unternehmen arbeiten, die Sie ihm zugewiesen haben.

Dieselben Regeln gelten für Zugriffstoken, die von anderen Programmen verwendet werden.

## Müssen Sie etwas tun?

Für fast alle gilt: aktualisieren, und das ist alles.

Trotzdem ist es ein guter Moment, `Users` zu öffnen und durchzusehen, wer was tun darf. Die Anleitung zu [Benutzern und Berechtigungen](https://guides.manager.io/admin/users-and-permissions/) führt Sie durch die Möglichkeiten.

::: note Für Entwickler
Ein Programm, das sich mit einem Zugriffstoken mit Manager verbindet, funktioniert weiter, solange es innerhalb der Berechtigungen dieses Tokens bleibt. Wenn es nach diesem Update nicht mehr funktioniert, hat es Datensätze erstellt oder gelöscht, ohne diese Berechtigung erhalten zu haben. Geben Sie dem Token die Berechtigung, die es braucht. Siehe [die API-Anleitung](https://guides.manager.io/admin/api/).
:::
