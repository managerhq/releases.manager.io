---
title: "Wpisy z datą wsteczną są teraz widoczne na każdy dzień"
navTitle: "Wpisy z datą wsteczną na każdy dzień"
description: "Jeśli wprowadzona transakcja miała datę wcześniejszą niż wszystko, co było już na koncie, salda na dni pomiędzy mogły jej nie uwzględniać. Teraz są poprawne na każdy dzień."
sourceHash: "eb3049252941"
strings:
  "1 March": "1 marca"
  "10 January": "10 stycznia"
  "15 March": "15 marca"
  "28 February": "28 lutego"
  "31 December": "31 grudnia"
  "31 January": "31 stycznia"
  "31 March": "31 marca"
  "A forgotten payment, entered late": "Zapomniana płatność wprowadzona z opóźnieniem"
  "Amount": "Wartość"
  "Before the fix": "Przed poprawką"
  "Date": "Data"
  "From 1 March onwards the January rent was always counted. Only earlier dates were affected.": "Od 1 marca styczniowy czynsz był zawsze uwzględniany. Problem dotyczył tylko wcześniejszych dat."
  "Money put into the account": "Wpłata pieniędzy na rachunek"
  "Nothing had happened yet on this date, so zero is right, before and now.": "Tego dnia nic się jeszcze nie wydarzyło, więc zero jest poprawne, wcześniej i teraz."
  "Now": "Teraz"
  "Rent paid (entered late)": "Zapłacony czynsz (wprowadzony z opóźnieniem)"
  "Sale received": "Wpływ ze sprzedaży"
  "Show the balance as at": "Pokaż saldo na dzień"
  "This date is before 1 March, which used to be the account's first day. Manager acted as if nothing could have happened that early and left the January rent out.": "Ta data przypada przed 1 marca, który był wcześniej pierwszym dniem rachunku. Manager zachowywał się tak, jakby tak wcześnie nic nie mogło się wydarzyć, i pomijał styczniowy czynsz."
  "Transaction": "Transakcja"
---
W tym wydaniu jest jedna poprawka. Dotyczy rzadkiej sytuacji, w której Manager pokazywał saldo bez wprowadzonej przez Ciebie transakcji.

## Co można było zauważyć

Załóżmy, że pierwsza transakcja na rachunku bankowym ma datę 1 marca. Później przypominasz sobie o opłacie za czynsz z 10 stycznia i ją wprowadzasz.

Saldo na koniec marca uwzględniało styczniową płatność. Saldo na koniec stycznia wynosiło jednak zero, tak jakby tej płatności w ogóle nie było.

| Saldo na dzień | Przed poprawką | Teraz |
|---|---|---|
| 31 marca | Uwzględnia styczniową płatność | Uwzględnia styczniową płatność |
| 31 stycznia | Zero | Uwzględnia styczniową płatność |

Wybierz datę i porównaj:

<div data-widget="early-balance"></div>

W ten sam sposób mógł się mylić raport za okres, jeśli okres zaczynał się w tym wczesnym przedziale.

## Kogo mogło to dotyczyć

Tylko osób, które wprowadziły coś z datą *wcześniejszą* niż najwcześniejsza transakcja na danym koncie, a potem sprawdzały stan na któryś z dni pomiędzy. Zdarza się to głównie na początku pracy z Managerem, gdy historię wprowadza się nie po kolei, albo przy poprawianiu czegoś sprzed rozpoczęcia ksiąg.

Nie dotyczyło to wyłącznie rachunków bankowych. To samo mogło się zdarzyć na dowolnym koncie, a także w saldach pracowników, środków trwałych i pozycji zapasów.

## Twoje dane były cały czas bezpieczne

Nic nie zginęło ani nie zostało błędnie zapisane. Transakcja była zapisana dokładnie tak, jak ją wprowadzono. Manager prowadzi sumy bieżące, żeby salda pojawiały się natychmiast, i jedna z tych sum pomijała nowy wpis dla wczesnych dat.

## Co się zmieniło

Manager od razu uwzględnia teraz wpis z datą wsteczną na każdy dzień, począwszy od dnia, którym jest opatrzony. Po aktualizacji nie trzeba nic robić.
