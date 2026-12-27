---
title: "Tilbakedaterte føringer vises nå på alle datoer"
navTitle: "Tilbakedaterte føringer på alle datoer"
description: "Hvis du førte en transaksjon med en dato som lå før alt annet på en konto, kunne saldoen for datoene imellom mangle den. Nå er saldoen riktig på alle datoer."
sourceHash: "eb3049252941"
strings:
  "1 March": "1. mars"
  "10 January": "10. januar"
  "15 March": "15. mars"
  "28 February": "28. februar"
  "31 December": "31. desember"
  "31 January": "31. januar"
  "31 March": "31. mars"
  "A forgotten payment, entered late": "En glemt betaling, ført i ettertid"
  "Amount": "Beløp"
  "Before the fix": "Før rettelsen"
  "Date": "Dato"
  "From 1 March onwards the January rent was always counted. Only earlier dates were affected.": "Fra og med 1. mars ble husleien for januar alltid talt med. Bare tidligere datoer var berørt."
  "Money put into the account": "Penger satt inn på kontoen"
  "Nothing had happened yet on this date, so zero is right, before and now.": "Ingenting hadde skjedd ennå på denne datoen, så null er riktig, både før og nå."
  "Now": "Nå"
  "Rent paid (entered late)": "Husleie betalt (ført i ettertid)"
  "Sale received": "Salg mottatt"
  "Show the balance as at": "Vis saldoen per"
  "This date is before 1 March, which used to be the account's first day. Manager acted as if nothing could have happened that early and left the January rent out.": "Denne datoen er før 1. mars, som tidligere var kontoens første dag. Manager oppførte seg som om ingenting kunne ha skjedd så tidlig, og utelot husleien for januar."
  "Transaction": "Transaksjon"
---
Denne versjonen inneholder én rettelse, for en sjelden situasjon der Manager viste en saldo som manglet en transaksjon du hadde ført.

## Hva du kan ha sett

La oss si at den første transaksjonen på en bankkonto er datert 1. mars. Senere kommer du på en husleiebetaling fra 10. januar og fører den.

Ba du om saldoen ved utgangen av mars, var januarbetalingen med. Ba du om saldoen ved utgangen av januar, viste Manager null, som om betalingen ikke fantes.

| Saldo per | Før rettelsen | Nå |
|---|---|---|
| 31. mars | Januarbetalingen er med | Januarbetalingen er med |
| 31. januar | Null | Januarbetalingen er med |

Velg en dato og sammenlign:

<div data-widget="early-balance"></div>

En rapport for en periode kunne bli feil på samme måte, når perioden startet i dette tidlige tidsrommet.

## Hvem kunne oppleve dette

Bare du som førte noe med en dato *før* den tidligste transaksjonen som allerede lå på kontoen, og deretter så på en dato imellom. Det skjer stort sett når du er ny i Manager og legger inn historikken din i tilfeldig rekkefølge, eller når du retter noe fra før regnskapet ditt begynte.

Det gjaldt ikke bare bankkontoer. Det samme kunne skje med en hvilken som helst konto, og med saldoene til ansatte, anleggsmidler og lagervarer.

## Dataene dine var trygge hele tiden

Ingenting gikk tapt eller ble lagret feil. Transaksjonen ble lagret nøyaktig slik du førte den. Manager holder løpende summer for at saldoer skal vises med det samme, og én av disse summene overså den nye føringen for tidlige datoer.

## Hva som er endret

Manager teller nå med en tilbakedatert føring på alle datoer fra og med den dagen den er datert, med en gang. Du trenger ikke å gjøre noe etter oppdateringen.
