---
title: "Veiliger inloggen, en drukke programma's vertragen Manager minder"
description: "Uitloggen en je wachtwoord wijzigen werken nu door op elk apparaat waarop je bent ingelogd. En als een ander programma Manager overspoelt met verzoeken, wachten die verzoeken nu op hun beurt, zodat de mensen die met Manager werken minder worden opgehouden."
strings:
  "A copy of the laptop's login": "Een kopie van de login van de laptop"
  "Before": "Vroeger"
  "Change password on the office computer": "Wachtwoord wijzigen op de kantoorcomputer"
  "Every device must log in again with the new password. Before, a device that was already logged in was not affected by the reset at all.": "Elk apparaat moet opnieuw inloggen met het nieuwe wachtwoord. Vroeger merkte een apparaat dat al was ingelogd helemaal niets van het opnieuw instellen."
  "Laptop": "Laptop"
  "Log out on the laptop": "Uitloggen op de laptop"
  "Logged in": "Ingelogd"
  "Logged out": "Uitgelogd"
  "Now": "Nu"
  "Office computer": "Kantoorcomputer"
  "Phone": "Telefoon"
  "Pick one of the three to see what happens to each device.": "Kies een van de drie om te zien wat er met elk apparaat gebeurt."
  "Refused": "Geweigerd"
  "Reset a forgotten password": "Vergeten wachtwoord opnieuw instellen"
  "Start again": "Opnieuw beginnen"
  "Still works": "Werkt nog"
  "The laptop is logged out either way, and your other devices are left alone. The difference is behind the scenes: before, the laptop only forgot its login, and a copy of that login would still have been accepted. Now the login itself is cancelled.": "De laptop wordt hoe dan ook uitgelogd, en je andere apparaten blijven met rust. Het verschil zit achter de schermen: vroeger vergat de laptop alleen zijn login, en een kopie van die login zou nog steeds zijn geaccepteerd. Nu wordt de login zelf beëindigd."
  "The office computer, where you made the change, stays logged in. The laptop and the phone must log in again with the new password. Before, they simply carried on.": "De kantoorcomputer, waarop je de wijziging hebt gedaan, blijft ingelogd. De laptop en de telefoon moeten opnieuw inloggen met het nieuwe wachtwoord. Vroeger gingen ze gewoon door."
  "What do you do?": "Wat doe je?"
  "You are logged in on three devices": "Je bent ingelogd op drie apparaten"
labels:
  "Logout": "Uitloggen"
sourceHash: "3e71089c334a"
---
Drie verbeteringen voor bedrijven die Manager online gebruiken: de cloudeditie en de servereditie. Twee maken het inloggen veiliger. De derde zorgt ervoor dat mensen minder worden opgehouden terwijl andere programma's druk met Manager bezig zijn.

## Je wachtwoord wijzigen logt je andere apparaten uit

Meestal wijzig je een wachtwoord omdat je bang bent dat iemand anders het kent. Tot nu toe veranderde dat niets voor wie al was ingelogd. Die bleef gewoon binnen.

Vanaf deze versie:

- **Wijzig je wachtwoord**, en je wordt overal elders uitgelogd. Het apparaat waarop je de wijziging hebt gedaan, blijft ingelogd.
- **Stel een vergeten wachtwoord opnieuw in**, en je wordt overal uitgelogd. Je logt weer in met het nieuwe wachtwoord.

Probeer het uit:

<div data-widget="sessions"></div>

| Jij doet dit | Andere apparaten vroeger | Andere apparaten nu |
|---|---|---|
| Je wachtwoord wijzigen | Blijven ingelogd | Uitgelogd |
| Een vergeten wachtwoord opnieuw instellen | Blijven ingelogd | Uitgelogd |

::: action
Je hoeft niets in te stellen. Houd er alleen rekening mee dat je na het wijzigen van je wachtwoord opnieuw moet inloggen op je andere apparaten.
:::

## Uitloggen logt je nu echt uit

`Logout` beëindigt je login nu in Manager zelf, en niet alleen in de browser die je gebruikt.

Vroeger vergat de browser dat je was ingelogd, maar Manager zou diezelfde login nog steeds hebben geaccepteerd als iemand erin was geslaagd die te kopiëren. Dat vroeg moeite en kwade opzet, maar op een gedeelde of geleende computer is het precies wat je wilt uitsluiten. Nu is het uitgesloten: zodra je uitlogt, is die login overal voorbij.

## Drukke programma's vertragen Manager minder

Veel bedrijven koppelen andere software aan Manager: een webwinkel die facturen aanmaakt, een script dat 's nachts banktransacties importeert. Zulke programma's kunnen verzoeken veel sneller versturen dan een mens kan klikken.

Er zijn twee dingen veranderd, zodat mensen die in Manager werken daar minder van merken:

- **Verzoeken van programma's wachten op hun beurt.** Als een programma meer stuurt dan de server tegelijk aankan, wachten de extra verzoeken in een korte rij. Het programma krijgt zijn antwoorden gewoon iets later. Wie Manager in een browser gebruikt, wacht niet in die rij.
- **Programma's worden sneller herkend.** Een wachtwoord controleren gaat met opzet langzaam, om iedereen die het probeert te raden af te remmen. Een programma moest vroeger bij elk verzoek opnieuw door die controle. Nu onthoudt Manager een programma dat al is toegelaten, zodat de controle maar één keer gebeurt. Verkeerde wachtwoorden worden nog steeds volledig gecontroleerd, elke keer weer.

**Waarom dit belangrijk is:** een nachtelijke import of een drukke koppeling mag nooit de reden zijn dat je scherm traag aanvoelt.

::: note Voor ontwikkelaars
Stuur een handvol verzoeken tegelijk, geen honderden. Als Manager antwoordt dat het te druk is (status ``429``), wacht dan een seconde en stuur het verzoek opnieuw. Zie [de API-handleiding](https://guides.manager.io/admin/api/).
:::
