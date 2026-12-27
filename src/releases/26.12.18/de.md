---
title: "Rückdatierte Buchungen erscheinen jetzt an jedem Datum"
navTitle: "Rückdatierte Buchungen an jedem Datum"
description: "Wenn Sie einen Geschäftsfall erfasst haben, der früher datiert war als alles, was bereits auf einem Konto stand, konnte er in den Salden für die Tage dazwischen fehlen. Jetzt stimmen sie an jedem Datum."
sourceHash: "eb3049252941"
strings:
  "1 March": "1. März"
  "10 January": "10. Januar"
  "15 March": "15. März"
  "28 February": "28. Februar"
  "31 December": "31. Dezember"
  "31 January": "31. Januar"
  "31 March": "31. März"
  "A forgotten payment, entered late": "Eine vergessene Zahlung, nachträglich erfasst"
  "Amount": "Betrag"
  "Before the fix": "Vor der Korrektur"
  "Date": "Datum"
  "From 1 March onwards the January rent was always counted. Only earlier dates were affected.": "Ab dem 1. März wurde die Januar-Miete immer mitgezählt. Nur frühere Daten waren betroffen."
  "Money put into the account": "Auf das Konto eingezahltes Geld"
  "Nothing had happened yet on this date, so zero is right, before and now.": "An diesem Datum war noch nichts passiert, deshalb ist null richtig, bisher wie jetzt."
  "Now": "Jetzt"
  "Rent paid (entered late)": "Miete bezahlt (nachträglich erfasst)"
  "Sale received": "Verkaufserlös erhalten"
  "Show the balance as at": "Saldo anzeigen zum"
  "This date is before 1 March, which used to be the account's first day. Manager acted as if nothing could have happened that early and left the January rent out.": "Dieses Datum liegt vor dem 1. März, der früher der erste Tag des Kontos war. Manager tat so, als hätte so früh nichts passieren können, und ließ die Januar-Miete weg."
  "Transaction": "Geschäftsfall"
---
Eine Korrektur in dieser Version, für eine seltene Situation, in der Manager einen Saldo anzeigte, in dem ein von Ihnen erfasster Geschäftsfall fehlte.

## Was Sie vielleicht gesehen haben

Angenommen, der erste Geschäftsfall eines Bankkontos ist auf den 1. März datiert. Später fällt Ihnen eine Mietzahlung vom 10. Januar ein, und Sie erfassen sie.

Fragten Sie nach dem Saldo Ende März, war die Januar-Zahlung enthalten. Fragten Sie nach dem Saldo Ende Januar, zeigte Manager null an, als gäbe es die Zahlung gar nicht.

| Saldo zum | Vor der Korrektur | Jetzt |
|---|---|---|
| 31. März | Enthält die Januar-Zahlung | Enthält die Januar-Zahlung |
| 31. Januar | Null | Enthält die Januar-Zahlung |

Wählen Sie ein Datum und vergleichen Sie:

<div data-widget="early-balance"></div>

Ein Bericht für einen Zeitraum konnte auf dieselbe Weise danebenliegen, wenn der Zeitraum in dieser frühen Phase begann.

## Wen es treffen konnte

Nur wenn Sie etwas erfasst haben, das *vor* dem frühesten Geschäftsfall datiert war, der bereits auf diesem Konto stand, und sich dann ein Datum dazwischen angesehen haben. Das passiert vor allem, wenn Sie neu bei Manager sind und Ihre Vergangenheit nicht der Reihe nach erfassen, oder wenn Sie etwas aus der Zeit vor Beginn Ihrer Buchhaltung korrigieren.

Es war nicht auf Bankkonten beschränkt. Dasselbe konnte bei jedem Konto passieren, ebenso bei den Salden von Mitarbeitern, Sachanlagen und Lagerartikeln.

## Ihre Daten waren immer sicher

Nichts ging verloren oder wurde falsch gespeichert. Der Geschäftsfall wurde genau so gespeichert, wie Sie ihn erfasst haben. Manager führt laufende Summen mit, damit Salden sofort erscheinen, und eine dieser Summen übersah die neue Buchung für frühe Daten.

## Was sich geändert hat

Manager zählt eine rückdatierte Buchung jetzt sofort an jedem Datum ab dem Tag mit, auf den sie datiert ist. Nach dem Update müssen Sie nichts weiter tun.
