---
title: "Unosi sa starijim datumom sada se vide na svaki datum"
navTitle: "Unosi sa starijim datumom"
description: "Ako ste unijeli transakciju s datumom ranijim od svega što je već bilo na računu, salda za datume između mogla su je izostaviti. Sada su točna na svaki datum."
sourceHash: "eb3049252941"
strings:
  "1 March": "1. ožujka"
  "10 January": "10. siječnja"
  "15 March": "15. ožujka"
  "28 February": "28. veljače"
  "31 December": "31. prosinca"
  "31 January": "31. siječnja"
  "31 March": "31. ožujka"
  "A forgotten payment, entered late": "Zaboravljeno plaćanje, uneseno naknadno"
  "Amount": "Iznos"
  "Before the fix": "Prije ispravka"
  "Date": "Datum"
  "From 1 March onwards the January rent was always counted. Only earlier dates were affected.": "Od 1. ožujka nadalje siječanjska najamnina uvijek se računala. Pogođeni su bili samo raniji datumi."
  "Money put into the account": "Novac uplaćen na račun"
  "Nothing had happened yet on this date, so zero is right, before and now.": "Na ovaj se datum još ništa nije dogodilo, pa je nula točna, i prije i sada."
  "Now": "Sada"
  "Rent paid (entered late)": "Plaćena najamnina (unesena naknadno)"
  "Sale received": "Naplaćena prodaja"
  "Show the balance as at": "Prikaži saldo na dan"
  "This date is before 1 March, which used to be the account's first day. Manager acted as if nothing could have happened that early and left the January rent out.": "Ovaj je datum prije 1. ožujka, koji je dotad bio prvi dan računa. Manager se ponašao kao da se tako rano ništa nije moglo dogoditi i izostavio je siječanjsku najamninu."
  "Transaction": "Transakcija"
---
U ovom izdanju jedan je ispravak, za rijetku situaciju u kojoj je Manager prikazivao saldo u kojem je nedostajala transakcija koju ste unijeli.

## Što ste mogli vidjeti

Recimo da prva transakcija na bankovnom računu nosi datum 1. ožujka. Kasnije se sjetite plaćanja najamnine od 10. siječnja i unesete ga.

Zatražite saldo na kraju ožujka i siječanjsko plaćanje bilo je u njemu. Zatražite saldo na kraju siječnja i Manager je prikazao nulu, kao da plaćanje ne postoji.

| Saldo na dan | Prije ispravka | Sada |
|---|---|---|
| 31. ožujka | Uključuje siječanjsko plaćanje | Uključuje siječanjsko plaćanje |
| 31. siječnja | Nula | Uključuje siječanjsko plaćanje |

Odaberite datum i usporedite:

<div data-widget="early-balance"></div>

Na isti je način mogao odstupati i izvještaj za neko razdoblje, kada je razdoblje počinjalo u tom ranom dijelu.

## Tko je mogao naići na to

Samo ako ste unijeli nešto s datumom *prije* najranije transakcije koja je već bila na tom računu, a zatim pogledali neki datum između. To se uglavnom događa kada ste novi u Manageru pa povijest unosite preko reda, ili kada ispravljate nešto iz vremena prije početka vaših knjiga.

Nije bilo ograničeno na bankovne račune. Isto se moglo dogoditi s bilo kojim računom, kao i sa saldima zaposlenika, osnovnih sredstava i artikala.

## Vaši su podaci cijelo vrijeme bili sigurni

Ništa nije izgubljeno ni pogrešno spremljeno. Transakcija je bila spremljena točno onako kako ste je unijeli. Manager vodi tekuće zbrojeve kako bi se salda prikazala trenutačno, a jedan od tih zbrojeva previdio je novi unos za rane datume.

## Što se promijenilo

Manager sada unos sa starijim datumom računa na svaki datum od dana koji taj unos nosi, i to odmah. Nakon ažuriranja ne morate ništa učiniti.
