---
title: "Säkrare inloggning, och ett Manager som håller sig snabbt under belastning"
navTitle: "Säkrare inloggning, stadigare under belastning"
description: "När du loggar ut eller byter lösenord gäller det nu alla enheter där du är inloggad. Och när ett annat program skickar en flod av förfrågningar till Manager behöver de som arbetar i det inte längre vänta."
sourceHash: "62fe0dbb7bfb"
strings:
  "A copy of the laptop's login": "En kopia av den bärbara datorns inloggning"
  "Before": "Förut"
  "Change password on the office computer": "Byt lösenord på kontorsdatorn"
  "Every device must log in again with the new password. Before, a device that was already logged in was not affected by the reset at all.": "Alla enheter måste logga in igen med det nya lösenordet. Förut påverkades en enhet som redan var inloggad inte alls av återställningen."
  "Laptop": "Bärbar dator"
  "Log out on the laptop": "Logga ut på den bärbara datorn"
  "Logged in": "Inloggad"
  "Logged out": "Utloggad"
  "Now": "Nu"
  "Office computer": "Kontorsdator"
  "Phone": "Telefon"
  "Pick one of the three to see what happens to each device.": "Välj ett av de tre för att se vad som händer med varje enhet."
  "Refused": "Nekas"
  "Reset a forgotten password": "Återställ ett glömt lösenord"
  "Start again": "Börja om"
  "Still works": "Fungerar fortfarande"
  "The laptop is logged out either way, and your other devices are left alone. The difference is behind the scenes: before, the laptop only forgot its login, and a copy of that login would still have been accepted. Now the login itself is cancelled.": "Den bärbara datorn loggas ut i båda fallen, och dina andra enheter lämnas i fred. Skillnaden ligger bakom kulisserna: förut glömde den bärbara datorn bara sin inloggning, och en kopia av den inloggningen hade fortfarande godtagits. Nu avslutas själva inloggningen."
  "The office computer, where you made the change, stays logged in. The laptop and the phone must log in again with the new password. Before, they simply carried on.": "Kontorsdatorn, där du gjorde bytet, förblir inloggad. Den bärbara datorn och telefonen måste logga in igen med det nya lösenordet. Förut fortsatte de helt enkelt som vanligt."
  "What do you do?": "Vad gör du?"
  "You are logged in on three devices": "Du är inloggad på tre enheter"
labels:
  "Logout": "Logga ut"
---
Tre förbättringar för företag som använder Manager online: molnversionen och serverversionen. Två gör din inloggning säkrare. En håller Manager snabbt för människor medan andra program är upptagna med det.

## Ett lösenordsbyte skyddar alla enheter

Det vanligaste skälet att byta lösenord är oron för att någon annan kan det. Hittills gjorde ett byte ingenting åt den som redan var inloggad. Den personen förblev helt enkelt inloggad.

Från och med den här versionen:

- **Byt lösenord**, så loggas du ut överallt annars. Enheten där du gjorde bytet förblir inloggad.
- **Återställ ett glömt lösenord**, så loggas du ut överallt. Du loggar in igen med det nya lösenordet.

Prova själv:

<div data-widget="sessions"></div>

| Du gör så här | Andra enheter förut | Andra enheter nu |
|---|---|---|
| Byter lösenord | Förblir inloggade | Utloggade |
| Återställer ett glömt lösenord | Förblir inloggade | Utloggade |

::: action
Det finns inget att ställa in. Räkna bara med att du får logga in igen på dina andra enheter när du har bytt lösenord.
:::

## Att logga ut loggar verkligen ut dig

`Logout` avslutar nu din inloggning i själva Manager, inte bara i webbläsaren du använder.

Förut glömde webbläsaren att du var inloggad, men Manager hade fortfarande godtagit samma inloggning om någon hade lyckats kopiera den. Det krävde både möda och ont uppsåt, men på en delad eller lånad dator är det precis det man vill utesluta. Nu är det uteslutet: när du har loggat ut är den inloggningen avslutad överallt.

## Manager håller sig snabbt när andra program är upptagna

Många företag kopplar andra program till Manager: en webbutik som skapar fakturor, ett skript som importerar banktransaktioner över natten. Sådana program kan skicka förfrågningar mycket snabbare än en människa klickar.

Två saker har ändrats så att de som arbetar i Manager inte märker av det:

- **Förfrågningar från program får vänta på sin tur.** När ett program skickar fler förfrågningar än servern klarar på en gång får de överskjutande vänta i en kort kö. Programmet får bara sina svar lite senare. Människor som använder Manager i en webbläsare står aldrig i den kön.
- **Program känns igen snabbare.** Att kontrollera ett lösenord går långsamt med flit, för att göra det hopplöst att gissa. Ett program fick tidigare gå igenom den kontrollen vid varje enskild förfrågan. Nu kommer Manager ihåg ett program som det redan har släppt in, så kontrollen görs en gång. Felaktiga lösenord kontrolleras fortfarande fullt ut, varje gång.

**Varför det spelar roll:** en nattlig import eller en flitig integration ska aldrig vara skälet till att din skärm känns långsam.

::: note För utvecklare
Skicka en handfull förfrågningar åt gången, inte hundratals. Om Manager svarar att det är för upptaget (status ``429``), vänta en sekund och skicka förfrågan igen. Se [API-guiden](https://guides.manager.io/admin/api/).
:::
