---
title: "Tilbagedaterede posteringer vises nu på alle datoer"
navTitle: "Tilbagedaterede posteringer på alle datoer"
description: "Hvis du indtastede en transaktion med en tidligere dato end alt, hvad der allerede stod på en konto, kunne den mangle i saldoen for datoerne derimellem. Nu er saldoen rigtig på alle datoer."
sourceHash: "eb3049252941"
strings:
  "1 March": "1. marts"
  "10 January": "10. januar"
  "15 March": "15. marts"
  "28 February": "28. februar"
  "31 December": "31. december"
  "31 January": "31. januar"
  "31 March": "31. marts"
  "A forgotten payment, entered late": "En glemt betaling, indtastet sent"
  "Amount": "Beløb"
  "Before the fix": "Før rettelsen"
  "Date": "Dato"
  "From 1 March onwards the January rent was always counted. Only earlier dates were affected.": "Fra 1. marts og frem blev huslejen for januar altid talt med. Kun tidligere datoer var berørt."
  "Money put into the account": "Penge sat ind på kontoen"
  "Nothing had happened yet on this date, so zero is right, before and now.": "Der var endnu ikke sket noget på denne dato, så nul er rigtigt, både før og nu."
  "Now": "Nu"
  "Rent paid (entered late)": "Husleje betalt (indtastet sent)"
  "Sale received": "Salg modtaget"
  "Show the balance as at": "Vis saldoen pr."
  "This date is before 1 March, which used to be the account's first day. Manager acted as if nothing could have happened that early and left the January rent out.": "Denne dato ligger før 1. marts, som før var kontoens første dag. Manager opførte sig, som om intet kunne være sket så tidligt, og udelod huslejen for januar."
  "Transaction": "Transaktion"
---
Én rettelse i denne version, til en sjælden situation, hvor Manager viste en saldo, der manglede en transaktion, du havde indtastet.

## Hvad du måske har set

Lad os sige, at den første transaktion på en bankkonto er dateret 1. marts. Senere kommer du i tanke om en huslejebetaling fra 10. januar og indtaster den.

Bad du om saldoen ved udgangen af marts, var januarbetalingen med. Bad du om saldoen ved udgangen af januar, viste Manager nul, som om betalingen ikke fandtes.

| Saldo pr. | Før rettelsen | Nu |
|---|---|---|
| 31. marts | Indeholder januarbetalingen | Indeholder januarbetalingen |
| 31. januar | Nul | Indeholder januarbetalingen |

Vælg en dato og sammenlign:

<div data-widget="early-balance"></div>

En rapport for en periode kunne være forkert på samme måde, når perioden begyndte i det tidlige tidsrum.

## Hvem kunne opleve det

Kun hvis du indtastede noget, der var dateret *før* den tidligste transaktion, der allerede stod på kontoen, og bagefter så på en dato derimellem. Det sker mest, når du er ny i Manager og indtaster din historik i tilfældig rækkefølge, eller når du retter noget fra tiden før dit regnskab begyndte.

Det var ikke begrænset til bankkonti. Det samme kunne ske med enhver konto og med saldoen for ansatte, anlægsaktiver og lagervarer.

## Dine data var hele tiden i sikkerhed

Intet gik tabt eller blev gemt forkert. Transaktionen blev gemt præcis, som du indtastede den. Manager holder løbende totaler, så saldoer vises med det samme, og en af de totaler overså den nye postering for tidlige datoer.

## Hvad der er ændret

Manager tæller nu straks en tilbagedateret postering med på alle datoer fra den dag, den er dateret. Du behøver ikke gøre noget efter opdateringen.
