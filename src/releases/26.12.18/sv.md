---
title: "Bakåtdaterade poster syns nu på alla datum"
navTitle: "Bakåtdaterade poster på alla datum"
description: "Om du lade in en transaktion med ett tidigare datum än allt som redan fanns på ett konto kunde saldon för datumen däremellan missa den. Nu stämmer de på alla datum."
sourceHash: "eb3049252941"
strings:
  "1 March": "1 mars"
  "10 January": "10 januari"
  "15 March": "15 mars"
  "28 February": "28 februari"
  "31 December": "31 december"
  "31 January": "31 januari"
  "31 March": "31 mars"
  "A forgotten payment, entered late": "En bortglömd betalning, inlagd i efterhand"
  "Amount": "Belopp"
  "Before the fix": "Före rättelsen"
  "Date": "Datum"
  "From 1 March onwards the January rent was always counted. Only earlier dates were affected.": "Från och med 1 mars räknades januarihyran alltid med. Bara tidigare datum berördes."
  "Money put into the account": "Pengar insatta på kontot"
  "Nothing had happened yet on this date, so zero is right, before and now.": "Ingenting hade hänt än det här datumet, så noll är rätt, både förut och nu."
  "Now": "Nu"
  "Rent paid (entered late)": "Betald hyra (inlagd i efterhand)"
  "Sale received": "Betalning för försäljning"
  "Show the balance as at": "Visa saldot per"
  "This date is before 1 March, which used to be the account's first day. Manager acted as if nothing could have happened that early and left the January rent out.": "Det här datumet ligger före 1 mars, som tidigare var kontots första dag. Manager betedde sig som om ingenting kunde ha hänt så tidigt och utelämnade januarihyran."
  "Transaction": "Transaktion"
---
En rättelse i den här versionen, för en ovanlig situation där Manager visade ett saldo som saknade en transaktion du hade lagt in.

## Vad du kan ha sett

Säg att den första transaktionen på ett bankkonto är daterad 1 mars. Senare kommer du på en hyresbetalning från 10 januari och lägger in den.

Bad du om saldot i slutet av mars fanns januaribetalningen med. Bad du om saldot i slutet av januari visade Manager noll, som om betalningen inte fanns.

| Saldo per | Före rättelsen | Nu |
|---|---|---|
| 31 mars | Januaribetalningen ingår | Januaribetalningen ingår |
| 31 januari | Noll | Januaribetalningen ingår |

Välj ett datum och jämför:

<div data-widget="early-balance"></div>

En rapport för en period kunde bli fel på samma sätt, när perioden började under den tidiga tiden.

## Vem som kunde råka ut för det

Bara du som lade in något daterat *före* den tidigaste transaktionen som redan fanns på kontot, och sedan tittade på ett datum däremellan. Det händer mest när du är ny i Manager och lägger in din historik i oordning, eller när du rättar något från tiden innan din bokföring började.

Det gällde inte bara bankkonton. Samma sak kunde hända med vilket konto som helst, och med saldon för medarbetare, anläggningstillgångar och lagerartiklar.

## Dina uppgifter var hela tiden trygga

Ingenting gick förlorat eller sparades fel. Transaktionen sparades precis som du lade in den. Manager håller löpande summor så att saldon visas direkt, och en av de summorna missade den nya posten för tidiga datum.

## Vad som har ändrats

Manager räknar nu med en bakåtdaterad post på alla datum från och med den dag den är daterad, på en gång. Du behöver inte göra något efter uppdateringen.
