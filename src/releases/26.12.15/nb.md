---
title: "Tryggere innlogging, og en Manager som holder seg rask under press"
navTitle: "Tryggere innlogging, stødigere under press"
description: "Når du logger ut eller bytter passord, gjelder det nå på alle enheter du er logget inn på. Og når et annet program sender Manager en flom av forespørsler, slipper de som bruker Manager å vente."
sourceHash: "62fe0dbb7bfb"
strings:
  "A copy of the laptop's login": "En kopi av innloggingen på den bærbare"
  "Before": "Før"
  "Change password on the office computer": "Bytt passord på kontor-PC-en"
  "Every device must log in again with the new password. Before, a device that was already logged in was not affected by the reset at all.": "Alle enheter må logge inn igjen med det nye passordet. Før ble en enhet som allerede var logget inn, ikke berørt av tilbakestillingen i det hele tatt."
  "Laptop": "Bærbar PC"
  "Log out on the laptop": "Logg ut på den bærbare"
  "Logged in": "Innlogget"
  "Logged out": "Logget ut"
  "Now": "Nå"
  "Office computer": "Kontor-PC"
  "Phone": "Telefon"
  "Pick one of the three to see what happens to each device.": "Velg én av de tre for å se hva som skjer med hver enhet."
  "Refused": "Avvist"
  "Reset a forgotten password": "Tilbakestill et glemt passord"
  "Start again": "Start på nytt"
  "Still works": "Virker fortsatt"
  "The laptop is logged out either way, and your other devices are left alone. The difference is behind the scenes: before, the laptop only forgot its login, and a copy of that login would still have been accepted. Now the login itself is cancelled.": "Den bærbare blir logget ut uansett, og de andre enhetene dine får være i fred. Forskjellen ligger bak kulissene: Før glemte den bærbare bare innloggingen sin, og en kopi av den innloggingen ville fortsatt ha blitt godtatt. Nå er selve innloggingen avsluttet."
  "The office computer, where you made the change, stays logged in. The laptop and the phone must log in again with the new password. Before, they simply carried on.": "Kontor-PC-en, der du gjorde endringen, forblir innlogget. Den bærbare og telefonen må logge inn igjen med det nye passordet. Før fortsatte de bare som før."
  "What do you do?": "Hva gjør du?"
  "You are logged in on three devices": "Du er logget inn på tre enheter"
labels:
  "Logout": "Logg ut"
---
Tre forbedringer for virksomheter som bruker Manager på nett: skyutgaven og serverutgaven. To av dem gjør innloggingen din tryggere. Den tredje sørger for at Manager er rask for mennesker også når andre programmer holder den travelt opptatt.

## Å bytte passord beskytter alle enhetene dine

Den vanligste grunnen til å bytte passord er at du er redd noen andre kjenner det. Til nå gjorde et passordbytte ingenting med dem som allerede var logget inn. De ble rett og slett værende inne.

Fra denne versjonen:

- **Bytt passord**, og du blir logget ut alle andre steder. Enheten du gjorde endringen på, forblir innlogget.
- **Tilbakestill et glemt passord**, og du blir logget ut overalt. Du logger inn igjen med det nye passordet.

Prøv selv:

<div data-widget="sessions"></div>

| Du gjør dette | Andre enheter før | Andre enheter nå |
|---|---|---|
| Bytter passord | Forblir innlogget | Logget ut |
| Tilbakestiller et glemt passord | Forblir innlogget | Logget ut |

::: action
Du trenger ikke å sette opp noe. Bare regn med at du må logge inn igjen på de andre enhetene dine etter at du har byttet passord.
:::

## Å logge ut logger deg virkelig ut

`Logout` avslutter nå innloggingen din i selve Manager, ikke bare i nettleseren du bruker.

Før glemte nettleseren at du var logget inn, men Manager ville fortsatt ha godtatt den samme innloggingen hvis noen hadde klart å kopiere den. Det krevde både innsats og onde hensikter, men på en delt eller lånt datamaskin er det nettopp dette du vil utelukke. Nå er det utelukket: Når du har logget ut, er den innloggingen over, overalt.

## Manager holder seg rask når andre programmer er travle

Mange virksomheter kobler annen programvare til Manager: en nettbutikk som oppretter fakturaer, et skript som importerer banktransaksjoner om natten. Slike programmer kan sende forespørsler mye raskere enn et menneske klikker.

To ting er endret, slik at de som jobber i Manager, ikke merker det:

- **Forespørsler fra programmer står i kø.** Når et program sender mer enn serveren klarer å håndtere på én gang, venter de overskytende forespørslene i en kort kø. Programmet får bare svarene sine litt senere. De som bruker Manager i en nettleser, venter aldri i den køen.
- **Programmer blir gjenkjent raskere.** Å kontrollere et passord går sakte med vilje, for at det skal være håpløst å gjette. Før måtte et program gjennom den kontrollen for hver eneste forespørsel. Nå husker Manager et program den allerede har sluppet inn, så kontrollen gjøres én gang. Feil passord blir fortsatt kontrollert fullt ut, hver gang.

**Hvorfor dette er viktig:** En import om natten eller en travel integrasjon skal aldri være grunnen til at skjermen din føles treg.

::: note For utviklere
Send en håndfull forespørsler om gangen, ikke hundrevis. Hvis Manager svarer at den er for opptatt (status ``429``), venter du et sekund og sender forespørselen på nytt. Se [API-veiledningen](https://guides.manager.io/admin/api/).
:::
