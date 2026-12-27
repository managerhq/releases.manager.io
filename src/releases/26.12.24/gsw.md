---
title: "Benutzerberechtigungen werden jetzt an mehr Stellen durchgesetzt"
description: "Ein Sicherheitsupdate für Unternehmen mit mehr als einem Benutzer. An mehreren Stellen verliess sich Manager darauf, einem Benutzer nicht anzubieten, was er nicht tun darf. Jetzt prüft es die von Ihnen festgelegten Grenzen noch einmal, wenn die Anfrage eintrifft."
labels:
  "Delete": "löschen"
  "Users": "Benutzer"
sourceHash: "097f54acedef"
---
Wenn Sie Manager mit Mitarbeitenden oder einem Treuhänder teilen, entscheiden Sie, was jede Person sehen und tun darf. Diese Version schliesst mehrere Lücken, bei denen diese Grenzen auf den Bildschirmen hielten, die man normalerweise benutzt, aber nicht gegenüber einer Anfrage, die direkt an Manager gesendet wurde.

Nach dem Update sieht nichts anders aus, und niemand verliert einen Zugriff, den er erhalten hat.

::: action
Wenn Sie die Server-Edition betreiben und Benutzer mit eingeschränktem Zugriff haben, aktualisieren Sie auf diese Version. Die Cloud-Edition ist bereits auf dem neuesten Stand. Die Desktop-Edition hat nur einen Benutzer und ist nicht betroffen.
:::

## Was verschärft wurde

Wenn ein Benutzer etwas nicht tun darf, bietet Manager es nicht an: Der Reiter fehlt, oder die Schaltfläche `Delete` ist nicht da. Das funktioniert für alle, die Manager normal benutzen.

Aber eine entschlossene Person mit etwas technischem Geschick muss die Schaltflächen nicht benutzen. Sie konnte Manager eine Anfrage senden, die ihr nie angeboten wurde. An mehreren Stellen verliess sich Manager auf die fehlende Schaltfläche und fragte nicht noch einmal nach, ob der Benutzer das durfte.

An diesen Stellen fragt es jetzt nach. Stellen Sie es sich so vor, als würde das Billett nicht nur an der Kasse, sondern auch am Eingang kontrolliert.

## Was jetzt geprüft wird

- **Löschen.** Nur Benutzer, denen Sie das Löschen erlaubt haben, können löschen. Das gilt für einzelne Datensätze, für das Löschen mehrerer auf einmal und für das Entfernen von Anhängen.
- **Erstellen.** Ein Benutzer, der bestehende Datensätze bearbeiten, aber keine neuen erstellen darf, kann auch durch die Hintertür keinen Datensatz erstellen.
- **Im eigenen Bereich bleiben.** Die Berechtigung für eine Art von Datensatz lässt sich nicht nutzen, um eine andere Art zu ändern. Ein Benutzer, der nur Debitorenrechnungen bearbeiten darf, kommt über den Rechnungsbildschirm nicht an Kunden, Einstellungen oder irgendetwas anderes heran.
- **Ansehen.** Ein Bildschirm, den ein Benutzer nicht ansehen darf, wird jetzt auch verweigert, wenn nur ein Teil davon angefragt wird, etwa die Teile einer Seite, die Manager getrennt lädt.
- **Das richtige Unternehmen.** Ein Benutzer kann nur in den Unternehmen arbeiten, die Sie ihm zugewiesen haben.

Dieselben Regeln gelten für Zugriffstoken, die von anderen Programmen verwendet werden.

## Müssen Sie etwas tun?

Für fast alle gilt: aktualisieren, und das ist alles.

Trotzdem ist es ein guter Moment, `Users` zu öffnen und durchzusehen, wer was tun darf. Die Anleitung zu [Benutzern und Berechtigungen](https://guides.manager.io/admin/users-and-permissions/) führt Sie durch die Möglichkeiten.

::: note Für Entwickler
Ein Programm, das sich mit einem Zugriffstoken mit Manager verbindet, funktioniert weiter, solange es innerhalb der Berechtigungen dieses Tokens bleibt. Wenn es nach diesem Update nicht mehr funktioniert, hat es Datensätze erstellt oder gelöscht, ohne diese Berechtigung erhalten zu haben. Geben Sie dem Token die Berechtigung, die es braucht. Siehe [die API-Anleitung](https://guides.manager.io/admin/api/).
:::
