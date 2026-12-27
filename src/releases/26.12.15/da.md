---
title: "Sikrere login, og travle programmer sinker Manager mindre"
description: "Når du logger ud eller skifter password, gælder det nu på alle de enheder, du er logget ind på. Og når et andet program sender en strøm af forespørgsler til Manager, venter de forespørgsler nu på tur, så de mennesker, der bruger Manager, bliver forsinket mindre."
strings:
  "A copy of the laptop's login": "En kopi af den bærbares login"
  "Before": "Før"
  "Change password on the office computer": "Skift password på kontorcomputeren"
  "Every device must log in again with the new password. Before, a device that was already logged in was not affected by the reset at all.": "Alle enheder skal logge ind igen med det nye password. Før blev en enhed, der allerede var logget ind, slet ikke berørt af nulstillingen."
  "Laptop": "Bærbar"
  "Log out on the laptop": "Log ud på den bærbare"
  "Logged in": "Logget ind"
  "Logged out": "Logget ud"
  "Now": "Nu"
  "Office computer": "Kontorcomputer"
  "Phone": "Telefon"
  "Pick one of the three to see what happens to each device.": "Vælg en af de tre for at se, hvad der sker med hver enhed."
  "Refused": "Afvist"
  "Reset a forgotten password": "Nulstil et glemt password"
  "Start again": "Start forfra"
  "Still works": "Virker stadig"
  "The laptop is logged out either way, and your other devices are left alone. The difference is behind the scenes: before, the laptop only forgot its login, and a copy of that login would still have been accepted. Now the login itself is cancelled.": "Den bærbare bliver logget ud i begge tilfælde, og dine andre enheder bliver ikke rørt. Forskellen ligger bag kulisserne: Før glemte den bærbare kun sit login, og en kopi af det login ville stadig være blevet accepteret. Nu bliver selve loginnet annulleret."
  "The office computer, where you made the change, stays logged in. The laptop and the phone must log in again with the new password. Before, they simply carried on.": "Kontorcomputeren, hvor du lavede ændringen, forbliver logget ind. Den bærbare og telefonen skal logge ind igen med det nye password. Før fortsatte de bare."
  "What do you do?": "Hvad gør du?"
  "You are logged in on three devices": "Du er logget ind på tre enheder"
labels:
  "Logout": "Log ud"
sourceHash: "3e71089c334a"
---
Tre forbedringer til virksomheder, der bruger Manager online: cloud-udgaven og serverudgaven. To gør dit login sikrere. Én betyder, at mennesker bliver forsinket mindre, mens andre programmer har travlt med Manager.

## Et nyt password logger dine andre enheder ud

Den typiske grund til at skifte password er frygten for, at en anden kender det. Indtil nu gjorde et skift ingenting ved dem, der allerede var logget ind. De blev bare ved med at være inde.

Fra denne version:

- **Skift dit password**, og du bliver logget ud alle andre steder. Den enhed, du lavede ændringen på, forbliver logget ind.
- **Nulstil et glemt password**, og du bliver logget ud alle steder. Du logger ind igen med det nye password.

Prøv det:

<div data-widget="sessions"></div>

| Du gør dette | Andre enheder før | Andre enheder nu |
|---|---|---|
| Skifter dit password | Forbliver logget ind | Logget ud |
| Nulstiller et glemt password | Forbliver logget ind | Logget ud |

::: action
Der er ikke noget, du skal sætte op. Du skal bare regne med at logge ind igen på dine andre enheder, når du har skiftet password.
:::

## Når du logger ud, er du virkelig logget ud

`Logout` annullerer nu dit login i selve Manager, ikke kun i den browser, du bruger.

Før glemte browseren, at du var logget ind, men Manager ville stadig have accepteret det samme login, hvis det var lykkedes nogen at kopiere det. Det krævede en indsats og onde hensigter, men på en delt eller lånt computer er det præcis det, du vil udelukke. Nu er det udelukket: Når du logger ud, er det login slut alle steder.

## Travle programmer sinker Manager mindre

Mange virksomheder kobler anden software til Manager: en webshop, der opretter fakturaer, eller et script, der importerer banktransaktioner om natten. Den slags programmer kan sende forespørgsler langt hurtigere, end et menneske kan klikke.

To ting er ændret, så de mennesker, der arbejder i Manager, mærker det mindre:

- **Forespørgsler fra programmer venter på tur.** Når et program sender mere, end serveren kan klare på én gang, venter de overskydende forespørgsler i en kort kø. Programmet får bare sine svar lidt senere. De, der bruger Manager i en browser, venter ikke i den kø.
- **Programmer genkendes hurtigere.** Det er med vilje langsomt at kontrollere et password, så det går langsomt for den, der prøver at gætte det. Før skulle et program igennem den kontrol ved hver eneste forespørgsel. Nu husker Manager et program, den allerede har lukket ind, så kontrollen kun foretages én gang. Forkerte passwords bliver stadig kontrolleret fuldt ud hver gang.

**Hvorfor det betyder noget:** En natlig import eller en travl integration bør aldrig være grunden til, at din skærm føles langsom.

::: note Til udviklere
Send en håndfuld forespørgsler ad gangen, ikke flere hundrede. Hvis Manager svarer, at den har for travlt (status ``429``), så vent et sekund og send forespørgslen igen. Se [API-guiden](https://guides.manager.io/admin/api/).
:::
