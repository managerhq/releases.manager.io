---
title: "Sicherere Anmeldungen, und viel beschäftigte Programme bremsen Manager weniger"
description: "Abmelden und Passwort ändern wirken jetzt auf jedem Gerät, auf dem Sie angemeldet sind. Und wenn ein anderes Programm Manager mit Anfragen überhäuft, kommen diese Anfragen jetzt der Reihe nach dran, sodass die Menschen, die mit Manager arbeiten, weniger aufgehalten werden."
strings:
  "A copy of the laptop's login": "Eine Kopie der Anmeldung des Laptops"
  "Before": "Bisher"
  "Change password on the office computer": "Passwort am Bürocomputer ändern"
  "Every device must log in again with the new password. Before, a device that was already logged in was not affected by the reset at all.": "Jedes Gerät muss sich mit dem neuen Passwort neu anmelden. Bisher war ein bereits angemeldetes Gerät vom Zurücksetzen überhaupt nicht betroffen."
  "Laptop": "Laptop"
  "Log out on the laptop": "Am Laptop abmelden"
  "Logged in": "Angemeldet"
  "Logged out": "Abgemeldet"
  "Now": "Jetzt"
  "Office computer": "Bürocomputer"
  "Phone": "Handy"
  "Pick one of the three to see what happens to each device.": "Wählen Sie eine der drei Möglichkeiten, um zu sehen, was mit jedem Gerät passiert."
  "Refused": "Abgelehnt"
  "Reset a forgotten password": "Vergessenes Passwort zurücksetzen"
  "Start again": "Neu beginnen"
  "Still works": "Funktioniert noch"
  "The laptop is logged out either way, and your other devices are left alone. The difference is behind the scenes: before, the laptop only forgot its login, and a copy of that login would still have been accepted. Now the login itself is cancelled.": "Der Laptop wird in beiden Fällen abgemeldet, und Ihre anderen Geräte bleiben unberührt. Der Unterschied liegt hinter den Kulissen: Bisher vergass der Laptop nur seine Anmeldung, und eine Kopie dieser Anmeldung wäre weiterhin akzeptiert worden. Jetzt wird die Anmeldung selbst beendet."
  "The office computer, where you made the change, stays logged in. The laptop and the phone must log in again with the new password. Before, they simply carried on.": "Der Bürocomputer, an dem Sie die Änderung vorgenommen haben, bleibt angemeldet. Laptop und Handy müssen sich mit dem neuen Passwort neu anmelden. Bisher machten sie einfach weiter."
  "What do you do?": "Was tun Sie?"
  "You are logged in on three devices": "Sie sind auf drei Geräten angemeldet"
sourceHash: "3e71089c334a"
---
Drei Verbesserungen für Unternehmen, die Manager online nutzen: in der Cloud-Edition und in der Server-Edition. Zwei machen Ihre Anmeldung sicherer. Eine sorgt dafür, dass Menschen weniger aufgehalten werden, während andere Programme mit Manager beschäftigt sind.

## Eine Passwortänderung meldet Ihre anderen Geräte ab

Meistens ändert man ein Passwort, weil man befürchtet, dass jemand anderes es kennt. Bisher änderte das nichts für jemanden, der bereits angemeldet war. Er blieb einfach angemeldet.

Ab dieser Version gilt:

- **Sie ändern Ihr Passwort** und werden überall sonst abgemeldet. Das Gerät, auf dem Sie die Änderung vorgenommen haben, bleibt angemeldet.
- **Sie setzen ein vergessenes Passwort zurück** und werden überall abgemeldet. Sie melden sich mit dem neuen Passwort wieder an.

Probieren Sie es aus:

<div data-widget="sessions"></div>

| Das tun Sie | Andere Geräte bisher | Andere Geräte jetzt |
|---|---|---|
| Passwort ändern | Bleiben angemeldet | Abgemeldet |
| Vergessenes Passwort zurücksetzen | Bleiben angemeldet | Abgemeldet |

::: action
Sie müssen nichts einrichten. Rechnen Sie nur damit, dass Sie sich nach einer Passwortänderung auf Ihren anderen Geräten neu anmelden müssen.
:::

## Abmelden meldet Sie wirklich ab

`Logout` beendet Ihre Anmeldung jetzt in Manager selbst, nicht nur in dem Browser, den Sie gerade verwenden.

Bisher vergass der Browser, dass Sie angemeldet waren, aber Manager hätte genau diese Anmeldung weiterhin akzeptiert, wenn es jemandem gelungen wäre, sie zu kopieren. Das erforderte Aufwand und böse Absicht, aber an einem gemeinsam genutzten oder ausgeliehenen Computer möchten Sie genau das ausschliessen. Jetzt ist es ausgeschlossen: Sobald Sie sich abmelden, ist diese Anmeldung überall beendet.

## Viel beschäftigte Programme bremsen Manager weniger

Viele Unternehmen verbinden andere Software mit Manager: einen Webshop, der Rechnungen erstellt, oder ein Skript, das über Nacht Banktransaktionen importiert. Solche Programme können Anfragen viel schneller senden, als ein Mensch klicken kann.

Zwei Dinge haben sich geändert, damit die Menschen, die in Manager arbeiten, davon weniger merken:

- **Anfragen von Programmen kommen der Reihe nach dran.** Wenn ein Programm mehr sendet, als der Server auf einmal bewältigen kann, warten die überzähligen Anfragen in einer kurzen Warteschlange. Das Programm erhält seine Antworten einfach etwas später. Wer Manager im Browser nutzt, wartet nicht in dieser Schlange.
- **Programme werden schneller erkannt.** Die Prüfung eines Passworts ist absichtlich langsam, damit gebremst wird, wer es zu erraten versucht. Bisher durchlief ein Programm diese Prüfung bei jeder einzelnen Anfrage. Jetzt merkt sich Manager ein Programm, das es bereits hereingelassen hat, und prüft nur einmal. Falsche Passwörter werden weiterhin jedes Mal vollständig geprüft.

**Warum das wichtig ist:** Ein nächtlicher Import oder eine fleissige Schnittstelle sollte nie der Grund sein, warum sich Ihr Bildschirm langsam anfühlt.

::: note Für Entwickler
Senden Sie jeweils eine Handvoll Anfragen, nicht Hunderte. Wenn Manager antwortet, dass es zu beschäftigt ist (Status ``429``), warten Sie eine Sekunde und senden Sie die Anfrage erneut. Siehe [die API-Anleitung](https://guides.manager.io/admin/api/).
:::
